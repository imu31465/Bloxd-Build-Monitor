# Changed — Bundle Modifications Report (Part 012 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `12 / 80` (**268** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6595-L6600` → after: `L91-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L91-L95) · [Before (L6595-L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L6595-L6600)

```diff
-   38212: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => ID,
-       d: () => nD,
-       f: () => qD,
-       j: () => yD
+   43398: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       emptyColumnHeight: () => qI,
+       loadHeatmapSchematic: () => hI,
+       readSchematicBlocks: () => ZI
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6602` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L97) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L6602)

```diff
-     var kD = FD(1319),
+     var pI = iI(3527),
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6604-L6797` → after: `L99-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L99-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L99-L121) · [Before (L6604-L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L6604-L6797)

```diff
-       UD = FD(66),
-       xD = FD(84),
-       dD = FD(1763),
-       uD = FD(1862),
-       pD = FD(1761),
-       zD = FD(1536),
-       jD = FD(1447),
-       tD = FD(38221),
-       eD = FD(1349);
- 
-     function yD(DD) {
-       const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
-       return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
-         FD((0, tD.o)(DD))
-       })))), [DD]), JD
-     }
- ... (178 more removed lines; see GitHub link above)
+       mI = iI(3492),
+       EI = iI(43403),
+       gI = iI(955),
+       wI = iI(12989),
+       MI = iI(43413);
+     const uI = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+       }],
+       xI = [{
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6799-L6926` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L123-L127) · [Before (L6799-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L6799-L6926)

```diff
-       }), [JD, zD, BD]), (0, UD.useEffect)((() => {
-         zD && (null === JD || void 0 === JD || JD.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
-         }))
-       }), [JD, zD]);
-       const nD = (0, UD.useCallback)((DD => {
-         rD(DD), kD && (kD.current = DD)
-       }), [rD, kD]);
-       return (0, xD.createPortal)((0, eD.jsxs)(eD.Fragment, {
-         children: [LD && (0, eD.jsx)(fD, {
-           rect: LD,
-           margin: jD
-         }), (0, eD.jsxs)("div", {
-           ref: nD,
-           ...hD({
- ... (112 more removed lines; see GitHub link above)
+       }, {
+         name: "dimensions",
+         type: {
+           type: "record",
+           fields: uI
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6961-L6967` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L182) · [Before (L6961-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L6961-L6967)

```diff
- 
-     function CD(DD) {
-       var JD;
-       return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
-     }
- 
-     function ZD(DD) {
+     async function ZI(II, JI) {
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6969-L7083` → after: `L184-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L184-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L184-L244) · [Before (L6969-L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L6969-L7083)

```diff
-       fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
-     }
- 
-     function VD(DD) {
-       const JD = (rD ? [rD.name] : ["welcome", "docsOverview"]).find((JD => CD(JD) === DD));
-       if (!JD) return;
-       ID(JD).add(DD);
-       const FD = zD[DD];
-       FD && (fD(FD), rD || hD.add(DD)), null === CD(JD) && ZD(JD), LD()
-     }
- 
-     function bD(DD, JD) {
-       const FD = nD(DD),
-         kD = ID(DD);
-       for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
-         if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
- ... (99 more removed lines; see GitHub link above)
+       if (II.byteLength < 4) throw new Error("The file is too short to be a schematic.");
+       const pI = new DataView(II.buffer, II.byteOffset, II.byteLength).getUint32(0, !0);
+       if (pI > DI) throw new Error("The file isn't a schematic this version of Bloxd can read.");
+       const rI = (pI >= PI ? eI : kI).decode(mI.ux.from(II.subarray(4)), 0).value;
+       if (!rI) throw new Error("The file isn't a schematic.");
+       if (0 === rI.chunkData.length) throw new Error("The schematic has no blocks in it.");
+       const gI = null !== (iI = rI.pasteOffset) && void 0 !== iI ? iI : {
+           x: 0,
+           y: 0,
+           z: 0
+         },
+         wI = [gI.x, gI.y, gI.z].map((II => Math.floor(II / HI))),
+         MI = rI.chunkData.map((II => ({
+           x: II.x + wI[0],
+           y: II.y + wI[1],
+           z: II.z + wI[2],
+ ... (45 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7085-L7092` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L246) · [Before (L7085-L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7085-L7092)

```diff
-     }
- 
-     function jD(DD, JD, FD) {
-       const kD = zD(DD, JD),
-         {
-           numLines: UD,
-           charsPerLine: xD
-         } = sD[FD];
+       if (0 === ZI.length) throw new Error("The schematic has no blocks in it.");
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7094-L7095` → after: `L248-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L248-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L248-L254) · [Before (L7094-L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7094-L7095)

```diff
-         numLines: Math.max(1, Math.floor(UD / dD * kD.height)),
-         charsPerLine: Math.max(1, Math.floor(xD * kD.width))
+         name: rI.name,
+         surface: {
+           positions: Int32Array.from(ZI),
+           colours: Uint8Array.from(yI),
+           count: ZI.length / 3
+         },
+         columnTops: [...hI.values()]
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7116` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L259-L261) · [Before (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7116)

```diff
-       return DD.slice(0, yD)
+       if (0 === II) return !0;
+       const JI = wI.e[II];
+       return void 0 === JI || JI.Pk || JI.transTex || !1 === JI.solid
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7123-L7144` → after: `L265-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L265-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L265-L308) · [Before (L7123-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7123-L7144)

```diff
-       const JD = Math.max(0, BD - DD);
-       return Math.min(rD, JD)
-     }
- 
-     function SD(DD, JD) {
-       return DD.slice(0, LD(JD))
-     }
-     const fD = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       wp: {
-         numLines: 1,
-         charsPerLine: 19,
- ... (6 more removed lines; see GitHub link above)
+       let JI = 1 / 0,
+         iI = -1 / 0,
+         pI = 1 / 0,
+         rI = -1 / 0;
+       for (const {
+           chunkX: PI,
+           chunkZ: DI,
+           heights: LI
+         }
+         of II) LI.forEach(((II, mI) => {
+         if (II === qI) return;
+         const EI = PI * HI + mI % HI,
+           gI = DI * HI + Math.floor(mI / HI);
+         JI = Math.min(JI, EI), iI = Math.max(iI, EI), pI = Math.min(pI, gI), rI = Math.max(rI, gI)
+       }));
+       const mI = iI - JI + 1,
+ ... (28 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7156-L7164` → after: `L312-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L312-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L312-L315) · [Before (L7156-L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7156-L7164)

```diff
-     function qD(DD, JD, FD, kD, sD) {
-       (sD || kD) && (DD = DD.slice(0, null !== sD && void 0 !== sD ? sD : JD * FD));
-       const UD = DD.split("\n");
-       if (UD.length > JD && UD.splice(JD, UD.length - JD), !kD)
-         for (let xD = 0; xD < UD.length; xD++) {
-           const DD = UD[xD];
-           DD.length > FD && (UD[xD] = DD.substring(0, FD), UD.length < JD && UD.splice(xD + 1, 0, DD.substring(FD)))
-         }
-       return UD.join("\n")
+     function cI() {
+       return new Promise((II => {
+         setTimeout(II, 0)
+       }))
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7167-L7174` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L318) · [Before (L7167-L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7167-L7174)

```diff
-   42345: (DD, JD, FD) => {
-     function kD(DD, JD) {
-       return null === DD || null === JD ? DD === JD : DD[0] === JD[0] && DD[1] === JD[1] && DD[2] === JD[2]
-     }
- 
-     function sD(DD) {
-       return [DD[0] + .5, DD[1] + .5, DD[2] + .5]
-     }
+   43413: (II, JI, iI) => {
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7176-L7178` → after: `L320-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L320-L328) · [Before (L7176-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7176-L7178)

```diff
-       c: () => sD,
-       f: () => kD
-     })
+       d: () => rI
+     });
+     var pI = iI(43417);
+     async function rI() {
+       const {
+         averageColors: II
+       } = await iI.e(10).then((() => iI(39517)));
+       return new pI.b(II)
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7180` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L330) · [Before (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7180)

```diff
-   42277: (DD, JD, FD) => {
+   43417: (II, JI, iI) => {
```

#### 19. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7182-L7183` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L332-L333) · [Before (L7182-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7182-L7183)

```diff
-       e: () => uD,
-       g: () => dD
+       b: () => gI,
+       d: () => EI
```

#### 20. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7186-L7192` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L337-L338) · [Before (L7186-L7192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7186-L7192)

```diff
-         files: {
-           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
-           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
-         },
-         dependencies: [],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
```

#### 21. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7194-L7282` → after: `L340-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L340-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L340-L368) · [Before (L7194-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7194-L7282)

```diff
-       sD = {
-         files: {
-           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
-         },
-         dependencies: ["helpers"],
-         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
-         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
-       },
-       UD = {
-         files: {
-           "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call w … [truncated]
-           "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk … [truncated]
-           "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integ … [truncated]
-           "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number  … [truncated]
-         },
-         dependencies: [],
- ... (73 more removed lines; see GitHub link above)
+       mI = [150, 150, 150],
+       EI = -2147483648;
+     class gI {
+       constructor(II) {
+         this.averages = II, this.byId = new Map
+       }
+       get(II) {
+         var JI, iI, EI, gI, wI;
+         const MI = this.byId.get(II);
+         if (void 0 !== MI) return MI;
+         const uI = null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.name) && void 0 !== JI ? JI : "",
+           xI = uI.split("|")[0],
+           kI = null !== (EI = this.averages[uI]) && void 0 !== EI ? EI : this.averages[xI],
+           eI = null !== (gI = null !== (wI = null === kI || void 0 === kI ? void 0 : kI[0]) && void 0 !== wI ? wI : rI[xI]) && void 0 !== gI ? gI : 0 === (null === kI || void 0 === kI ? void 0 : kI.length) ? null : mI;
+         return this.byId.set(II, eI), eI
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7285` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L371) · [Before (L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7285)

```diff
-   42287: (DD, JD, FD) => {
+   13119: (II, JI, iI) => {
```

#### 23. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7288-L7352` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L374) · [Before (L7288-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7288-L7352)

```diff
-       g: () => dD,
-       h: () => xD,
-       k: () => UD,
-       m: () => pD,
-       q: () => zD,
-       u: () => yD,
-       x: () => eD,
-       z: () => tD
-     });
-     var kD = FD(757);
-     const sD = ["quickjs", "ses"];
- 
-     function UD(DD) {
-       return sD.includes(DD)
-     }
- 
- ... (49 more removed lines; see GitHub link above)
+       f: () => mI
```

#### 24. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7354-L7367` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/261.js#L376-L379) · [Before (L7354-L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/261.js#L7354-L7367)

```diff
-     var kD = FD(4147);
-     const sD = 5,
-       UD = "[SCHEMATIC]",
-       xD = 1024e4;
- 
-     function dD(DD) {
-       return DD.endsWith(".bloxdschem") && (0, kD.p)(DD.slice(0, -11) + ".ts") && DD.length <= 64
-     }
- 
-     function uD(DD) {
-       return Object.fromEntries(Object.keys(DD).map((DD => [DD, UD])))
-     }
-   },
-   41968: () => {}
+     var pI = iI(13038);
+     const rI = "Air",
+       mI = Object.freeze(new pI.g(rI, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L4-L7)

```diff
-   38010: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       getLatestPublishedUpdateLog: () => dD,
-       updateLogsData: () => xD
+   42278: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => nI
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L200` → after: `L8-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L8-L75) · [Before (L9-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L9-L200)

```diff
-     var kD = FD(193),
-       sD = FD(414);
-     const UD = "\xa0\xa0\xa0\xa0",
-       xD = [{
-         author: ["Xander", "pegasys"],
-         date: new Date("2026-12-11T15:00:00Z"),
-         title: "Snowball Forts \u2744\ufe0f",
-         description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build ice and snow walls and thaw your friends.\n\n\ud83c\udf81 Win 10 rounds before 4pm (UK time) on 26 December to earn the Christmas Trousers + Shoes\n\ud83c\udf84 They go with  … [truncated]
-         image: "snowball_forts_jolly_jim.jpg",
-         onClickImage: {
-           type: "playGame",
-           game: "snowballForts"
-         },
-         callToAction: {
-           color: "blue",
-           label: "Play now",
- ... (176 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(5687),
+       gI = iI(19),
+       wI = iI(3205),
+       MI = iI(5489),
+       uI = iI(2730),
+       xI = iI(12),
+       kI = iI(2640),
+       eI = iI(42286),
+       PI = iI(4122),
+       DI = iI(5608),
+       LI = iI(5060),
+       XI = iI(5046),
+       HI = iI(5038),
+ ... (52 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L202-L218` → after: `L77-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L77-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L77-L348) · [Before (L202-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L202-L218)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Try it now",
-           action: {
-             type: "playGame",
-             game: "luckyBedwars"
-           }
-         }
-       }, {
-         author: "ellie",
-         date: kD.g,
-         title: "Skyblock: Wild Infernos! \ud83d\udd25",
-         description: "A fire mage has vanished into the Wild Infernos, and Emberwatch Outpost needs your help!\n\n Climb the Tower of Doom, escape the Shuffling Crypt and earn the Magmaward, the only armour that survives the volcano. Finish Lorenzo's combat lessons in the Hub and … [truncated]
-         image: "skyblock_wild_infernos.jpg",
-         onClickImage: {
-           type: "playGame",
- ... (1 more removed lines; see GitHub link above)
+         fI = (0, MI.j)(WI && null !== AI && void 0 !== AI ? AI : null),
+         sI = (0, HI.g)(nI);
+       (0, pI.useEffect)((() => () => {
+         HI.b.closeIfOwner(nI)
+       }), []);
+       const tI = null !== FI && null !== GI,
+         SI = [];
+       WI && null !== oI && !rI.includes(NI) && SI.push({
+         icon: "flag",
+         text: tI ? "general:reportPlayer" : "general:report",
+         onClick: () => {
+           gI.p.Mx("OpenReportMenu", {
+             playerEId: NI,
+             playerName: AI,
+             ME: oI,
+             serverChatMsgId: oI.serverChatMsgId
+ ... (256 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L220-L246` → after: `L350-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L350-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L350-L362) · [Before (L220-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L220-L246)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Brave the Infernos",
-           action: {
-             type: "playGame",
-             game: "skyblock"
-           }
-         }
-       }, {
-         author: ["pegasys", "Oliver", "Xander"],
-         date: new Date("2026-10-28T12:00:00Z"),
-         title: "New Game: Trick or Treat \ud83c\udf83",
-         description: "Race around a haunted town grabbing glowing jack o'lanterns!\n\n Knock on doors for treats, throw tricks at your rivals, hunt down the Great Pumpkin and run from the crones. Whoever holds the most treats at midnight wins!\n\n The event has ended. Everyone wh … [truncated]
-         image: "trick_or_treat.jpg",
-         mobileNotification: {
-           title: "New Game: Trick or Treat \ud83c\udf83",
- ... (11 more removed lines; see GitHub link above)
+         fI = II => {
+           bI.NotificationProvider.showInputPopup({
+             title: "codeEditor:newFile",
+             subtitle: "codeEditor:newFilePathHint",
+             placeholderText: "lib/util.js",
+             initialValue: void 0 === II ? void 0 : `${II}/`,
+             submitText: "general:create",
+             secondaryButtonText: "general:cancel",
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
+             validate: II => oI(II)
+           }).getResult().then((II => {
+             "notificationTornDown" !== II && null !== II && "submit" === II.type && kI(II.value)
+           }))
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L248-L264` → after: `L364-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L364-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L364-L375) · [Before (L248-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L248-L264)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Try it now",
-           action: {
-             type: "openSettings",
-             category: "texturePack"
-           }
-         }
-       }, {
-         author: "pegasys",
-         date: new Date("2026-10-22T12:00:00Z"),
-         title: "New Game: Build a Factory 2 \ud83c\udfed",
-         description: "Your own floating island, your own factory!\n\n Mine ore in the Wilds below, automate it with machines and conveyor belts, and power up your Core to unlock new tech.",
-         image: "build_a_factory_2.jpg",
-         onClickImage: {
-           type: "playGame",
- ... (1 more removed lines; see GitHub link above)
+         tI = II => {
+           bI.NotificationProvider.showInputPopup({
+             title: "codeEditor:renameFile",
+             subtitle: "codeEditor:newFilePathHint",
+             initialValue: II,
+             submitText: "codeEditor:rename",
+             secondaryButtonText: "general:cancel",
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
+             validate: JI => JI === II ? "That is already the file's path" : oI(JI, II)
+           }).getResult().then((JI => {
+             "notificationTornDown" !== JI && null !== JI && "submit" === JI.type && eI(II, JI.value)
+           }))
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L266-L268` → after: `L377-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L377-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L377-L397) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L266-L268)

```diff
-         mobileNotification: {
-           title: "New Game: Build a Factory 2 \ud83c\udfed",
-           body: "Build machines on your own floating island and watch them work!"
+         OI = II => {
+           const JI = II => II.replace(/\/+$/, "");
+           bI.NotificationProvider.showInputPopup({
+             title: "codeEditor:renameFolder",
+             subtitle: "codeEditor:renameFolderHint",
+             initialValue: II,
+             submitText: "codeEditor:rename",
+             secondaryButtonText: "general:cancel",
+             middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
+             validate: iI => {
+               const pI = JI(iI);
+               if (pI === II) return "That is already the folder's path";
+               for (const [JI, rI] of(0, nI.n)(CI, II, pI)) {
+                 const II = oI(rI, JI);
+                 if (null !== II) return II
+               }
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L270-L299` → after: `L399-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L399-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L399-L716) · [Before (L270-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L270-L299)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Start building",
-           action: {
-             type: "playGame",
-             game: "buildAFactory2"
-           }
-         }
-       }, {
-         date: new Date("2026-10-21T13:00:00Z"),
-         title: "Skyblock Official Trailer",
-         description: "We have released the official trailer for Bloxd Skyblock!",
-         youtubeVideoId: "A2LktM6_YFM",
-         callToAction: {
-           color: "blue",
-           label: "Watch on YouTube",
- ... (14 more removed lines; see GitHub link above)
+         YI = II => {
+           bI.NotificationProvider.showPromptPopup({
+             title: "codeEditor:deleteFile",
+             subtitle: "codeEditor:deleteFileConfirm",
+             textOpts: {
+               subtitle: {
+                 path: II
+               }
+             },
+             confirmText: "general:delete",
+             destructive: !0,
+             cancelText: "general:cancel",
+             middleScreenPopupContainerClassName: aI.c
+           }).getResult().then((JI => {
+             !0 === JI && LI(II)
+           }))
+ ... (302 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L301-L320` → after: `L718-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L718-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L718-L1942) · [Before (L301-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L301-L320)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Explore the mines",
-           action: {
-             type: "playGame",
-             game: "skyblock"
-           }
-         }
-       }, {
-         author: "Oliver",
-         date: new Date("2026-10-14T12:00:00Z"),
-         title: "Invite Your Friends! \ud83d\udce8",
-         description: "Invite a friend to your game or party from their profile, and they'll get a notification to join you.\n\n Missed one? Your invites wait in the Social menu until they expire.",
-         callToAction: {
-           color: "blue",
-           label: "Open Social",
- ... (4 more removed lines; see GitHub link above)
+         rI = (0, nI.e)(JI),
+         mI = (0, nI.e)(pI);
+       if (yI.g in pI && yI.h in pI) {
+         const II = null !== rI && void 0 !== rI ? rI : yI.h,
+           iI = II === yI.g ? yI.h : yI.g;
+         var EI;
+         if (!(II in pI)) pI[II] = null !== (EI = JI[II]) && void 0 !== EI ? EI : "";
+         return delete pI[iI], pI
+       }
+       var gI;
+       return rI && !(rI in pI) ? (mI || (pI[rI] = null !== (gI = JI[rI]) && void 0 !== gI ? gI : ""), pI) : (mI || rI || (pI[yI.g] = null !== (iI = pI[yI.g]) && void 0 !== iI ? iI : "", delete pI[yI.h]), pI)
+     }
+ 
+     function rJ(II, JI) {
+       const iI = (0, nI.e)(JI),
+         pI = yI.g in JI && yI.h in JI;
+ ... (1209 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L322-L331` → after: `L1944-L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L1944-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L1944-L1957) · [Before (L322-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L322-L331)

```diff
-         showPopupOnLoad: !1
-       }, {
-         author: ["JBL", "AnxietreeDev"],
-         date: new Date("2026-10-13T13:45:00Z"),
-         title: "New Horror Hotel Rooms!",
-         description: "Just when you thought you'd completed it...\n Decide if you want to find out the meaning of life!",
-         image: "horror_hotel_more_rooms.jpg",
-         onClickImage: {
-           type: "playGame",
-           game: "horrorHotel"
+         kI = [],
+         eI = (mI, EI) => {
+           var gI;
+           EI ? kI.push({
+             ...mI,
+             place: {
+               join: EI
+             },
+             preview: pI.groups[EI],
+             keepsCodeRoom: !0
+           }) : (gI = mI.place, YJ(OJ(dJ(II, iI, gI), JI), rI) || kI.push({
+             ...mI,
+             keepsCodeRoom: !1
+           }))
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L333-L335` → after: `L1959-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L1959-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L1959-L2340) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L333-L335)

```diff
-         mobileNotification: {
-           title: "New Horror Hotel Rooms!",
-           body: "Just when you thought you'd completed it...\n Decide if you want to find out the meaning of life!"
+         [PI, DI] = ri(pI.main),
+         [LI, XI] = ri(pI.code),
+         HI = {
+           left: [pI.main.left + 10 + 20, DI],
+           right: [pI.main.left + pI.main.width - 10 - 20, DI],
+           top: [PI, pI.main.top + 10 + 20],
+           bottom: [PI, pI.main.top + pI.main.height - 10 - 20]
+         };
+       for (const qI of GJ) {
+         const II = {
+             dock: qI
+           },
+           JI = pI.docks[qI],
+           iI = EI(qI) > 1 && JI ? Ei(JI, fJ(qI)) : gi(qI, pI),
+           gI = (0 === rI[qI].length ? wi(qI, iI, pI, MI(qI)) : xI(qI)) ? Mi(mI, iI, pI) : null,
+           [wI, uI] = ii[qI];
+ ... (366 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L337-L353` → after: `L2342-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L2342-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L2342-L2353) · [Before (L337-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L337-L353)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Try it now",
-           action: {
-             type: "playGame",
-             game: "horrorHotel"
-           }
-         }
-       }, {
-         author: "pegasys",
-         date: new Date("2026-10-09T12:00:00Z"),
-         title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
-         description: "Open Super Armour and Super Weapon lucky blocks to loot powerful new gear sets, each with its own special ability:\n \u2022 Spectral Armour - stand still to turn invisible.\n \u2022 Astral Armour - jump higher.\n \u2022 Magmasteel Weapons - set the ground un … [truncated]
-         image: "lucky_bedwars_gear_sets.jpg",
-         onClickImage: {
-           type: "playGame",
- ... (1 more removed lines; see GitHub link above)
+         CI = (II, JI) => {
+           const iI = function(II, JI, iI, pI) {
+             const rI = sJ(II, iI),
+               mI = OJ(II, JI)[rI],
+               EI = pI.groups[iI];
+             if (!mI.some((II => 1 === II.ids.length && II.ids[0] === iI)) || !EI) return null;
+             const gI = fJ(rI);
+             return (mI.length > 1 ? (gI ? EI.height : EI.width) < 160 : gI ? pI.codeWidth < 280 : pI.code.height < 160) ? Mi(Object.keys(pI.groups).filter((II => II !== iI)), EI, pI) : null
+           }(JI, uI, II, qi(nI(II).closest(".CodeEditorMainArea")));
+           return iI ? (XI(II, iI), dJ(JI, II, {
+             join: iI
+           })) : JI
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L355-L357` → after: `L2355-L2968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L2355-L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L2355-L2968) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L355-L357)

```diff
-         mobileNotification: {
-           title: "Lucky Bedwars: New Armour & Weapons! \u2694\ufe0f",
-           body: "Loot new armour and weapon sets with special abilities - turn invisible, set enemies on fire and more!"
+         FI = (0, pI.useRef)(null),
+         NI = uI.join();
+       (0, pI.useLayoutEffect)((() => {
+         const II = FI.current;
+         FI.current = uI;
+         const JI = uI.filter((JI => II && !II.includes(JI)));
+         if (EI || 0 === JI.length) return;
+         const iI = RJ.get(),
+           pI = JI.reduce(aJ, iI),
+           rI = 1 === JI.length ? CI(JI[0], pI) : pI;
+         YJ(rI, iI) || wI(rI)
+       }), [NI, EI]);
+       const AI = Object.fromEntries(uI.map((II => [II, xI(II).close]))),
+         VI = OJ(gI, uI),
+         bI = II => tJ(gI, II.ids[0]).ids[0],
+         WI = function(II) {
+ ... (598 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L359-L632` → after: `L2970-L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR2970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L2970-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L2970-L5198) · [Before (L359-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L359-L632)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Play now!",
-           action: {
-             type: "playGame",
-             game: "luckyBedwars"
-           }
-         }
-       }, {
-         author: ["Dirty Flea Sack", "ellie", "Harry", "AnxietreeDev"],
-         date: new Date("2026-10-07T08:00:00Z"),
-         title: "New Game: Skyblock!",
-         description: "Your Skyblock adventure begins! Complete quests, explore new islands and conquer dungeons in our new questing RPG!",
-         image: "skyblock_thumbnail_large.jpg",
-         onClickImage: {
-           type: "playGame",
- ... (258 more removed lines; see GitHub link above)
+         uI = JI ? (0, rp.h)(MI, "pointerup") : null,
+         xI = {
+           onPointerDown: II => {
+             null === uI || void 0 === uI || uI.onPointerDown(II)
+           },
+           onPointerMove: II => {
+             EI.current = mp(II)
+           },
+           onPointerLeave: () => {
+             EI.current = null
+           },
+           onPointerUp: null === uI || void 0 === uI ? void 0 : uI.onPointerUp,
+           onClick: II => {
+             "pointerType" in II.nativeEvent && "touch" === II.nativeEvent.pointerType || MI(II)
+           }
+         };
+ ... (2213 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L634-L650` → after: `L5200-L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L5200-L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L5200-L5363) · [Before (L634-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L634-L650)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Storm the frontline!",
-           action: {
-             type: "playGame",
-             game: "frontline"
-           }
-         }
-       }, {
-         date: new Date("2026-07-20T13:00:00Z"),
-         title: "Slimes and Night are in Survival! \ud83c\udf19",
-         image: "day_night_slime.jpg",
-         description: "Will tamed slimes help you survive the night?\n \u2022 Day & Night is now enabled by default in survival\n \u2022 New rare slime mobs with bright slime trails\n \u2022 New mob settings for custom game devs",
-         author: ["Harry", "Tom"],
-         mobileNotification: {
-           title: "Slimes and Day & Night in Survival!",
- ... (1 more removed lines; see GitHub link above)
+         children: [kI, JI && (0, gI.jsx)("div", {
+           className: "ResizableSidePanelHandle",
+           role: "separator",
+           "aria-orientation": qI ? "horizontal" : "vertical",
+           onPointerDown: II => {
+             if (0 !== II.button) return;
+             II.preventDefault();
+             const JI = eI.current,
+               iI = Array.from(JI.parentElement.children).reduce(((II, iI) => {
+                 const pI = getComputedStyle(iI);
+                 if (iI === JI || "0" === pI.flexGrow) return II;
+                 const rI = qI ? pI.minHeight : pI.minWidth,
+                   mI = parseFloat(rI);
+                 "auto" === rI || rI.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${rI} isn't a length, so it may be squeezed`);
+                 const EI = Math.max(MI, mI || 0);
+                 return II + Math.max(0, (II => qI ? II.clientHeight : II.clientWidth)(iI) - EI)
+ ... (148 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L652-L657` → after: `L5365-L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L5365-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L5365-L5368) · [Before (L652-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L652-L657)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Try it now!",
-           action: {
-             type: "playGame",
-             game: "classic_survival"
+         optOut: {
+           cancelText: "aiHelperSafetyCheck:noThanks",
+           decline: () => {
+             EI.set(!1)
```

#### 16. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L660-L676` → after: `L5371-L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L5371-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L5371-L6234) · [Before (L660-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L660-L676)

```diff
-       }, {
-         date: new Date("2026-07-15T09:00:00Z"),
-         title: "Containment Breach - New Anomalies! \ud83e\uddea",
-         image: "containmentBreachBroodfather.jpg",
-         description: 'Two new anomalies just breached containment:\n \u2022 ANOM-0808 "Broodfather" \ud83e\udddf - spawns zombies faster than you can kill them, and the corpses explode. Don\'t stand near the bodies!\n \u2022 ANOM-1033 "Deadlock" \ud83d\udca3 - the room is rigged  … [truncated]
-         author: "ellie",
-         mobileNotification: {
-           title: "Containment Breach update \ud83e\uddea",
-           body: "Face the Broodfather & Deadlock, and build your perfect loadout!"
-         },
-         callToAction: {
-           color: "blue",
-           label: "Fight the new anomalies!",
-           action: {
-             type: "playGame",
-             game: "containmentBreach"
- ... (1 more removed lines; see GitHub link above)
+       });
+     async function wI() {
+       return null !== await EI.refresh() ? EI.get() : null === EI.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await gI.ask(), EI.get())
+     }
+   },
+   42669: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI
+     });
+     var pI = iI(42626);
+     class rI {
+       constructor(II, JI) {
+         this.accept = II, this.popup = JI, this.isAsking = !1, this.closePopup = null
+       }
+       async ask() {
+         if (this.isAsking) return !1;
+ ... (848 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L678-L686` → after: `L6236-L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6236-L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L6236-L6277) · [Before (L678-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L678-L686)

```diff
-       }, {
-         date: new Date("2026-07-08T09:00:00Z"),
-         title: "Bedwars ranked 1v1 and new 4v4 map",
-         image: "4v4_interchange.jpg",
-         description: "New ranked Bedwars mode for 1v1! \u2694\ufe0f\nSmaller map and faster pace, no teammates to blame now.\n\nAnd try out the new 4v4 map, Interchange! \ud83d\ude97\n\nAlso includes quality of life changes:\n \u2022 Win streak system\n \u2022 MVP system\n \u2022 … [truncated]
-         author: ["Harry", "jasninus", "pixelbaker"],
-         mobileNotification: {
-           title: "Play 1v1 Bedwars now!",
-           body: "Also try out new 4v4 Map: Interchange! \u2694\ufe0f"
+         await CI(II, JI)
+       }
+     }
+     async function AI(II) {
+       if (II.size > 64) return gI;
+       const JI = await II.text();
+       return Array.from(JI).some((II => {
+         const JI = II.charCodeAt(0);
+         return JI < 9 || JI > 13 && JI < 32 || 65533 === JI
+       })) ? gI : JI
+     }
+     async function VI(II, JI) {
+       try {
+         const {
+           dir: iI,
+           fileName: pI
+ ... (26 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L688-L718` → after: `L6279-L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6279-L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L6279-L6388) · [Before (L688-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L688-L718)

```diff
-         callToAction: {
-           color: "blue",
-           label: "Play 1v1 now!",
-           action: {
-             type: "playGame",
-             game: "bedwars_1v1"
-           }
-         }
-       }, {
-         date: new Date("2026-07-06T09:00:00Z"),
-         title: "Frontline \u2694\ufe0f vs Containment Breach \ud83e\uddea",
-         image: "FrontlineVContainmentBreach.png",
-         description: "Two new games are here, with two completely different fights. Which one's your favorite?\nFrontline \u2694\ufe0f :\n \u2022 Classic all-out warfare on a massive scale\n \u2022 Grab a vehicle, capture points for your team, and earn new powerful kits!\nContain … [truncated]
-         author: ["ellie", "Harry"],
-         mobileNotification: {
-           title: "Two new squad shooters \u2694\ufe0f\ud83e\uddea",
- ... (15 more removed lines; see GitHub link above)
+         kI = async () => {
+           if (!gI) try {
+             if (!await DI(II, "readwrite")) return;
+             const iI = await hI(II);
+             gI || JI(iI)
+           } catch (iI) {
+             console.error("[WorldCodeDirectorySync] Failed to read watched directory", iI)
+           }
+         };
+       kI();
+       const eI = window.FileSystemObserver;
+       if (eI) try {
+         uI = new eI((() => {
+           xI()
+         })), uI.observe(II, {
+           recursive: !0
+ ... (94 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L720-L736` → after: `L6390-L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6390-L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L6390-L6460) · [Before (L720-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L720-L736)

```diff
-         mobileNotification: {
-           title: "New Pirates map \ud83c\udff4\u200d\u2620\ufe0f",
-           body: "Play the new Pirates map - Dynasty Docks!"
-         }
-       }, {
-         date: new Date("2026-06-23T12:00:00Z"),
-         title: "\ud83d\udfe8Backrooms Update!\ud83d\udfe8",
-         description: "Backrooms just got deadlier - escaping isn't always as simple as finding the blue room.\n\u2022 Meet the Crone: a new hostile mob that charges at you and hits hard \ud83d\udc80\n\u2022 Floor exits can now be locked - search the level for keys before you can  … [truncated]
-         image: "backrooms_crone_keys.png",
-         author: "pegasys",
-         callToAction: {
-           color: "blue",
-           label: "Play Backrooms!",
-           action: {
-             type: "playGame",
-             game: "backrooms"
- ... (1 more removed lines; see GitHub link above)
+         children: yI.map((II => {
+           let {
+             icon: JI,
+             text: iI,
+             onPointerDown: pI,
+             analyticsClick: rI
+           } = II;
+           return (0, DI.jsxs)("div", {
+             className: "FloatingAction",
+             "data-pad-focusable": !0,
+             onPointerUp: II => {
+               void 0 !== rI && (0, kI.reportAnalyticsClick)(rI), pI(II), qI(!1), II.stopPropagation()
+             },
+             children: [(0, DI.jsx)(uI.d, {
+               name: JI
+             }), (0, DI.jsx)("div", {
+ ... (55 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L738-L796` → after: `L6462-L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6462-L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L6462-L6501) · [Before (L738-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L738-L796)

```diff
-         mobileNotification: {
-           title: "\ud83d\udfe8New Mob in the Backrooms!\ud83d\udfe8",
-           body: "the Crone now walks the endless halls, and some exits now have keys! \ud83d\udc80\ud83d\udd11"
-         }
-       }, {
-         date: new Date("2026-06-23T11:00:00Z"),
-         title: "One Block new skill and rotating trader!",
-         description: "Try out the Farming skill in One Block! \ud83c\udf3e\nWhile farming, you now sometimes get gold crops \ud83e\ude99\nActivate the skill to grow and harvest everything around you \ud83e\uddd1\u200d\ud83c\udf3e\nOther skills have also been reworked slightly.\n\ … [truncated]
-         image: "one_block_skills_rework.jpg",
-         author: ["jasninus"],
-         callToAction: {
-           color: "blue",
-           label: "Try it now!",
-           action: {
-             type: "playGame",
-             game: "oneBlock"
- ... (43 more removed lines; see GitHub link above)
+         run: wI({
+           type: "ban",
+           name: II
+         }, (() => function(II) {
+           return {
+             kind: "act",
+             icon: "user-unlock",
+             text: "lobbyManageEntry:unban",
+             destructive: !1,
+             confirm: null,
+             analyticsClick: {
+               id: "lobby_manage.unban",
+               value: "profile_card"
+             },
+             run: wI({
+               type: "unban",
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L798-L2149` → after: `L6503-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6503-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L6503-L7240) · [Before (L798-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L798-L2149)

```diff
-         mobileNotification: {
-           title: "Go to the moon! \ud83d\ude80\ud83c\udf15",
-           body: "You can now go to the moon in Build a Factory \ud83c\udfed"
-         }
-       }, {
-         date: new Date("2026-06-11T14:00:00Z"),
-         title: "Chunklock Protectors!\ud83d\udd10",
-         description: "Chunklock now has Protectors! Place a Protector block to protect your chunk from attackers\ud83d\udee1\ufe0f\nBut you need to fuel your Protectors to keep them protected from attackers\ud83d\udd25\nAttackers can raid your Protectors if they are willing to do … [truncated]
-         image: "chunklock_thumbnail.jpg",
-         author: ["pixelbaker", "jasninus"]
-       }, {
-         date: new Date("2026-06-10T13:00:00Z"),
-         title: "Chunklock is here!\ud83d\udd13",
-         description: "In Chunklock, you have to unlock every chunk first!\nMine, gather, and pay to crack open each chunk and claim the next.",
-         image: "chunklock_thumbnail.jpg",
-         author: ["pixelbaker", "jasninus"],
- ... (1336 more removed lines; see GitHub link above)
+         run: wI({
+           type: "kick",
+           name: mI
+         }, (() => gI ? MI(mI) : null))
+       })), null !== pI && void 0 !== pI && pI.can.ban && iI.push(MI(JI));
+       const uI = null !== pI && (0, EI.j)(pI).length > 0;
+       let xI = "lobbyManageEntry:manageLobby";
+       return uI && (xI = "none" === pI.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), iI.push({
+         kind: "leave",
+         icon: "users-gear",
+         text: xI,
+         destructive: !1,
+         onClick: () => {
+           (0, rI.e)({
+             page: "players",
+             focusName: JI,
+ ... (722 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L2151-L2215` → after: `L7242-L7248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L7242-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L7242-L7248) · [Before (L2151-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L2151-L2215)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on the Apple App Store",
-           action: {
-             type: "openUrl",
-             url: "https://apps.apple.com/gb/app/bloxd-io/id6720761703"
-           }
-         }
-       }, {
-         date: new Date("2025-07-03T13:00:00Z"),
-         title: "Jungle Update!",
-         description: "Jungle biomes can now be found in Bloxd! Explore the dense foliage to find jungle ruins, mango trees, wildcats and gorillas! You can tame wildcats with meat, and they'll get the zoomies if you feed them a very special plant... The gorillas may look friendly, … [truncated]
-         image: "jungle.jpg",
-         author: "Dirty Flea Sack",
-         callToAction: {
- ... (49 more removed lines; see GitHub link above)
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       rI = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L2217-L2263` → after: `L7250-L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L7250-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L7250-L7259) · [Before (L2217-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L2217-L2263)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on Play Store",
-           action: {
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
-           }
-         }
-       }, {
-         date: new Date("2025-05-30T12:00:00Z"),
-         title: "Knight Sword, Golem Pickaxe and Fur Armour!",
-         description: "A bunch of new items have dropped in Bloxd! Draugr Knights now carry a new sword - it's more powerful than a Diamond Sword, and it has knockback too! Golems now drop Golem Eyes, which can be used to craft a Golem Pickaxe. This special pickaxe has a chance to … [truncated]
-         image: "unique_tools_and_armour.jpg",
-         author: "Dirty Flea Sack"
-       }, {
- ... (31 more removed lines; see GitHub link above)
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
+       mI = {
+         files: {
+           "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call w … [truncated]
+           "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk … [truncated]
+           "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integ … [truncated]
+           "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number  … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L2265-L2891` → after: `L7261-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L7261-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L7261-L7319) · [Before (L2265-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L2265-L2891)

```diff
-         author: "Oliver",
-         callToAction: {
-           color: "blue",
-           label: "Get in on Play Store",
-           action: {
-             type: "openUrl",
-             url: "https://play.google.com/store/apps/details?id=io.bloxd.play"
-           }
-         }
-       }, {
-         date: new Date("2025-05-02T12:00:00Z"),
-         title: "Frozen Badlands!",
-         description: "Hostile mobs have made their way to the surface... and they've brought a new biome with them - the Frozen Badlands! Explore this new biome to find a new tree type, new blocks, and new mobs. Pay special attention for the Draugr Knight, which will now spawn de … [truncated]
-         image: "frozen_badlands.jpg",
-         author: "Dirty Flea Sack",
-         callToAction: {
- ... (611 more removed lines; see GitHub link above)
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be c … [truncated]
+       },
+       EI = {
+         files: {
+           "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = " … [truncated]
+           "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDime … [truncated]
+           "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spec … [truncated]
+           "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: m … [truncated]
+           "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./ … [truncated]
+           "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A w … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj … [truncated]
+         types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends Session … [truncated]
+ ... (43 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L2894-L2896` → after: `L7322-L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L7322-L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L7322-L7333) · [Before (L2894-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L2894-L2896)

```diff
-       const JD = Date.now();
-       let FD = null;
-       for (const kD of xD) kD.date.getTime() > JD || DD && !DD(kD) || (!FD || kD.date.getTime() > FD.date.getTime()) && (FD = kD);
+       const JI = [],
+         iI = new Set,
+         pI = II => {
+           if (iI.has(II)) return;
+           const rI = gI[II];
+           if (rI) {
+             iI.add(II);
+             for (const II of rI.dependencies) pI(II);
+             JI.push(II)
+           }
+         };
+       for (const rI of II) pI(rI);
```

#### 26. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L2899` → after: `L7336-L7419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L7336-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/262.js#L7336-L7419) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/262.js#L2899)

```diff
-   }
+   },
+   42630: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => wI,
+       h: () => gI,
+       j: () => EI,
+       k: () => mI,
+       n: () => MI,
+       p: () => uI,
+       q: () => PI,
+       u: () => eI,
+       v: () => kI
+     });
+     var pI = iI(813);
+     const rI = ["quickjs", "ses"];
+ 
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263, 264];
+ export const ids = [263];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   38012: (DD, JD, FD) => {
+   38307: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/263.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/263.js#L6)

```diff
-       logProfilePictureLayerFailure: () => UD
+       getLatestPublishedUpdateLog: () => gI,
+       updateLogsData: () => EI
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L27` → after: `L9-L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L9-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/263.js#L9-L2928) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/263.js#L8-L27)

```diff
-     var kD = FD(1585),
-       sD = FD(38014);
- 
-     function UD(DD, JD, FD, UD) {
-       (0, kD.logClientLineFromEveryPage)("profile picture layer failed to load", {
-         site: "profilePicture",
-         layer: DD,
-         src: JD,
-         outcome: FD,
-         failures: String(UD),
-         ...(0, sD.deviceLogFields)()
-       })
-     }
-   },
-   38014: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
- ... (4 more removed lines; see GitHub link above)
+     var pI = iI(196),
+       rI = iI(453);
+     const mI = "\xa0\xa0\xa0\xa0",
+       EI = [{
+         author: "Slushie",
+         date: new Date("2026-12-16T15:45:00Z"),
+         title: "SuperGem Gift Cards \ud83c\udf81",
+         description: "Give SuperGems to any Bloxd player with a gift card!\n\n\ud83c\udf81 Anyone can buy one at bloxd.io/gift-card, no account needed\n\u26a1 The code arrives in seconds\n\ud83d\udc8e Got a code? Redeem it from the Store",
+         image: "gift_cards.jpg",
+         onClickImage: {
+           type: "custom",
+           id: "giftCards"
+         },
+         callToAction: {
+           color: "gold",
+           label: "See gift cards",
+ ... (2904 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L30-L39` → after: `L2931-L2934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2931-L2934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/263.js#L2931-L2934) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/263.js#L30-L39)

```diff
-       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
-     }
- 
-     function xD() {
-       var DD;
-       return {
-         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
-         deviceMemory: UD((0, kD.w)()),
-         cores: UD(navigator.hardwareConcurrency)
-       }
+       const JI = Date.now();
+       let iI = null;
+       for (const pI of EI) pI.date.getTime() > JI || void 0 !== pI.showIf || II && !II(pI) || (!iI || pI.date.getTime() > iI.date.getTime()) && (iI = pI);
+       return iI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264];
+ export const ids = [264, 265];
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/264.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   38014: (DD, JD, FD) => {
+   38311: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       logProfilePictureLayerFailure: () => mI
+     });
+     var pI = iI(1696),
+       rI = iI(38317);
+ 
+     function mI(II, JI, iI, mI) {
+       (0, pI.logClientLineFromEveryPage)("profile picture layer failed to load", {
+         site: "profilePicture",
+         layer: II,
+         src: JI,
+         outcome: iI,
+         failures: String(mI),
+         ...(0, rI.deviceLogFields)()
+       })
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L9` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/264.js#L26-L27) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/264.js#L8-L9)

```diff
-     var kD = FD(3132),
-       sD = FD(905);
+     var pI = iI(3174),
+       rI = iI(991);
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L18-L19` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/264.js#L36-L37) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/264.js#L18-L19)

```diff
-         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
-         deviceMemory: UD((0, kD.w)()),
+         gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
+         deviceMemory: mI((0, pI.v)()),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [264, 265];
+ export const ids = [265];
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L330` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/265.js#L4-L330)

```diff
-   55388: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       CharacterPreview: () => qD
-     });
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(5516),
-       dD = FD(757),
-       uD = FD(4429),
-       pD = FD(4706),
-       zD = FD(38865),
-       jD = FD(5465),
-       tD = FD(4575),
-       eD = FD(1585),
-       yD = FD(4701),
- ... (311 more removed lines; see GitHub link above)
+   38317: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L334-L335` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/265.js#L8-L9) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/265.js#L334-L335)

```diff
-     var kD = FD(3132),
-       sD = FD(905);
+     var pI = iI(3174),
+       rI = iI(991);
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L344-L345` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/265.js#L18-L19) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/265.js#L344-L345)

```diff
-         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
-         deviceMemory: UD((0, kD.w)()),
+         gpu: null !== (II = (0, rI.r)()) && void 0 !== II ? II : "unknown",
+         deviceMemory: mI((0, pI.v)()),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [266];
+ export const ids = [265, 266];
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L10016` → after: `L4-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L4-L128) · [Before (L4-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L4-L10016)

```diff
-   38020: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(DD, JD, FD) {
-               DD.exports = FD(7588)
-             },
-             5036: function(DD, JD, FD) {
-               FD(1719), FD(5677), FD(6394), FD(5334), FD(6969), FD(2021), FD(8328), FD(2129);
-               var kD = FD(1287);
-               DD.exports = kD.Promise
-             },
-             2582: function(DD, JD, FD) {
-               FD(1646), FD(6394), FD(2004), FD(462), FD(8407), FD(2429), FD(1172), FD(8288), FD(1274), FD(8201), FD(6626), FD(3211), FD(9952), FD(15), FD(9831), FD(7521), FD(2972), FD(6956), FD(5222), FD(2257);
-               var kD = FD(1287);
- ... (9997 more removed lines; see GitHub link above)
+   56098: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       CharacterPreview: () => KI
+     });
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(5779),
+       gI = iI(813),
+       wI = iI(4702),
+       MI = iI(4984),
+       uI = iI(39196),
+       xI = iI(5735),
+       kI = iI(4891),
+       eI = iI(1696),
+       PI = iI(4977),
+ ... (109 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10018-L10151` → after: `L130-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L130-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L130-L143) · [Before (L10018-L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10018-L10151)

```diff
-                   for (zD = Object.entries(DD[10].header), sD = 0; sD < zD.length; sD += 1) {
-                     var UD = es(DD, zD, sD);
-                     jD[sD] ? jD[sD].p(UD, FD) : (jD[sD] = bs(UD), jD[sD].c(), jD[sD].m(JD, null))
-                   }
-                   for (; sD < jD.length; sD += 1) jD[sD].d(1);
-                   jD.length = zD.length
-                 }
-               },
-               i: function(DD) {
-                 pD || ((0, xD.Ui)(dD.$$.fragment, DD), pD = !0)
-               },
-               o: function(DD) {
-                 (0, xD.etI)(dD.$$.fragment, DD), pD = !1
-               },
-               d: function(DD) {
-                 DD && (0, xD.ogt)(JD), (0, xD.vpE)(dD), (0, xD.RMB)(jD, DD)
- ... (118 more removed lines; see GitHub link above)
+                   return !(null !== (JI = II.cantDraw) && void 0 !== JI && JI.call(II))
+                 }), (JI => (console.error("Failed to draw the character preview", JI), tI.current === II && vI.current === pI && II.isReady() && HI("draw", JI, qJ.current), !1))),
+                 mI = new Promise((II => {
+                   setTimeout((() => {
+                     II("capped")
+                   }), 1e4)
+                 }));
+               Promise.race([rI, mI]).then((mI => {
+                 if (tI.current !== II || vI.current !== pI) return;
+                 iI && EJ.current && gJ(!1);
+                 const EI = QI.current;
+                 JI && !zI.current && EI && (zI.current = !0, "capped" === mI ? function(II, JI, iI, pI, rI) {
+                   qI.has(iI.owner) || (qI.add(iI.owner), HI("unfinished", new Error("the character preview hadn't drawn after 10000 ms"), iI, (() => {
+                     var JI;
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10153` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L145-L146) · [Before (L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10153)

```diff
-                       10: DD.item
+                       ...null === (JI = II.drawWaitState) || void 0 === JI ? void 0 : JI.call(II),
+                       ...(0, LI.deviceLogFields)()
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10155-L10520` → after: `L148-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L148-L151) · [Before (L10155-L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10155-L10520)

```diff
-                   }, function(DD) {
-                     return DD.item ? 1024 : 0
-                   }],
-                   empty: [Ls],
-                   header: [Bs]
-                 },
-                 $$scope: {
-                   ctx: DD
-                 }
-               }
-             }), {
-               c: function() {
-                 JD = (0, xD.bGB)("div"), FD = (0, xD.bGB)("div"), (0, xD.YCL)(kD.$$.fragment), (0, xD.Ljt)(FD, "class", "vc-plugin-content"), (0, xD.Ljt)(JD, "class", "vc-table")
-               },
-               m: function(DD, UD) {
-                 (0, xD.$Tr)(DD, JD, UD), (0, xD.R3I)(JD, FD), (0, xD.yef)(kD, FD, null), sD = !0
- ... (350 more removed lines; see GitHub link above)
+                   }))), pI(!1), JI.then((II => {
+                     II && rI()
+                   }))
+                 }(II, rI, qJ.current, EI, (() => {
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10522-L10679` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L153-L154) · [Before (L10522-L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10522-L10679)

```diff
-                   for (kD = DD[0].childNodes, UD = 0; UD < kD.length; UD += 1) {
-                     var uD = Xs(DD, kD, UD);
-                     sD[UD] ? (sD[UD].p(uD, FD), (0, xD.Ui)(sD[UD], 1)) : (sD[UD] = uU(uD), sD[UD].c(), (0, xD.Ui)(sD[UD], 1), sD[UD].m(JD.parentNode, JD))
-                   }
-                   for ((0, xD.dvw)(), UD = kD.length; UD < sD.length; UD += 1) dD(UD);
-                   (0, xD.gbL)()
-                 }
-               },
-               i: function(DD) {
-                 if (!FD) {
-                   for (var JD = 0; JD < kD.length; JD += 1)(0, xD.Ui)(sD[JD]);
-                   FD = !0
-                 }
-               },
-               o: function(DD) {
-                 sD = sD.filter(Boolean);
- ... (142 more removed lines; see GitHub link above)
+                   tI.current === II && vI.current === pI && II.isReady() && (null === (JI = UI.current) || void 0 === JI || JI.call(UI))
+                 })) : EI(mI))
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10681-L10735` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L156-L159) · [Before (L10681-L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10681-L10735)

```diff
-             }, kD, function(JD) {
-               xD.cKT.call(this, DD, JD)
-             }]
-           }
-           var eU = function(JD) {
-               function FD(DD) {
-                 var FD;
-                 return FD = JD.call(this) || this, (0, xD.S1n)((0, sD.Z)(FD), DD, tU, jU, xD.N8, {
-                   node: 0
-                 }), FD
-               }
-               return (0, UD.Z)(FD, JD), (0, DD.Z)(FD, [{
-                 key: "node",
-                 get: function() {
-                   return this.$$.ctx[0]
-                 },
- ... (39 more removed lines; see GitHub link above)
+             }))
+           }), [gJ]);
+         return (0, mI.useImperativeHandle)(JI, (() => {
+           const II = (II, JI) => {
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10737-L10752` → after: `L161-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L161-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L161-L166) · [Before (L10737-L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10737-L10752)

```diff
-             return (0, xD.FIv)(DD, Hs, (function(DD) {
-               return FD(0, kD = DD)
-             })), [kD, function(JD) {
-               xD.cKT.call(this, DD, JD)
-             }]
-           }
-           var GU = function(DD) {
-               function JD(JD) {
-                 var FD;
-                 return FD = DD.call(this) || this, (0, xD.S1n)((0, sD.Z)(FD), JD, rU, hU, xD.N8, {}), FD
-               }
-               return (0, UD.Z)(JD, DD), JD
-             }(xD.f_C),
-             BU = GU,
-             LU = function(DD) {
-               function JD(JD, FD, kD) {
+             (SI.current[II] = JI, null !== nI && void 0 !== nI && nI[II]) || (null === (iI = tI.current) || void 0 === iI || iI.setCosmetic(II, JI), hJ())
+           };
+           return {
+             updateCosmetic: II,
+             setAllCosmetics(JI) {
+               for (const pI of gI.s) {
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10754-L10973` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L168) · [Before (L10754-L10973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10754-L10973)

```diff
-                 return void 0 === kD && (kD = {}), (sD = DD.call(this, JD, FD, BU, kD) || this).isInited = !1, sD.observer = void 0, sD.nodeMap = void 0, sD
-               }(0, UD.Z)(JD, DD);
-               var FD = JD.prototype;
-               return FD.onShow = function() {
-                 this.isInited || this._init()
-               }, FD.YK = function() {
-                 DD.prototype.YK.call(this), this.isInited && (this.observer.disconnect(), this.isInited = !1, this.nodeMap = void 0, Hs.set(void 0))
-               }, FD.onAddTool = function(DD) {
-                 var JD = this;
-                 DD([{
-                   name: "Expand",
-                   global: !1,
-                   onClick: function(DD) {
-                     JD._expandActivedNode()
-                   }
-                 }, {
- ... (204 more removed lines; see GitHub link above)
+                 II(pI, null !== (iI = JI[pI]) && void 0 !== iI ? iI : (0, wI.e)(pI))
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10977-L10988` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L171-L173) · [Before (L10977-L10988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10977-L10988)

```diff
-             CU = function(DD, JD, FD) {
-               "undefined" != typeof document && void 0 !== document.cookie && (document.cookie = encodeURIComponent(DD) + "=" + encodeURIComponent(JD) + function(DD) {
-                 void 0 === DD && (DD = {});
-                 var JD = DD,
-                   FD = JD.path,
-                   kD = JD.domain,
-                   sD = JD.expires,
-                   UD = JD.secure,
-                   xD = JD.sameSite,
-                   dD = ["none", "lax", "strict"].indexOf((xD || "").toLowerCase()) > -1 ? xD : null;
-                 return [null == FD ? "" : ";path=" + FD, null == kD ? "" : ";domain=" + kD, null == sD ? "" : ";expires=" + sD.toUTCString(), void 0 === UD || !1 === UD ? "" : ";secure", null === dD ? "" : ";SameSite=" + dD].join("")
-               }(FD))
+             isReady() {
+               var II, JI;
+               return null !== (II = null === (JI = tI.current) || void 0 === JI ? void 0 : JI.isReady()) && void 0 !== II && II
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10990-L10991` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L175-L177) · [Before (L10990-L10991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10990-L10991)

```diff
-             ZU = function() {
-               return "undefined" == typeof document || void 0 === document.cookie ? "" : document.cookie
+             resetCamera() {
+               var II;
+               null === (II = tI.current) || void 0 === II || II.resetCamera()
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L10993-L11124` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L179-L181) · [Before (L10993-L11124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L10993-L11124)

```diff
-             VU = function() {
-               function JD() {}
-               var FD = JD.prototype;
-               return FD.key = function(DD) {
-                 return DD < this.keys.length ? this.keys[DD] : null
-               }, FD.setItem = function(DD, JD, FD) {
-                 CU(DD, JD, FD)
-               }, FD.getItem = function(DD) {
-                 var JD = cU(ZU());
-                 return Object.prototype.hasOwnProperty.call(JD, DD) ? JD[DD] : null
-               }, FD.removeItem = function(DD, JD) {
-                 for (var FD, kD, sD = ["", "/"], UD = (null == (FD = location) || null == (kD = FD.hostname) ? void 0 : kD.split(".")) || []; UD.length > 1;) sD.push(UD.join(".")), UD.shift();
-                 for (var xD = 0; xD < sD.length; xD++)
-                   for (var dD, uD, pD = (null == (dD = location) || null == (uD = dD.pathname) ? void 0 : uD.split("/")) || [], zD = ""; pD.length > 0;) {
-                     zD += ("/" === zD ? "" : "/") + pD.shift();
-                     var jD = IU(IU({}, JD), {}, {
- ... (116 more removed lines; see GitHub link above)
+             setOrbit(II) {
+               var JI;
+               null === (JI = tI.current) || void 0 === JI || JI.setOrbit(II)
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L11126-L11460` → after: `L183-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L183-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L183-L236) · [Before (L11126-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L11126-L11460)

```diff
-             iU = function(FD) {
-               function kD() {
-                 var DD;
-                 return (DD = FD.call(this) || this).storage = new Map, TU.activedName.subscribe((function(DD) {
-                   var JD = (0, Kk.U2)(TU.defaultStorages);
-                   JD.length > 0 && -1 === JD.indexOf(DD) && TU.activedName.set(JD[0])
-                 })), TU.defaultStorages.subscribe((function(JD) {
-                   -1 === JD.indexOf((0, Kk.U2)(TU.activedName)) && TU.activedName.set(JD[0]), DD.updateEnabledStorages()
-                 })), DD
-               }(0, UD.Z)(kD, FD);
-               var sD = kD.prototype;
-               return sD.getItem = function() {
-                 var DD = fU(cF().mark((function DD(JD) {
-                   return cF().wrap((function(DD) {
-                     for (;;) switch (DD.prev = DD.next) {
-                       case 0:
- ... (319 more removed lines; see GitHub link above)
+             turnCamera(II) {
+               var JI;
+               const iI = MI.e[cI];
+               null === (JI = tI.current) || void 0 === JI || JI.setOrbit({
+                 ...iI,
+                 yaw: iI.yaw + II
+               })
+             },
+             async ensureReadyForCapture(II) {
+               var JI;
+               await (null === (JI = tI.current) || void 0 === JI ? void 0 : JI.untilDrawn(II))
+             },
+             getDevTools() {
+               var II;
+               return null !== (II = tI.current) && void 0 !== II && II.isReady() ? tI.current.dev : null
+             },
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L11462-L11508` → after: `L238-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L238-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L238-L248) · [Before (L11462-L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L11462-L11508)

```diff
-           }
- 
-           function RU(DD) {
-             for (var JD, FD, kD, sD, UD = DD[0], dD = [], uD = 0; uD < UD.length; uD += 1) dD[uD] = aU(mU(DD, UD, uD));
-             var pD = function(DD) {
-                 return (0, xD.etI)(dD[DD], 1, 1, (function() {
-                   dD[DD] = null
-                 }))
-               },
-               zD = null;
-             return UD.length || (zD = KU()), {
-               c: function() {
-                 JD = (0, xD.bGB)("div"), (FD = (0, xD.bGB)("div")).innerHTML = '<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>', kD = (0, xD.DhX)();
-                 for (var DD = 0; DD < dD.length; DD += 1) dD[DD].c();
-                 zD && zD.c(), (0, xD.Ljt)(FD, "class", "vc-table-row"), (0, xD.Ljt)(JD, "class", "vc-table")
-               },
- ... (31 more removed lines; see GitHub link above)
+           };
+           return ZI.push(pI), () => {
+             JI = !1, II();
+             const iI = tI.current;
+             hI === iI && (iI.resetCamera(), hI = null), iI.close(), tI.current = null;
+             const rI = ZI.indexOf(pI);
+             if (ZI.splice(rI, 1), rI === ZI.length && rI > 0) {
+               const II = ZI[rI - 1];
+               queueMicrotask((() => {
+                 ZI.at(-1) === II && null === hI && uI.g.sharesCharacter() && II.reopen()
+               }))
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L11511-L11892` → after: `L251-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L251-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/266.js#L251-L542) · [Before (L11511-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/266.js#L11511-L11892)

```diff
- 
-           function HU(DD, FD, kD) {
-             var sD, UD = this && this.__awaiter || function(DD, JD, FD, kD) {
-                 return new(FD || (FD = Promise))((function(sD, UD) {
-                   function xD(DD) {
-                     try {
-                       uD(kD.next(DD))
-                     } catch (DD) {
-                       UD(DD)
-                     }
-                   }
- 
-                   function dD(DD) {
-                     try {
-                       uD(kD.throw(DD))
-                     } catch (DD) {
- ... (366 more removed lines; see GitHub link above)
+         }), []), (0, mI.useEffect)((() => {
+           tI.current.setStill(GI)
+         }), [GI]), (0, mI.useEffect)((() => {
+           oI <= 0 || fI <= 0 || tI.current.resize(oI, fI)
+         }), [oI, fI]), (0, mI.useEffect)((() => {
+           const II = uI.g.sharesCharacter() && hI !== tI.current;
+           if (!YI || JJ.current === WI || II) return;
+           JJ.current = WI;
+           const JI = tI.current;
+           void 0 === WI ? (JI.resetCamera(), JI.setOrbit(MI.e[cI])) : JI.setZoom(WI)
+         }), [WI, YI, cI]), (0, mI.useEffect)((() => {
+           if (0 === dI) return;
+           const II = TI.current;
+           for (const JI of gI.s) {
+             const iI = null === nI || void 0 === nI ? void 0 : nI[JI],
+               pI = II[JI];
+ ... (276 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L2)

```diff
- export const ids = [267, 268];
+ export const ids = [267];
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L36` → after: `L4-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L4-L5409) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L4-L36)

```diff
-   38027: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       GemsBought: () => vD
-     });
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(1447),
-       dD = FD(4575),
-       uD = FD(38034),
-       pD = FD(6738),
-       zD = FD(2449),
-       jD = FD(4838),
-       tD = FD(2349),
-       eD = FD(5868),
-       yD = FD(4563),
- ... (17 more removed lines; see GitHub link above)
+   38323: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(II, JI, iI) {
+               II.exports = iI(7588)
+             },
+             5036: function(II, JI, iI) {
+               iI(1719), iI(5677), iI(6394), iI(5334), iI(6969), iI(2021), iI(8328), iI(2129);
+               var pI = iI(1287);
+               II.exports = pI.Promise
+             },
+             2582: function(II, JI, iI) {
+               iI(1646), iI(6394), iI(2004), iI(462), iI(8407), iI(2429), iI(1172), iI(8288), iI(1274), iI(8201), iI(6626), iI(3211), iI(9952), iI(15), iI(9831), iI(7521), iI(2972), iI(6956), iI(5222), iI(2257);
+               var pI = iI(1287);
+ ... (5390 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L38-L120` → after: `L5411-L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L5411-L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L5411-L8877) · [Before (L38-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L38-L120)

```diff
-         })
-       })),
-       SD = 520,
-       fD = 220,
-       nD = 100;
- 
-     function qD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const kD = uD.soundManager.play(DD, JD);
-         1 !== FD && kD.rate(FD)
-       } catch (kD) {
-         console.warn("[gems-bought] a sound failed to play", kD)
-       }
-     }
- 
- ... (67 more removed lines; see GitHub link above)
+         }, __nested_webpack_require_223763__.g = function() {
+           if ("object" == typeof globalThis) return globalThis;
+           try {
+             return this || new Function("return this")()
+           } catch (II) {
+             if ("object" == typeof window) return window
+           }
+         }(), __nested_webpack_require_223763__.o = function(II, JI) {
+           return Object.prototype.hasOwnProperty.call(II, JI)
+         };
+         var __nested_webpack_exports__ = {};
+         return function() {
+           __nested_webpack_require_223763__.d(__nested_webpack_exports__, {
+             default: function() {
+               return Rm
+             }
+ ... (3451 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L122-L127` → after: `L8879-L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R8879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L8879-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L8879-L10103) · [Before (L122-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L122-L127)

```diff
-               transform: `translate(${zD}px, ${eD}px) scale(0.55)`,
-               opacity: 1
-             }], {
-               duration: SD,
-               delay: FD > 1 ? fD * sD / (FD - 1) : 0,
-               fill: "both"
+               fixedHeight: !0
+             }, XI, HI, pI, function(II) {
+               iI(3, wI = II)
+             }]
+           }
+           var Np = function(JI) {
+               function iI(II) {
+                 var iI;
+                 return iI = JI.call(this) || this, (0, EI.S1n)((0, rI.Z)(iI), II, Fp, Cp, EI.N8, {
+                   pluginId: 7,
+                   showCmd: 0,
+                   filterType: 8,
+                   showTimestamps: 1,
+                   scrollToTop: 9,
+                   scrollToBottom: 10,
+                   options: 11
+ ... (1209 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L129-L133` → after: `L10105-L10221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10105-L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10105-L10221) · [Before (L129-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L129-L133)

```diff
-           return hD.onfinish = () => {
-             JD.style.visibility = "hidden";
-             const kD = yD ? LD : rD;
-             LD -= kD, GD.f.addInFlight(GD.d, -kD), DD.animate([{
-               scale: yD ? "1.22" : "1.12"
+             var jJ = II[10].responseSize > 0 && Vr(II);
+             return {
+               c: function() {
+                 JI = (0, EI.bGB)("div"), iI = (0, EI.bGB)("dl"), pI = (0, EI.bGB)("dd"), rI = (0, EI.fLW)(qJ), mI = (0, EI.bGB)("dd"), gI = (0, EI.fLW)(hJ), wI = (0, EI.bGB)("dd"), MI = (0, EI.fLW)(ZJ), uI = (0, EI.bGB)("dd"), xI = (0, EI.fLW)(KJ), kI = (0, EI.DhX)(), eI = (0, EI … [truncated]
+               },
+               m: function(II, PJ) {
+                 (0, EI.$Tr)(II, JI, PJ), (0, EI.R3I)(JI, iI), (0, EI.R3I)(iI, pI), (0, EI.R3I)(pI, rI), (0, EI.R3I)(iI, mI), (0, EI.R3I)(mI, gI), (0, EI.R3I)(iI, wI), (0, EI.R3I)(wI, MI), (0, EI.R3I)(iI, uI), (0, EI.R3I)(uI, xI), (0, EI.R3I)(JI, kI), (0, EI.R3I)(JI, eI), (0, EI.R … [truncated]
+               },
+               p: function(pI, mI) {
+                 II = pI, (!LJ || 1024 & mI) && qJ !== (qJ = II[10].name + "") && (0, EI.rTO)(rI, qJ), (!LJ || 1024 & mI) && hJ !== (hJ = II[10].method + "") && (0, EI.rTO)(gI, hJ), (!LJ || 1024 & mI) && ZJ !== (ZJ = II[10].statusText + "") && (0, EI.rTO)(MI, ZJ), (!LJ || 1024 & m … [truncated]
+                 var wI = {};
+                 1024 & mI && (wI.content = II[10]), qI.$set(wI), (!LJ || 1024 & mI) && yJ !== (yJ = II[10].url + "") && (0, EI.rTO)(nI, yJ), (!LJ || 1024 & mI) && cJ !== (cJ = II[10].method + "") && (0, EI.rTO)(bI, cJ), (!LJ || 1024 & mI) && nJ !== (nJ = II[10].requestType + "")  … [truncated]
+                   VJ = null
+                 })), (0, EI.gbL)()), null !== II[10].getData ? bJ ? (bJ.p(II, mI), 1024 & mI && (0, EI.Ui)(bJ, 1)) : ((bJ = Kr(II)).c(), (0, EI.Ui)(bJ, 1), bJ.m(eI, IJ)) : bJ && ((0, EI.dvw)(), (0, EI.etI)(bJ, 1, 1, (function() {
+                   bJ = null
+                 })), (0, EI.gbL)()), null !== II[10].postData ? WJ ? (WJ.p(II, mI), 1024 & mI && (0, EI.Ui)(WJ, 1)) : ((WJ = cr(II)).c(), (0, EI.Ui)(WJ, 1), WJ.m(eI, JJ)) : WJ && ((0, EI.dvw)(), (0, EI.etI)(WJ, 1, 1, (function() {
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L135-L335` → after: `L10223-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10223-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10223-L10301) · [Before (L135-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L135-L335)

```diff
-               scale: "1"
-             }], {
-               duration: yD ? 380 : 140,
-               easing: "ease-out"
-             }), qD(yD ? "rpgHandleCoins1" : "pickUp", yD ? .45 : .3, yD ? 1 : 1 + .5 * sD / Math.max(1, FD - 1)), yD && (BD = setTimeout((() => {
-               pD.current()
-             }), UD))
-           }, hD
-         }));
-         return () => {
-           clearTimeout(BD);
-           for (const DD of nD) DD.onfinish = null, DD.cancel();
-           GD.f.addInFlight(GD.d, -LD)
-         }
-       }), [JD, FD, sD, UD]), (0, BD.jsx)(BD.Fragment, {
-         children: Array.from({
- ... (185 more removed lines; see GitHub link above)
+               fixedHeight: !0
+             }, rI, function(II) {
+               return xI(II.id)
+             }]
+           }
+           var jr = function(JI) {
+               function iI(II) {
+                 var iI;
+                 return iI = JI.call(this) || this, (0, EI.S1n)((0, rI.Z)(iI), II, Gr, Wr, EI.N8, {
+                   options: 5
+                 }), iI
+               }
+               return (0, mI.Z)(iI, JI), (0, II.Z)(iI, [{
+                 key: "options",
+                 get: function() {
+                   return this.$$.ctx[5]
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L337-L343` → after: `L10303-L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10303-L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10303-L10306) · [Before (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L337-L343)

```diff
-         }
-         if ("exit" === hD) {
-           const DD = setTimeout((() => {
-             (0, yD.h)(FD)
-           }), CD ? 0 : iD);
-           return () => {
-             clearTimeout(DD)
+ 
+           function vr(II, JI, iI) {
+             var pI = II.slice();
+             return pI[11] = JI[iI], pI
```

#### 8. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L345-L537` → after: `L10308-L10456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10308-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10308-L10456) · [Before (L345-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L345-L537)

```diff
-         }
-       }), [hD, OD, XD, FD, CD, AD]);
-       const pJ = FD.amount + FD.bonus;
-       return (0, BD.jsx)(pD.d, {
-         className: "GemsBoughtScreen",
-         close: sJ,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, BD.jsxs)("div", {
-           className: UD()("GemsBought", `GemsBought_${hD}`, `GemsBought_tier${FD.tier}`, {
-             GemsBoughtBig: OD.big,
-             GemsBoughtOwnWallet: JJ
-           }),
- ... (177 more removed lines; see GitHub link above)
+ 
+           function zr(II) {
+             var JI, iI, pI, rI = II[0].nodeType === Node.ELEMENT_NODE && Br(II),
+               mI = II[0].nodeType === Node.TEXT_NODE && um(II);
+             return {
+               c: function() {
+                 JI = (0, EI.bGB)("div"), rI && rI.c(), iI = (0, EI.DhX)(), mI && mI.c(), (0, EI.Ljt)(JI, "class", "vcelm-l"), (0, EI.VHj)(JI, "vc-actived", II[0]._isActived), (0, EI.VHj)(JI, "vc-toggle", II[0]._isExpand), (0, EI.VHj)(JI, "vcelm-noc", II[0]._isSingleLine)
+               },
+               m: function(II, gI) {
+                 (0, EI.$Tr)(II, JI, gI), rI && rI.m(JI, null), (0, EI.R3I)(JI, iI), mI && mI.m(JI, null), pI = !0
+               },
+               p: function(II, pI) {
+                 II[0].nodeType === Node.ELEMENT_NODE ? rI ? (rI.p(II, pI), 1 & pI && (0, EI.Ui)(rI, 1)) : ((rI = Br(II)).c(), (0, EI.Ui)(rI, 1), rI.m(JI, iI)) : rI && ((0, EI.dvw)(), (0, EI.etI)(rI, 1, 1, (function() {
+                   rI = null
+                 })), (0, EI.gbL)()), II[0].nodeType === Node.TEXT_NODE ? mI ? mI.p(II, pI) : ((mI = um(II)).c(), mI.m(JI, null)) : mI && (mI.d(1), mI = null), 1 & pI && (0, EI.VHj)(JI, "vc-actived", II[0]._isActived), 1 & pI && (0, EI.VHj)(JI, "vc-toggle", II[0]._isExpand), 1 & p … [truncated]
+               },
+ ... (133 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L539-L541` → after: `L10458-L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10458-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10458-L10547) · [Before (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L539-L541)

```diff
-             return null === (UD = this.liveHowl()) || void 0 === UD || UD.fade(DD, FD, sD, JD), kD
-           },
-           rate: DD => {
+             return {
+               c: function() {
+                 JI = (0, EI.fLW)("/")
+               },
+               m: function(II, iI) {
+                 (0, EI.$Tr)(II, JI, iI)
+               },
+               d: function(II) {
+                 II && (0, EI.ogt)(JI)
+               }
+             }
+           }
+ 
+           function mm(II) {
+             var JI, iI, pI, rI, mI = [gm, Em],
+               gI = [];
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L543-L582` → after: `L10549-L10657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10549-L10657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10549-L10657) · [Before (L543-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L543-L582)

```diff
-             return null === (FD = this.liveHowl()) || void 0 === FD || FD.rate(DD, JD), kD
-           },
-           stopsAtOnce: () => this._howl.playing(JD) && !this._howl._playLock,
-           isAlive: () => {
-             const DD = this._howl._soundById(JD);
-             return !this._loadFailed && !!DD && !DD._ended
-           },
-           getDurationMs: () => this._howl._soundById(JD) ? 1e3 * this._howl.duration(JD) / this._howl.rate(JD) : 0,
-           getVolume: () => FD * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => FD,
-           setRelativeVolume: DD => {
-             if (DD > 1) throw new Error("Volume should be <= 1");
-             FD = hD.e.get("soundOnFromAd") ? DD : 0;
-             const sD = this.liveHowl();
-             return sD && (0, xD.e)(sD, Math.min(1, FD * this._volumeMultiplier.getTotalMultipliedVal()), JD), kD
-           },
- ... (24 more removed lines; see GitHub link above)
+             return {
+               c: function() {
+                 JI = (0, EI.fLW)("...")
+               },
+               m: function(II, iI) {
+                 (0, EI.$Tr)(II, JI, iI)
+               },
+               p: EI.ZTd,
+               i: EI.ZTd,
+               o: EI.ZTd,
+               d: function(II) {
+                 II && (0, EI.ogt)(JI)
+               }
+             }
+           }
+ 
+ ... (93 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L584-L588` → after: `L10659-L10683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10659-L10683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10659-L10683) · [Before (L584-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L584-L588)

```diff
-             return null === (FD = this.liveHowl()) || void 0 === FD || FD.pos(DD[2], DD[1], DD[0], JD), kD
-           },
-           setMuffle: DD => {
-             const FD = this.liveHowl();
-             return FD && (0, nD.d)(FD, JD, DD), kD
+             (0, EI.FIv)(II, dr, (function(II) {
+               return iI(3, pI = II)
+             }));
+             var rI = JI.node,
+               mI = (0, gI.x)(),
+               wI = ["br", "hr", "img", "input", "link", "meta"];
+             return (0, gI.H3)((function() {
+               Ur.use()
+             })), (0, gI.ev)((function() {
+               Ur.unuse()
+             })), II.$$set = function(II) {
+               "node" in II && iI(0, rI = II.node)
+             }, II.$$.update = function() {
+               9 & II.$$.GV && rI && (iI(0, rI._isActived = rI === pI, rI), iI(0, rI._isNullEndTag = function(II) {
+                 return wI.indexOf(II.nodeName) > -1
+               }(rI), rI), iI(0, rI._isSingleLine = 0 === rI.childNodes.length || rI._isNullEndTag, rI))
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L590-L670` → after: `L10685-L10714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10685-L10714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10685-L10714) · [Before (L590-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L590-L670)

```diff
-         };
-         return kD
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, xD.i)(this._howl, (() => {
-           this._unloaded = !0
-         }))
-       }
-       setGlobalVolume(DD) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", DD), this._howl.volume(DD)
- ... (65 more removed lines; see GitHub link above)
+           var em = function(JI) {
+               function iI(II) {
+                 var iI;
+                 return iI = JI.call(this) || this, (0, EI.S1n)((0, rI.Z)(iI), II, km, xm, EI.N8, {
+                   node: 0
+                 }), iI
+               }
+               return (0, mI.Z)(iI, JI), (0, II.Z)(iI, [{
+                 key: "node",
+                 get: function() {
+                   return this.$$.ctx[0]
+                 },
+                 set: function(II) {
+                   this.$$set({
+                     node: II
+                   }), (0, EI.yl1)()
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L672-L674` → after: `L10716-L10717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10716-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10716-L10717) · [Before (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L672-L674)

```diff
-               isAlive: () => {
-                 var DD, JD;
-                 return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.isAlive()) && void 0 !== DD && DD
+               m: function(II, rI) {
+                 (0, EI.$Tr)(II, JI, rI), (0, EI.yef)(iI, JI, null), pI = !0
```

#### 14. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L676-L678` → after: `L10719-L10721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10719-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10719-L10721) · [Before (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L676-L678)

```diff
-               canStop: () => {
-                 var DD, JD;
-                 return null !== (DD = null === (JD = nD) || void 0 === JD ? void 0 : JD.stopsAtOnce()) && void 0 !== DD && DD
+               p: function(II, JI) {
+                 var pI = {};
+                 1 & JI[0] && (pI.node = II[0]), iI.$set(pI)
```

#### 15. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L680` → after: `L10723-L10744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10723-L10744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10723-L10744) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L680)

```diff
-               stop: () => {
+               i: function(II) {
+                 pI || ((0, EI.Ui)(iI.$$.fragment, II), pI = !0)
+               },
+               o: function(II) {
+                 (0, EI.etI)(iI.$$.fragment, II), pI = !1
+               },
+               d: function(II) {
+                 II && (0, EI.ogt)(JI), (0, EI.vpE)(iI)
+               }
+             }
+           }
+ 
+           function Lm(II, JI, iI) {
+             var pI;
+             return (0, EI.FIv)(II, Tr, (function(II) {
+               return iI(0, pI = II)
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L682` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10746) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L682)

```diff
-                 null === (DD = nD) || void 0 === DD || DD.stop()
+                 return iI = II.call(this) || this, (0, EI.S1n)((0, rI.Z)(iI), JI, Lm, Dm, EI.N8, {}), iI
```

#### 17. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L684-L704` → after: `L10748-L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10748-L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10748-L10907) · [Before (L684-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L684-L704)

```diff
-             })) return cD
-         }
-         return nD = GD.play(zD), nD.setRelativeVolume(JD), nD.setPannerAttr({
-           refDistance: uD
-         }), nD.setPosition([LD[0], LD[1] + sD.g.ke * sD.g.playerEyeToHeightRatio, LD[2]]), !zD && (0, fD.k)() && (0, fD.h)(hD, DD, LD[0] - SD[0], LD[2] - SD[2]), nD
-       }
-       preload(DD) {
-         const JD = (0, kD.v)(DD) ? [DD] : (0, kD.A)(DD);
-         if (0 === JD.length) throw new Error(`Invalid sound name ${DD} (no sound has it or starts with it)`);
-         for (const FD of JD) this.loadSound(this.stereoSounds, FD)
-       }
-       preloadAtIdle(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD.d;
-         const FD = DD.filter((DD => !this.idlePreloads.has(DD)));
-         for (const sD of FD) this.idlePreloads.add(sD);
-         const kD = this.idlePreloadGeneration;
- ... (5 more removed lines; see GitHub link above)
+               return (0, mI.Z)(JI, II), JI
+             }(EI.f_C),
+             Hm = Xm,
+             qm = function(II) {
+               function JI(JI, iI, pI) {
+                 var rI;
+                 return void 0 === pI && (pI = {}), (rI = II.call(this, JI, iI, Hm, pI) || this).isInited = !1, rI.observer = void 0, rI.nodeMap = void 0, rI
+               }(0, mI.Z)(JI, II);
+               var iI = JI.prototype;
+               return iI.onShow = function() {
+                 this.isInited || this._init()
+               }, iI.QV = function() {
+                 II.prototype.QV.call(this), this.isInited && (this.observer.disconnect(), this.isInited = !1, this.nodeMap = void 0, Tr.set(void 0))
+               }, iI.onAddTool = function(II) {
+                 var JI = this;
+                 II([{
+ ... (144 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L706` → after: `L10909-L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10909-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10909-L10910) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L706)

```diff
-               return this.preload(DD), Promise.resolve()
+               var gI = II[mI](EI),
+                 wI = gI.value
```

#### 19. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L708-L735` → after: `L10912-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R10912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L10912-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/267.js#L10912-L11892) · [Before (L708-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/267.js#L708-L735)

```diff
-               return Promise.reject(JD)
-             }
-           }
-         })
-       }
-       loadSound(DD, JD) {
-         const FD = DD[JD];
-         if (FD) return FD;
-         const sD = this.makeSound(DD, JD);
-         for (const xD of null !== (UD = (0, kD.y)(JD)) && void 0 !== UD ? UD : []) {
-           var UD;
-           DD[xD] || this.makeSound(DD, xD)
-         }
-         return sD
-       }
-       makeSound(DD, JD) {
- ... (12 more removed lines; see GitHub link above)
+               return void iI(II)
+             }
+             gI.done ? JI(wI) : Promise.resolve(wI).then(pI, rI)
+           }
+ 
+           function Zm(II) {
+             return function() {
+               var JI = this,
+                 iI = arguments;
+               return new Promise((function(pI, rI) {
+                 var mI = II.apply(JI, iI);
+ 
+                 function EI(II) {
+                   hm(mI, pI, rI, EI, gI, "next", II)
+                 }
+ 
+ ... (965 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   38043: (DD, JD, FD) => {
+   38342: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L8` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/268.js#L8-L13) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/268.js#L8)

```diff
-     var kD = FD(3278);
+     var pI = iI(1566),
+       rI = iI(1908),
+       mI = iI(5464),
+       EI = iI(5701),
+       gI = iI(5605),
+       wI = iI(1453);
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L11` → after: `L16-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L16-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/268.js#L16-L31) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/268.js#L11)

```diff
-       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+       let {
+         children: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, pI.D)();
+       return (0, wI.jsxs)(EI.c, {
+         className: "SocialMenuBox SocialMenuParty",
+         children: [(0, wI.jsx)(gI.e, {
+           label: (0, wI.jsxs)(wI.Fragment, {
+             children: [(0, wI.jsx)(rI.d, {
+               name: "user-group"
+             }), " ", iI("socialBar:party")]
+           })
+         }), (0, wI.jsx)(mI.b, {}), JI]
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L14-L280` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/268.js#L34) · [Before (L14-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/268.js#L14-L280)

```diff
-   38034: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       soundManager: () => ZD,
-       soundVolumes: () => ID
-     });
-     var kD = FD(12619),
-       sD = FD(870),
-       UD = FD(7616),
-       xD = FD(12612),
-       dD = FD(38040),
-       uD = FD(38095),
-       pD = FD(38043),
-       zD = FD(439),
-       jD = FD.n(zD),
-       tD = FD(3278),
-       eD = FD(38087),
- ... (251 more removed lines; see GitHub link above)
+   38334: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [268, 269];
+ export const ids = [269];
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L4-L6)

```diff
-   41731: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       GiftOpening: () => xJ
+   38350: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => XI,
+       d: () => eI
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L10) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L9)

```diff
-       sD = FD(1319),
+       rI = iI(1427),
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L11-L27` → after: `L12-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L12-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L12-L29) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L11-L27)

```diff
-       xD = FD(1447),
-       dD = FD(18),
-       uD = FD(1902),
-       pD = FD(4706),
-       zD = FD(6738),
-       jD = FD(1862),
-       tD = FD(1788),
-       eD = FD(2449),
-       yD = FD(4682),
-       hD = FD(4108),
-       rD = FD(1385),
-       GD = FD(5868),
-       BD = FD(1349);
-     const LD = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       EI = iI(38357),
+       gI = iI(4566),
+       wI = iI(38354),
+       MI = iI(1908),
+       uI = iI(3302),
+       xI = iI(1453);
+     const kI = new Map;
+ 
+     function eI(II) {
+       return (0, wI.d)(II).then((JI => {
+         if (null !== JI) {
+           kI.set(II, JI);
+           for (const II of Object.values(JI))(0, uI.l)(II)
+         }
+       }))
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L31-L36` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L33-L34) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L31-L36)

```diff
-         wrap: JD,
-         className: FD,
-         rootRef: kD,
-         bodyRef: sD,
-         lidRef: xD,
-         seamRef: dD
+         src: JI,
+         silhouette: iI
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L38-L86` → after: `L36-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L36-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L36-L71) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L38-L86)

```diff
-       const uD = LD[JD];
-       return (0, BD.jsxs)("div", {
-         className: UD()("GiftBox", `GiftBoxWrap_${JD}`, FD),
-         ref: kD,
-         children: [(0, BD.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, BD.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: sD,
-           children: [(0, BD.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, BD.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [uD && (0, BD.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: uD
- ... (33 more removed lines; see GitHub link above)
+       const [rI] = (0, pI.useState)((() => DI++)), [mI, EI] = (0, pI.useState)(!1);
+       if (mI) return null;
+       const gI = `AchievementArtOutline${rI}${iI?"Silhouette":""}`;
+       return (0, xI.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, xI.jsxs)("filter", {
+           id: gI,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, xI.jsx)("feComponentTransfer", {
+             in: iI ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+             children: (0, xI.jsx)("feFuncA", {
+               type: "table",
+               tableValues: "0 1 1 1"
+             })
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L88-L90` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L73-L76) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L88-L90)

```diff
-           }), (0, BD.jsx)("div", {
-             className: "GiftBoxSeam",
-             ref: dD
+           }) : (0, xI.jsx)("feComposite", {
+             in: "art",
+             in2: "outline",
+             operator: "over"
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L95-L97` → after: `L159-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L159-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L159-L185) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L95-L97)

```diff
-     var fD = FD(6548),
-       nD = FD(4874),
-       qD = FD(3940);
+   },
+   42071: (II, JI, iI) => {
+     iI.d(JI, {
+       A: () => gI,
+       E: () => ZI,
+       F: () => FI,
+       G: () => hI,
+       I: () => uI,
+       J: () => LI,
+       L: () => HI,
+       M: () => eI,
+       Q: () => XI,
+       R: () => AI,
+       S: () => kI,
+       b: () => nI,
+       f: () => CI,
+ ... (11 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L100-L109` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L188) · [Before (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L100-L109)

```diff
-       const [FD] = JD.cosmeticPacks;
-       return void 0 !== FD ? (0, qD.j)(FD) : JD.superDays > 0 ? DD("paymentHistory:superRankDays", {
-         count: JD.superDays
-       }) : JD.hyperDays > 0 ? DD("paymentHistory:hyperRankDays", {
-         count: JD.hyperDays
-       }) : void 0 !== JD.seasonPassLevel ? DD("paymentHistory:seasonPassLevel", {
-         level: JD.seasonPassLevel
-       }) : DD("paymentHistory:premiumCurrency", {
-         count: JD.premiumCurrency
-       })
+       return II(`achievements:set_${JI}`)
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L112-L119` → after: `L200-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L200-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L200-L208) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L112-L119)

```diff
-     function cD(DD) {
-       var JD, FD;
-       const {
-         t: kD
-       } = (0, xD.I)(), sD = (0, nD.h)(null !== (JD = DD.message) && void 0 !== JD ? JD : "");
-       return null === sD ? null : kD(sD.key, {
-         name: DD.recipientName,
-         tier: null !== (FD = DD.tierLabel) && void 0 !== FD ? FD : ""
+     function MI(II, JI, iI) {
+       let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const mI = II(wI[JI], {
+         game: gI(II, iI),
+         minutes: pI.m
+       });
+       return null === rI ? mI : II("achievements:countsInWithMaxPerMinute", {
+         where: mI,
+         max: rI
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L123-L144` → after: `L212-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L212-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L212-L225) · [Before (L123-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L123-L144)

```diff
-     function CD(DD) {
-       let {
-         gift: JD,
-         shown: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, xD.I)(), sD = cD(JD);
-       return (0, BD.jsxs)("div", {
-         className: UD()("GiftOpeningCard", {
-           GiftOpeningCardShown: FD
-         }),
-         children: [(0, BD.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: ID(kD, JD.items)
-         }), null !== sD && (0, BD.jsx)("div", {
- ... (6 more removed lines; see GitHub link above)
+     function uI(II, JI, iI, mI) {
+       const EI = mI.filter((II => {
+         var JI;
+         return (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === iI
+       })).length;
+       if (iI === pI.mb) return 1 === EI ? II("achievements:toastBackfillAccountOne") : II("achievements:toastBackfillAccountMany", {
+         count: EI.toLocaleString(JI)
+       });
+       const wI = gI(II, iI);
+       return 1 === EI ? II("achievements:toastBackfillOne", {
+         game: wI
+       }) : II("achievements:toastBackfillMany", {
+         count: EI.toLocaleString(JI),
+         game: wI
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L148-L155` → after: `L229-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L229-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L229-L234) · [Before (L148-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L148-L155)

```diff
-     function ZD(DD) {
-       let {
-         gift: JD
-       } = DD;
-       const FD = cD(JD);
-       return null === FD ? null : (0, BD.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${FD}"`
+     function xI(II, JI, iI) {
+       const pI = iI.amount.toLocaleString(JI);
+       return 1 === iI.amount ? II(`achievements:reward_${iI.currency}_one`, {
+         count: pI
+       }) : II(`achievements:reward_${iI.currency}_many`, {
+         count: pI
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L159-L199` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L238-L240) · [Before (L159-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L159-L199)

```diff
-     function VD(DD) {
-       let {
-         gift: JD,
-         preview: FD,
-         analyticsValue: kD,
-         onReplay: sD,
-         onClose: UD
-       } = DD;
-       const {
-         t: pD
-       } = (0, xD.I)(), {
-         gameState: zD
-       } = (0, dD.p)(["gameState"]), eD = !FD && JD.items.cosmeticPacks.length > 0 && !(0, dD.i)(zD);
-       return (0, BD.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [FD && (0, BD.jsxs)(jD.h, {
- ... (25 more removed lines; see GitHub link above)
+     function kI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+       return (0, mI.i)((0, EI.r)(II))
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L219-L220` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L243-L244) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L219-L220)

```diff
-     function KD(DD, JD) {
-       return "sting" === DD ? TD[JD] : iD[DD]
+     function eI(II, JI, iI) {
+       return kI(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? PI(II, JI, iI) : null
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L223-L229` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L247-L250) · [Before (L223-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L223-L229)

```diff
-     function ED(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         bD.soundManager.play(KD(DD, JD), mD[DD]).rate(Math.pow(2, 2 * FD / 12))
-       } catch (kD) {
-         console.warn("[gift-opening] a sound failed to play", kD)
-       }
+     function PI(II, JI, iI) {
+       return iI > 0 ? II("achievements:seasonPassXp", {
+         xp: iI.toLocaleString(JI)
+       }) : null
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L231-L551` → after: `L252-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L252-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L252-L256) · [Before (L231-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L231-L551)

```diff
-     const YD = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class MD {
-       constructor(DD, JD) {
-         this.parts = DD, this.options = JD, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(DD) {
-         this.phase = DD, this.options.onPhase(DD)
-       }
-       at(DD, JD) {
-         this.timers.push(setTimeout(JD, DD))
-       }
-       animate(DD, JD, FD) {
-         this.animations.push(DD.animate(JD, {
-           fill: "forwards",
-           ...FD
-         }))
- ... (305 more removed lines; see GitHub link above)
+ 
+     function DI(II, JI, iI, pI) {
+       const rI = null === iI ? [] : [iI];
+       for (const mI of pI) rI.push(xI(II, JI, mI));
+       return rI
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L600-L605` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L259-L260) · [Before (L600-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L600-L605)

```diff
-     function HD(DD) {
-       const JD = RD[DD];
-       return {
-         ...JD,
-         burstAt: JD.chargeMs + JD.hitStopMs
-       }
+     function LI(II, JI, iI, pI) {
+       return DI(II, JI, eI(II, JI, iI), pI)
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L613-L620` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L263-L264) · [Before (L613-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L613-L620)

```diff
-     function gD(DD, JD, FD) {
-       const kD = document.createElement("canvas"),
-         sD = Math.ceil(DD * JD);
-       kD.width = sD, kD.height = sD;
-       const UD = kD.getContext("2d");
-       return UD && FD(UD, sD), {
-         image: kD
-       }
+     function XI(II, JI, iI, pI) {
+       return DI(II, JI, PI(II, JI, iI), pI)
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L623-L626` → after: `L267-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L267-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L267-L277) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L623-L626)

```diff
-     function vD(DD, JD) {
-       return gD(16, JD, ((JD, FD) => {
-         JD.fillStyle = DD, JD.fillRect(.3 * FD, 0, .4 * FD, FD)
-       }))
+     function HI(II, JI, iI, pI, rI) {
+       const mI = LI(II, JI, iI, pI);
+       if (0 === mI.length) return null;
+       const EI = 1 === mI.length ? mI[0] : II("achievements:claimAnd", {
+         first: mI.slice(0, -1).join(", "),
+         last: mI.at(-1)
+       });
+       return null === rI ? EI : II("achievements:toastClaimIn", {
+         what: EI,
+         game: gI(II, rI)
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L629-L632` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L280-L281) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L629-L632)

```diff
-     function PD(DD, JD, FD) {
-       return gD(14, FD, ((FD, kD) => {
-         FD.fillStyle = JD, FD.fillRect(0, 0, kD, kD), FD.fillStyle = DD, FD.fillRect(0, 0, kD, .35 * kD)
-       }))
+     function qI(II, JI) {
+       return II(`achievements:difficulty_${JI}`)
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L636-L645` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L285) · [Before (L636-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L636-L645)

```diff
-       return gD(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, JD, ((JD, FD) => {
-         const kD = FD / 2;
-         JD.fillStyle = DD, JD.beginPath();
-         for (let DD = 0; DD < 10; DD++) {
-           const FD = DD % 2 === 0 ? kD : .45 * kD,
-             sD = -Math.PI / 2 + DD * Math.PI / 5;
-           JD.lineTo(kD + Math.cos(sD) * FD, kD + Math.sin(sD) * FD)
-         }
-         JD.closePath(), JD.fill()
-       }))
+       return JI.hidden ? II("achievements:secretTitle") : JI.definition.title
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L649-L652` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L289-L291) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L649-L652)

```diff
-       return gD(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, JD, ((JD, FD) => {
-         const kD = JD.createRadialGradient(FD / 2, FD / 2, 0, FD / 2, FD / 2, FD / 2);
-         kD.addColorStop(0, "rgba(255,255,255,1)"), kD.addColorStop(.25, DD), kD.addColorStop(1, "rgba(0,0,0,0)"), JD.fillStyle = kD, JD.fillRect(0, 0, FD, FD)
-       }))
+       return II("achievements:tier", {
+         tier: `${JI.index}/${JI.count}`
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L699-L701` → after: `L294-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L294-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L294-L297) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L699-L701)

```diff
-     function wD(DD) {
-       let [JD, FD] = DD;
-       return JD + Math.random() * (FD - JD)
+     function KI(II, JI) {
+       return JI.hidden ? JI.definition.hint ? II("achievements:secretHint", {
+         hint: JI.definition.hint
+       }) : "" : JI.definition.description
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L704-L705` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L300-L301) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L704-L705)

```diff
-     function WD(DD) {
-       return DD[Math.floor(Math.random() * DD.length)]
+     function yI(II, JI) {
+       return null !== JI.unlockedAt || JI.hidden || null === JI.progressLimit ? null : II(`achievements:progressLimit_${JI.progressLimit}`)
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L707-L837` → after: `L303-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L303-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L303-L313) · [Before (L707-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L707-L837)

```diff
-     class AD {
-       constructor(DD, JD) {
-         var FD, kD, sD;
-         this.canvas = DD, this.options = JD, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const JD = Math.min(DD - this.lastAt, 50);
-           this.lastAt = DD, this.spawnLingering(JD), this.step(JD), this.draw();
-           const FD = DD < this.embersUntil || DD < this.rainUntil;
-           this.frame = this.particles.length > 0 || FD ? requestAnimationFrame(this.Yj) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = DD.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JD.phone ? 1.5 : 2), this.sprites = (FD = JD.wrap, kD = oD[JD.tier], sD = this.scale, {
-           burst: QD[FD](sD),
-           spark: OD(kD, sD),
-           rain: [lD("#ffc83d", sD, 16), vD("#ffc83d", sD), vD("#fff1b8", sD)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (115 more removed lines; see GitHub link above)
+ 
+     function cI(II, JI, iI) {
+       const pI = II(`achievements:rarity_${iI.tier}`);
+       if (iI.percent > 0 && iI.percent < .1) return II("achievements:rarityUnderTenth", {
+         tier: pI
+       });
+       const rI = iI.percent < 1 ? 1 : 0;
+       return II("achievements:rarityLine", {
+         tier: pI,
+         percent: (Math.floor(iI.percent * 10 ** rI) / 10 ** rI).toLocaleString(JI, {
+           maximumFractionDigits: rI
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L839-L885` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L315) · [Before (L839-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L839-L885)

```diff
-       }
-       clear() {
-         var DD;
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (DD = this.context) || void 0 === DD || DD.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Yj), this.canvas.style.visibility = "visible")
-       }
-       step(DD) {
-         const JD = DD / 1e3;
-         let FD = 0;
-         for (const kD of this.particles)
-           if (kD.ageMs += DD, !(kD.ageMs >= kD.lifeMs)) {
- ... (31 more removed lines; see GitHub link above)
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L894-L1146` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L318-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L318-L322) · [Before (L894-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L894-L1146)

```diff
-     function xJ(DD) {
-       let {
-         request: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, xD.I)(), {
-         userContext: sD
-       } = (0, rD.b)(), {
-         gift: LD,
-         preview: nD
-       } = JD, {
-         isTouchScreen: qD
-       } = (0, dD.p)(["isTouchScreen"]), ID = function(DD) {
-         var JD;
-         const FD = ND.i.find((JD => JD.id === DD));
- ... (237 more removed lines; see GitHub link above)
+     function nI(II, JI) {
+       return new Date(1e3 * JI).toLocaleDateString(II, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1156-L1157` → after: `L326-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L326-L331) · [Before (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L1156-L1157)

```diff
-     function sD(DD) {
-       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+     function CI(II, JI) {
+       return new Date(JI).toLocaleDateString(II, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1159-L1325` → after: `L333-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L333-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L333-L337) · [Before (L1159-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L1159-L1325)

```diff
-   },
-   38034: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       soundManager: () => ZD,
-       soundVolumes: () => ID
-     });
-     var kD = FD(12619),
-       sD = FD(870),
-       UD = FD(7616),
-       xD = FD(12612),
-       dD = FD(38040),
-       uD = FD(38095),
-       pD = FD(38043),
-       zD = FD(439),
-       jD = FD.n(zD),
-       tD = FD(3278),
- ... (151 more removed lines; see GitHub link above)
+ 
+     function FI(II, JI, iI) {
+       return II(`achievements:timeLeft_${iI.unit}`, {
+         count: iI.count.toLocaleString(JI)
+       })
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1327-L1424` → after: `L339-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/269.js#L339-L343) · [Before (L1327-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/269.js#L1327-L1424)

```diff
-     const ZD = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
-           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const FD of JD) FD.setGlobalVolume(DD)
-         }))
-       }
-       play(DD, JD) {
-         var FD;
-         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
-           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
-           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
-           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var yD;
-         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
-         const hD = (0, kD.o)(DD),
- ... (82 more removed lines; see GitHub link above)
+ 
+     function NI(II, JI, iI) {
+       return II("achievements:endsIn", {
+         time: FI(II, JI, iI)
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [268, 270];
+ export const ids = [270];
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L4-L7)

```diff
-   41756: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       openTeamRace: () => LJ,
-       showTeamRaceResult: () => SJ
+   38350: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => XI,
+       d: () => eI
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L9-L10)

```diff
-     FD(4503), FD(38993), FD(39001);
-     var kD = FD(1319),
+     var pI = iI(66),
+       rI = iI(1427),
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L12-L80` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L12-L24) · [Before (L12-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L12-L80)

```diff
-       UD = FD(66),
-       xD = FD(1447),
-       dD = FD(1748),
-       uD = FD(38034),
-       pD = FD(4054),
-       zD = FD(1788),
-       jD = FD(2342),
-       tD = FD(1862),
-       eD = (FD(5007), FD(2227)),
-       yD = FD(3881),
-       hD = FD(4664),
-       rD = FD(2983),
-       GD = FD(1984),
-       BD = FD(4801),
-       LD = FD(4915),
-       SD = FD(2449),
- ... (53 more removed lines; see GitHub link above)
+       EI = iI(38357),
+       gI = iI(4566),
+       wI = iI(38354),
+       MI = iI(1908),
+       uI = iI(3302),
+       xI = iI(1453);
+     const kI = new Map;
+ 
+     function eI(II) {
+       return (0, wI.d)(II).then((JI => {
+         if (null !== JI) {
+           kI.set(II, JI);
+           for (const II of Object.values(JI))(0, uI.l)(II)
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L82-L140` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L26) · [Before (L82-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L82-L140)

```diff
-       }), [pD]), (0, ZD.jsxs)("div", {
-         className: "TeamRaceVersus",
-         children: [(0, ZD.jsx)("div", {
-           className: "TeamRaceVersusTeams",
-           children: JD.teams.map(((DD, kD) => {
-             let {
-               team: xD
-             } = DD;
-             return (0, ZD.jsxs)(UD.Fragment, {
-               children: [1 === kD && (0, ZD.jsx)("div", {
-                 className: "TeamRaceVs",
-                 children: FD("teamRace:vs")
-               }), (0, ZD.jsxs)("div", {
-                 className: sD()("TeamRaceCrest", bD(xD), {
-                   TeamRaceCrestOwn: xD === JD.own.team
-                 }),
- ... (43 more removed lines; see GitHub link above)
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L237-L740` → after: `L34-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L34-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L34-L67) · [Before (L237-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L237-L740)

```diff
-         alt: "",
-         draggable: !1
-       });
-       return void 0 === dD ? (0, ZD.jsx)("div", {
-         className: eD,
-         children: yD
-       }) : (0, ZD.jsxs)("button", {
-         type: "button",
-         className: sD()(eD, "TeamRaceArtButton"),
-         "aria-label": uD("teamRace:seePrize"),
-         onClick: dD,
-         children: [yD, (0, ZD.jsx)(zD.e, {
-           className: "TeamRaceArtZoom",
-           name: "magnifying-glass-plus"
-         })]
-       })
- ... (488 more removed lines; see GitHub link above)
+         silhouette: iI
+       } = II;
+       const [rI] = (0, pI.useState)((() => DI++)), [mI, EI] = (0, pI.useState)(!1);
+       if (mI) return null;
+       const gI = `AchievementArtOutline${rI}${iI?"Silhouette":""}`;
+       return (0, xI.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, xI.jsxs)("filter", {
+           id: gI,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, xI.jsx)("feComponentTransfer", {
+             in: iI ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+             children: (0, xI.jsx)("feFuncA", {
+               type: "table",
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L747-L838` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L89) · [Before (L747-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L747-L838)

```diff
- 
-     function eJ(DD) {
-       let {
-         race: JD,
-         teamState: FD,
-         share: kD,
-         lists: dD,
-         shown: uD,
-         openPrize: pD,
-         openKey: zD,
-         setOpenKey: jD,
-         scrollMemory: tD
-       } = DD;
-       const {
-         t: eD
-       } = (0, xD.I)(), {
- ... (76 more removed lines; see GitHub link above)
+     const XI = (0, pI.memo)((function(II) {
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L840-L841` → after: `L91-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L91-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L91-L96) · [Before (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L840-L841)

```diff
-         race: JD,
-         lists: FD
+         scope: JI,
+         id: iI,
+         locked: rI,
+         hidden: uI = !1,
+         lockBadge: eI = !0,
+         className: PI
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L843-L884` → after: `L98-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L98-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L98-L110) · [Before (L843-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L843-L884)

```diff
-       const {
-         t: kD
-       } = (0, xD.I)(), [dD, uD] = (0, UD.useState)(JD.own.team), [pD, zD] = uJ(JD, JD.own.team), [jD, tD] = (0, UD.useState)({
-         sun: null,
-         moon: null
-       }), eD = (DD, JD) => {
-         tD((FD => ({
-           ...FD,
-           [DD]: JD
-         })))
-       }, yD = (0, UD.useRef)({
-         sun: null,
-         moon: null
-       }), hD = iD(JD);
-       return null !== pD ? pD : (0, ZD.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace TeamRaceLeaderboard",
- ... (26 more removed lines; see GitHub link above)
+       const DI = function(II) {
+           var JI;
+           const [iI, rI] = (0, pI.useState)(null);
+           return (0, pI.useEffect)((() => {
+             if (null === II || kI.has(II) || !(0, wI.b)(II)) return;
+             let JI = !0;
+             return (0, wI.d)(II).then((iI => {
+               null !== iI && (kI.set(II, iI), JI && rI({
+                 scope: II,
+                 art: iI
+               }))
+             })), () => {
+               JI = !1
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L886-L922` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L112-L121) · [Before (L886-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L886-L922)

```diff
-           }))
-         }), (0, ZD.jsx)("div", {
-           className: "SeasonGifting TeamRaceLists",
-           children: JD.teams.map(((DD, kD) => (0, ZD.jsx)("div", {
-             className: sD()("TeamRaceListSlot", {
-               TeamRaceListShown: DD.team === dD
-             }),
-             children: (0, ZD.jsx)(eJ, {
-               race: JD,
-               teamState: DD,
-               share: hD[kD],
-               lists: FD,
-               shown: DD.team === dD,
-               openPrize: zD,
-               openKey: jD[DD.team],
-               setOpenKey: eD,
- ... (21 more removed lines; see GitHub link above)
+           }), [II]), null === II ? null : (null === iI || void 0 === iI ? void 0 : iI.scope) === II ? iI.art : null !== (JI = kI.get(II)) && void 0 !== JI ? JI : null
+         }(uI ? null : JI),
+         XI = DI && Object.hasOwn(DI, iI) ? DI[iI] : null,
+         HI = uI ? null : function(II, JI) {
+           var iI, pI;
+           return null !== (iI = null === (pI = EI.d.getDefinition((0, gI.e)(II, JI))) || void 0 === pI ? void 0 : pI.category) && void 0 !== iI ? iI : null
+         }(JI, iI);
+       return (0, xI.jsxs)("span", {
+         className: mI()("AchievementIcon", HI && `AchievementTile-${HI}`, PI, {
+           AchievementIconLocked: rI
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L924-L1010` → after: `L123-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L123-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L123-L136) · [Before (L924-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L924-L1010)

```diff
-         unlockPointerKey: "teamRace"
-       })
-     }
- 
-     function LJ(DD, JD) {
-       null !== DD.result ? ((0, hJ.i)("result", DD.raceId, JD), SJ(DD, DD.result, !0)) : (0, hJ.e)("intro", DD.raceId, JD) ? fJ(DD) : ((0, hJ.i)("intro", DD.raceId, JD), BJ((JD => (0, ZD.jsx)(qJ, {
-         race: DD,
-         close: JD
-       }))))
-     }
- 
-     function SJ(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       BJ((kD => (0, ZD.jsx)(VJ, {
-         race: DD,
-         result: JD,
- ... (71 more removed lines; see GitHub link above)
+         "aria-hidden": "true",
+         children: [(0, xI.jsxs)("span", {
+           className: "AchievementIconFace",
+           children: [uI && (0, xI.jsx)("span", {
+             className: "AchievementIconSecretMark",
+             children: "?"
+           }), null !== XI && (0, xI.jsx)(LI, {
+             src: XI,
+             silhouette: rI
+           }, XI)]
+         }), rI && eI && (0, xI.jsx)("span", {
+           className: "AchievementIconLockBadge",
+           children: (0, xI.jsx)(MI.d, {
+             name: "lock"
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1024` → after: `L140-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L140-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L140-L150) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L1024)

```diff
-     }
+     }))
+   },
+   38354: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => mI,
+       d: () => EI
+     });
+     var pI = iI(4572);
+     const rI = new Map([
+       [pI.mb, () => iI.e(354).then((() => iI(44617))).then((II => II.default))]
+     ]);
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1027-L1052` → after: `L153-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L153-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L153-L157) · [Before (L1027-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L1027-L1052)

```diff
-       let {
-         race: JD,
-         close: FD,
-         from: kD
-       } = DD;
-       const {
-         t: sD
-       } = (0, xD.I)();
-       return (0, ZD.jsxs)(tD.X, {
-         className: "TeamRaceLeaderboardLink",
-         analyticsClick: {
-           id: "team_race.leaderboard",
-           value: kD
-         },
-         onClick: () => {
-           FD(),
- ... (10 more removed lines; see GitHub link above)
+       return rI.has(II)
+     }
+     async function EI(II) {
+       const JI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI).get(II);
+       return JI ? JI().catch((JI => (console.error(`Failed to load achievement art for ${II}`, JI), null))) : null
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1056-L1094` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L174-L175) · [Before (L1056-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L1056-L1094)

```diff
-       let {
-         race: JD,
-         close: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, xD.I)(), {
-         team: UD,
-         superGems: dD,
-         place: uD
-       } = JD.own, pD = VD(kD, UD);
-       return (0, ZD.jsxs)("div", {
-         className: sD()("TeamRaceYou SmallTextBold", bD(UD)),
-         children: [(0, ZD.jsxs)("span", {
-           className: "TeamRaceYouScore",
-           children: [(0, ZD.jsx)(CD.b, {
- ... (23 more removed lines; see GitHub link above)
+       var JI, iI;
+       return null !== (JI = null === (iI = pI.d.getDefinition(II)) || void 0 === iI ? void 0 : iI.title) && void 0 !== JI ? JI : null
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1098-L1148` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L179-L180) · [Before (L1098-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L1098-L1148)

```diff
-       let {
-         opened: JD,
-         close: FD
-       } = DD;
-       const {
-         t: kD
-       } = (0, xD.I)(), sD = function(DD) {
-         const JD = (0, rJ.e)(!0);
-         return "loaded" === JD.status && JD.race.raceId === DD.raceId ? JD.race : DD
-       }(JD), [UD, dD] = uJ(sD, sD.own.team);
-       return null !== UD ? UD : (0, ZD.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace",
-         children: [(0, ZD.jsxs)("div", {
-           className: "TeamRaceHead",
-           children: [(0, ZD.jsx)("div", {
-             className: "PremiumCurrencyPurchaseTitle SmallTextBold",
- ... (35 more removed lines; see GitHub link above)
+       var JI, iI;
+       return null !== (JI = null === (iI = pI.d.getDefinition(II)) || void 0 === iI ? void 0 : iI.description) && void 0 !== JI ? JI : null
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1152-L1176` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L184-L185) · [Before (L1152-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L1152-L1176)

```diff
-       let {
-         race: JD,
-         result: FD,
-         className: kD
-       } = DD;
-       const {
-         t: UD
-       } = (0, xD.I)(), {
-         team: dD,
-         superGems: uD,
-         place: pD
-       } = JD.own, zD = FD.winningTeam === dD && "top" !== FD.ownPrize && "skin" !== FD.ownPrize && null !== pD && pD <= JD.prizePlaces, jD = null !== pD && !zD;
-       return (0, ZD.jsxs)("span", {
-         className: sD()("TeamRaceFinalScore", kD, bD(dD)),
-         children: [(0, ZD.jsx)(WD, {
-           labelKey: "teamRace:yourScore",
- ... (9 more removed lines; see GitHub link above)
+       const JI = (0, rI.j)(II);
+       return null !== JI && void 0 !== pI.d.getDefinition(II) && (0, EI.b)(JI.scope)
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1181-L1184` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L190) · [Before (L1181-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L1181-L1184)

```diff
-         race: JD,
-         result: FD,
-         close: kD,
-         sting: UD
+         achievementKey: JI
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1186-L1562` → after: `L192-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L192-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/270.js#L192-L197) · [Before (L1186-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/270.js#L1186-L1562)

```diff
-       const {
-         t: dD
-       } = (0, xD.I)(), {
-         winningTeam: uD,
-         ownPrize: jD,
-         restPrizeTo: eD
-       } = FD, {
-         team: yD,
-         superGems: hD
-       } = JD.own, rD = uD === yD, GD = JD.prizes[yD], BD = VD(dD, yD), LD = QD(null !== jD && void 0 !== jD ? jD : "skin"), SD = XD(dD, GD, LD), fD = null === jD ? null : "rest" === jD ? GD.restPack : GD.topPack, nD = "rest" === jD && !0 === FD.ownHyperPiece, [qD, ID] = uJ(JD, yD … [truncated]
-       return GJ(UD && null !== jD), null !== qD ? qD : (0, ZD.jsxs)("div", {
-         className: sD()("PremiumCurrencyPurchase TeamRace", {
-           TeamRaceLost: !rD,
-           TeamRaceWithHyperPiece: nD
-         }),
-         children: [(0, ZD.jsxs)("div", {
- ... (361 more removed lines; see GitHub link above)
+       const iI = (0, rI.j)(JI);
+       return iI && pI.d.getDefinition(JI) ? (0, gI.jsx)(mI.b, {
+         scope: iI.scope,
+         id: iI.name,
+         locked: !1
+       }) : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   38097: (DD, JD, FD) => {
+   38364: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/271.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/271.js#L6)

```diff
-       encode: () => ED
+       d: () => uI,
+       h: () => kI,
+       j: () => xI
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L51` → after: `L10-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L10-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/271.js#L10-L682) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/271.js#L8-L51)

```diff
-     var kD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(kD || {});
-     const sD = [1, 0],
-       UD = [2, 3],
-       xD = [3, 2],
-       dD = {
-         L: [0, 1],
-         M: sD,
-         Q: UD,
-         H: xD
-       },
-       uD = /^\d*$/,
-       pD = /^[A-Z0-9 $%*+./:-]*$/,
-       zD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       jD = 1,
-       tD = 40,
-       eD = [
- ... (28 more removed lines; see GitHub link above)
+     var pI = iI(4572);
+ 
+     function rI(II) {
+       return Number.isInteger(II) && II > 0 && II <= pI.p
+     }
+ 
+     function mI(II, JI, iI, mI) {
+       const wI = (0, pI.yb)(JI);
+       return void 0 === JI.reward || mI && rI(JI.reward) || wI.push(`reward must be an integer 1-${pI.p}, in a set with a reward`), (0, pI.rb)(II) || wI.push(`id must match ${pI.i} and not be a prototype key`), JI.progress && (Object.hasOwn(iI, JI.progress.counter) || wI.push(`pr … [truncated]
+     }
+     const EI = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function gI(II) {
+       return void 0 === II || /(Z|[+-]\d\d:\d\d)$/.test(II) && !Number.isNaN(Date.parse(II))
+     }
+ 
+ ... (657 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L54-L241` → after: `L685-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L685-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/271.js#L685-L720) · [Before (L54-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/271.js#L54-L241)

```diff
-         this.mask = kD, this.applyMask(kD), this.drawFormatBits(kD)
-       }
-       size;
-       mask;
-       modules = [];
-       types = [];
-       getModule(DD, JD) {
-         return DD >= 0 && DD < this.size && JD >= 0 && JD < this.size && this.modules[JD][DD]
-       }
-       drawFunctionPatterns() {
-         for (let FD = 0; FD < this.size; FD++) this.setFunctionModule(6, FD, FD % 2 === 0, kD.Timing), this.setFunctionModule(FD, 6, FD % 2 === 0, kD.Timing);
-         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
-         const DD = this.getAlignmentPatternPositions(),
-           JD = DD.length;
-         for (let FD = 0; FD < JD; FD++)
-           for (let kD = 0; kD < JD; kD++) 0 === FD && 0 === kD || 0 === FD && kD === JD - 1 || FD === JD - 1 && 0 === kD || this.drawAlignmentPattern(DD[FD], DD[kD]);
- ... (172 more removed lines; see GitHub link above)
+       }),
+       uI = [{
+         set: MI
+       }],
+       xI = uI.map((II => {
+         let {
+           set: JI
+         } = II;
+         return JI.scope
+       }));
+ 
+     function kI(II, JI) {
+       var iI;
+       let pI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       const rI = null === (iI = uI.find((JI => JI.set.scope === II))) || void 0 === iI ? void 0 : iI.set;
+       return void 0 !== rI && Object.hasOwn("achievement" === pI ? rI.achievements : rI.counters, JI)
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L245-L266` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/271.js#L724) · [Before (L245-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/271.js#L245-L266)

```diff
-       if (JD < 0 || JD > 31 || DD >>> JD !== 0) throw new RangeError("Value out of range");
-       for (let kD = JD - 1; kD >= 0; kD--) FD.push(DD >>> kD & 1)
-     }
- 
-     function GD(DD, JD) {
-       return 0 !== (DD >>> JD & 1)
-     }
-     class BD {
-       constructor(DD, JD, FD) {
-         if (this.mode = DD, this.numChars = JD, this.bitData = FD, JD < 0) throw new RangeError("Invalid argument");
-         this.bitData = FD.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
-     }
- ... (6 more removed lines; see GitHub link above)
+       return null !== JI || EI(II, iI) > 0
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L270-L310` → after: `L728-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L728-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/271.js#L728-L734) · [Before (L270-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/271.js#L270-L310)

```diff
-       const JD = [];
-       for (const FD of DD) rD(FD, 8, JD);
-       return new BD(fD, DD.length, JD)
-     }
- 
-     function ID(DD) {
-       if (!CD(DD)) throw new RangeError("String contains non-numeric characters");
-       const JD = [];
-       for (let FD = 0; FD < DD.length;) {
-         const kD = Math.min(DD.length - FD, 3);
-         rD(Number.parseInt(DD.substring(FD, FD + kD), 10), 3 * kD + 1, JD), FD += kD
-       }
-       return new BD(LD, DD.length, JD)
-     }
- 
-     function cD(DD) {
- ... (25 more removed lines; see GitHub link above)
+       let JI = null;
+       for (const {
+           startsAtMs: iI,
+           endsAtMs: rI
+         }
+         of pI.m)
+         for (const pI of [iI, rI]) pI > II && (null === JI || pI < JI) && (JI = pI);
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L313-L317` → after: `L737-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L737-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/271.js#L737-L804) · [Before (L313-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/271.js#L313-L317)

```diff
- 
-     function bD(DD) {
-       DD = encodeURI(DD);
-       const JD = [];
-       for (let FD = 0; FD < DD.length; FD++) "%" !== DD.charAt(FD) ? JD.push(DD.charCodeAt(FD)) : (JD.push(Number.parseInt(DD.substring(FD + 1, FD + 3), 16)), FD += 2);
+   },
+   38357: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => gI,
+       d: () => wI
+     });
+     var pI = iI(4566),
+       rI = iI(4572),
+       mI = iI(38364),
+       EI = iI(38372);
+     class gI {
+       constructor(II) {
+         this.sets = II, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const JI = II.filter((II => II.games === rI.y));
+         if (1 !== JI.length) throw new Error(`Expected one global achievement set, got ${JI.length}`);
+         this.globalSet = JI[0];
+ ... (52 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L319-L423` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/271.js#L806) · [Before (L319-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/271.js#L319-L423)

```diff
-     }
- 
-     function TD(DD) {
-       if (DD < jD || DD > tD) throw new RangeError("Version number out of range");
-       let JD = (16 * DD + 128) * DD + 64;
-       if (DD >= 2) {
-         const FD = Math.floor(DD / 7) + 2;
-         JD -= (25 * FD - 10) * FD - 55, DD >= 7 && (JD -= 36)
-       }
-       return JD
-     }
- 
-     function iD(DD, JD) {
-       return Math.floor(TD(DD) / 8) - eD[JD[0]][DD] * yD[JD[0]][DD]
-     }
- 
- ... (89 more removed lines; see GitHub link above)
+     })).sort(((II, JI) => Number(JI.games === rI.y) - Number(II.games === rI.y) || (II.scope < JI.scope ? -1 : II.scope > JI.scope ? 1 : 0))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/272.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/272.js#L2)

```diff
- export const ids = [271, 272];
+ export const ids = [272];
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   38478: (DD, JD, FD) => {
+   38386: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/272.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/272.js#L6)

```diff
-       c: () => uD
+       showInterestPopup: () => MI
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L8-L48` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/272.js#L8) · [Before (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/272.js#L8-L48)

```diff
-     var kD = FD(5199),
-       sD = FD(1447),
-       UD = FD(5229),
-       xD = FD(1862),
-       dD = FD(1349);
- 
-     function uD(DD) {
-       let {
-         text: JD,
-         shareLabel: FD
-       } = DD;
-       const {
-         t: uD
-       } = (0, sD.I)(), [pD, zD] = (0, UD.g)(), jD = void 0 !== FD && (0, UD.c)();
-       return (0, dD.jsxs)("div", {
-         className: "CopyTextRow",
- ... (25 more removed lines; see GitHub link above)
+     iI(7179);
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L50-L59` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/272.js#L10-L14) · [Before (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/272.js#L50-L59)

```diff
-       sD = FD(38097),
-       UD = FD(837),
-       xD = FD(378),
-       dD = FD(38478),
-       uD = FD(5868),
-       pD = FD(1564),
-       zD = FD(5891),
-       jD = FD(5898),
-       tD = FD(1349);
-     const eD = "DevPhoneTest";
+       rI = iI(1857),
+       mI = iI(4646),
+       EI = iI(7185),
+       gI = iI(6787),
+       wI = iI(1453);
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L62-L86` → after: `L17-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L17-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/272.js#L17-L32) · [Before (L62-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/272.js#L62-L86)

```diff
-       const [DD, JD] = (0, kD.useState)((() => {
-         if ((0, jD.l)(window.location.hostname, (0, zD.o)())) return window.location.href;
-         const DD = (0, zD.s)();
-         return null !== DD ? (0, jD.r)(window.location.href, DD) : void 0
-       }));
-       return (0, kD.useEffect)((() => {
-         if (void 0 !== DD) return;
-         let FD = !0;
-         return async function() {
-           if ((0, UD.p)(xD.e.localDomain)) return xD.e.localDomain;
-           try {
-             const DD = await fetch(UD.c, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: JD
- ... (9 more removed lines; see GitHub link above)
+       var II;
+       const JI = {
+         saved: !1
+       };
+       return rI.NotificationProvider.showCustomPopup({
+         body: II => (0, wI.jsx)(uI, {
+           onSave: iI => {
+             JI.saved = !0, (0, gI.r)(iI), II()
+           },
+           onSkip: II
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0 !== (null === (II = (0, mI.r)()) || void 0 === II ? void 0 : II.pickerCloseButton),
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           JI.saved || (0, gI.t)("popup")
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L121` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/272.js#L39-L40) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/272.js#L121)

```diff
-         onDismiss: JD
+         onSave: JI,
+         onSkip: iI
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L123-L160` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/272.js#L42-L47) · [Before (L123-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/272.js#L123-L160)

```diff
-       const FD = yD(),
-         sD = (0, kD.useRef)({
-           run: 0,
-           at: -1 / 0
-         });
-       (0, uD.h)("skipped"), (0, kD.useEffect)((() => ((0, pD.A)(eD, {
-         overridesPause: !0
-       }), () => {
-         (0, pD.z)(eD)
-       })), []);
-       return (0, tD.jsxs)("div", {
-         className: "DevPhoneTestOverlay",
-         children: [(0, tD.jsxs)("h1", {
-           className: "DevPhoneTestTitle",
-           children: ["Test on your ", (0, tD.jsx)("span", {
-             onClick: () => {
- ... (22 more removed lines; see GitHub link above)
+       return (0, pI.useEffect)((() => {
+         (0, gI.n)()
+       }), []), (0, wI.jsx)(EI.c, {
+         onSave: JI,
+         onSkip: iI,
+         padDefaultFocus: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [273];
+ export const ids = [273, 274];
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L23` → after: `L4-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L4-L36) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L4-L23)

```diff
-   38100: function(DD) {
-     var JD;
-     "undefined" !== typeof self && self, JD = function() {
-       return function(DD) {
-         var JD = {};
- 
-         function FD(kD) {
-           if (JD[kD]) return JD[kD].exports;
-           var sD = JD[kD] = {
-             i: kD,
-             l: !1,
-             exports: {}
-           };
-           return DD[kD].call(sD.exports, sD, sD.exports, FD), sD.l = !0, sD.exports
-         }
-         return FD.m = DD, FD.c = JD, FD.d = function(DD, JD, kD) {
- ... (4 more removed lines; see GitHub link above)
+   38394: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       GemsBought: () => OI
+     });
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(4891),
+       wI = iI(38398),
+       MI = iI(7080),
+       uI = iI(4334),
+       xI = iI(5131),
+       kI = iI(3281),
+       eI = iI(6143),
+       PI = iI(4878),
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L25-L158` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L38-L42) · [Before (L25-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L25-L158)

```diff
-         }, FD.n = function(DD) {
-           var JD = DD && DD.__esModule ? function() {
-             return DD.default
-           } : function() {
-             return DD
-           };
-           return FD.d(JD, "a", JD), JD
-         }, FD.o = function(DD, JD) {
-           return Object.prototype.hasOwnProperty.call(DD, JD)
-         }, FD.p = "", FD(FD.s = 3)
-       }([function(DD, JD, FD) {
-         Object.defineProperty(JD, "__esModule", {
-           value: !0
-         });
-         var kD = function() {
-           function DD(DD, JD) {
- ... (118 more removed lines; see GitHub link above)
+         })
+       })),
+       hI = 520,
+       ZI = 220,
+       KI = 100;
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L160-L188` → after: `L44-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L44-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L44-L52) · [Before (L160-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L160-L188)

```diff
-         function dD(DD) {
-           var JD = xD.locate(DD);
-           if (!JD) return null;
-           for (var FD = 0, kD = JD; FD < kD.length; FD++) {
-             var dD = kD[FD],
-               uD = UD.extract(DD, dD),
-               pD = sD.decode(uD.matrix);
-             if (pD) return {
-               binaryData: pD.bytes,
-               data: pD.text,
-               chunks: pD.chunks,
-               version: pD.version,
-               location: {
-                 topRightCorner: uD.mappingFunction(dD.dimension, 0),
-                 topLeftCorner: uD.mappingFunction(0, 0),
-                 bottomRightCorner: uD.mappingFunction(dD.dimension, dD.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function yI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       try {
+         const pI = wI.soundManager.play(II, JI);
+         1 !== iI && pI.rate(iI)
+       } catch (pI) {
+         console.warn("[gems-bought] a sound failed to play", pI)
+       }
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L190-L209` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L54-L63) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L190-L209)

```diff
-         function pD(DD, JD, FD, sD) {
-           void 0 === sD && (sD = {});
-           var UD = uD;
-           Object.keys(UD || {}).forEach((function(DD) {
-             UD[DD] = sD[DD] || UD[DD]
-           }));
-           var xD = "attemptBoth" === UD.inversionAttempts || "invertFirst" === UD.inversionAttempts,
-             pD = "onlyInvert" === UD.inversionAttempts || "invertFirst" === UD.inversionAttempts,
-             zD = kD.binarize(DD, JD, FD, xD),
-             jD = zD.binarized,
-             tD = zD.inverted,
-             eD = dD(pD ? tD : jD);
-           return eD || "attemptBoth" !== UD.inversionAttempts && "invertFirst" !== UD.inversionAttempts || (eD = dD(pD ? jD : tD)), eD
-         }
-         pD.default = pD, JD.default = pD
-       }, function(DD, JD, FD) {
- ... (4 more removed lines; see GitHub link above)
+     function cI(II) {
+       const JI = II.getBoundingClientRect();
+       if (0 === JI.width || 0 === JI.height) return !1;
+       for (const iI of document.elementsFromPoint(JI.left + JI.width / 2, JI.top + JI.height / 2))
+         if (null === iI.closest(".GemsBoughtScreen")) {
+           if (II.contains(iI)) return !0;
+           if (!CI(iI)) return !1
+         } return !1
+     }
+     const nI = .9;
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L211-L221` → after: `L65-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L65-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L65-L141) · [Before (L211-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L211-L221)

```diff
-         function sD(DD, JD, FD) {
-           return DD < JD ? JD : DD > FD ? FD : DD
-         }
-         var UD = function() {
-           function DD(DD, JD) {
-             this.width = DD, this.data = new Uint8ClampedArray(DD * JD)
-           }
-           return DD.prototype.get = function(DD, JD) {
-             return this.data[JD * this.width + DD]
-           }, DD.prototype.set = function(DD, JD, FD) {
-             this.data[JD * this.width + DD] = FD
+     function CI(II) {
+       return !(II instanceof HTMLImageElement || II instanceof HTMLCanvasElement || II instanceof HTMLVideoElement || II instanceof HTMLIFrameElement || II instanceof SVGElement) && [null, "::before", "::after"].every((JI => function(II) {
+         var JI;
+         if ("none" !== II.backgroundImage) return !1;
+         const iI = null === (JI = /rgba?\(([^)]*)\)/.exec(II.backgroundColor)) || void 0 === JI ? void 0 : JI[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === II.backgroundColor || void 0 !== iI && Number(iI) < nI
+       }(getComputedStyle(II, JI))))
+     }
+ 
+     function FI(II) {
+       let {
+         flight: JI,
+         count: iI,
+         total: rI,
+         endAfterMs: mI = KI,
+         takeHeld: EI,
+ ... (61 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L223-L269` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L143-L147) · [Before (L223-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L223-L269)

```diff
-         }();
-         JD.binarize = function(DD, JD, FD, xD) {
-           if (DD.length !== JD * FD * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var dD = new UD(JD, FD), uD = 0; uD < JD; uD++)
-             for (var pD = 0; pD < FD; pD++) {
-               var zD = DD[4 * (pD * JD + uD) + 0],
-                 jD = DD[4 * (pD * JD + uD) + 1],
-                 tD = DD[4 * (pD * JD + uD) + 2];
-               dD.set(uD, pD, .2126 * zD + .7152 * jD + .0722 * tD)
-             }
-           for (var eD = Math.ceil(JD / 8), yD = Math.ceil(FD / 8), hD = new UD(eD, yD), rD = 0; rD < yD; rD++)
-             for (var GD = 0; GD < eD; GD++) {
-               var BD = 0,
-                 LD = 1 / 0,
-                 SD = 0;
-               for (pD = 0; pD < 8; pD++)
- ... (31 more removed lines; see GitHub link above)
+         }));
+         return () => {
+           clearTimeout(HI);
+           for (const II of KI) II.onfinish = null, II.cancel();
+           XI.g.addInFlight(XI.d, -qI)
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L271-L278` → after: `L149-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L149-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L149-L234) · [Before (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L271-L278)

```diff
-       }, function(DD, JD, FD) {
-         Object.defineProperty(JD, "__esModule", {
-           value: !0
-         });
-         var kD = FD(0),
-           sD = FD(6),
-           UD = FD(9),
-           xD = FD(10);
+       }), [JI, iI, rI, mI]), (0, HI.jsx)(HI.Fragment, {
+         children: Array.from({
+           length: iI
+         }, ((II, JI) => (0, HI.jsx)("div", {
+           ref: II => {
+             wI.current[JI] = II
+           },
+           className: "GemsBoughtFlyingGem",
+           children: (0, HI.jsx)(uI.f, {})
+         }, JI)))
+       })
+     }
+     var NI = iI(4871);
+     const AI = 2600,
+       VI = 1900,
+       bI = 260,
+ ... (70 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L280-L282` → after: `L236-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L236-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L236-L254) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L280-L282)

```diff
-         function dD(DD, JD) {
-           for (var FD = DD ^ JD, kD = 0; FD;) kD++, FD &= FD - 1;
-           return kD
+     function OI(II) {
+       var JI;
+       let {
+         bought: iI
+       } = II;
+       const {
+         t: rI
+       } = (0, EI.D)(), [DI, LI] = (0, pI.useState)("load"), [hI, ZI] = (0, pI.useState)(null), [KI, nI] = (0, pI.useState)(!1), [CI] = (0, pI.useState)(gI.b), OI = (0, pI.useRef)(null), YI = (0, pI.useRef)(null), RI = (0, pI.useRef)(DI);
+       RI.current = DI;
+       const QI = null !== (JI = aI[iI.tier]) && void 0 !== JI ? JI : aI[0],
+         UI = kI.b[iI.tier],
+         lI = iI.bonus > 0 && null !== iI.bonusTrack,
+         [vI, zI] = (0, pI.useState)(CI);
+       (0, eI.d)(vI ? "unseen" : null), (0, pI.useEffect)((() => {
+         const II = setTimeout((() => {
+           zI(!0)
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L285-L527` → after: `L261-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L261-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L261-L280) · [Before (L285-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L285-L527)

```diff
-         function uD(DD, JD) {
-           return JD << 1 | DD
-         }
-         var pD = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (227 more removed lines; see GitHub link above)
+       function pJ() {
+         var II;
+         let JI = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== RI.current) return;
+         const iI = BI ? function() {
+           for (const II of XI.g.getLandings(XI.d))
+             if (cI(II)) return II;
+           return null
+         }() : null;
+         if (BI && null === iI && null === IJ.current && !JI) return nI(!0), void setTimeout((() => {
+           EJ.current(!0)
+         }));
+         const pI = null !== iI && void 0 !== iI ? iI : BI ? IJ.current : null,
+           rI = null === (II = OI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
+         null !== pI && void 0 !== rI ? (iJ(null === iI), ZI({
+           landing: pI,
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L529-L601` → after: `L282-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L282-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L282-L300) · [Before (L529-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L529-L601)

```diff
-         function tD(DD) {
-           var JD = function(DD) {
-             var JD = DD.height,
-               FD = Math.floor((JD - 17) / 4);
-             if (FD <= 6) return xD.VERSIONS[FD - 1];
-             for (var kD = 0, sD = 5; sD >= 0; sD--)
-               for (var UD = JD - 9; UD >= JD - 11; UD--) kD = uD(DD.get(UD, sD), kD);
-             var pD = 0;
-             for (UD = 5; UD >= 0; UD--)
-               for (sD = JD - 9; sD >= JD - 11; sD--) pD = uD(DD.get(UD, sD), pD);
-             for (var zD, jD = 1 / 0, tD = 0, eD = xD.VERSIONS; tD < eD.length; tD++) {
-               var yD = eD[tD];
-               if (yD.infoBits === kD || yD.infoBits === pD) return yD;
-               var hD = dD(kD, yD.infoBits);
-               hD < jD && (zD = yD, jD = hD), (hD = dD(pD, yD.infoBits)) < jD && (zD = yD, jD = hD)
-             }
- ... (57 more removed lines; see GitHub link above)
+       function rJ() {
+         const II = YI.current;
+         "fly" === RI.current ? (0, PI.i)(iI) : "show" === RI.current && null !== II && performance.now() - II >= jI && pJ()
+       }
+       const mJ = (0, pI.useRef)(rJ);
+       mJ.current = rJ;
+       const EJ = (0, pI.useRef)(pJ);
+       EJ.current = pJ, (0, pI.useEffect)((() => {
+         const II = document.activeElement;
+         II instanceof HTMLElement && !II.matches("input, textarea, [contenteditable]") && II.blur();
+         const JI = II => {
+           (oI.has(II.key) || "Tab" === II.key) && (II.preventDefault(), II.stopImmediatePropagation(), oI.has(II.key) && !II.repeat && mJ.current())
+         };
+         return window.addEventListener("keydown", JI, {
+           capture: !0
+         }), () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L603-L609` → after: `L302-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L302-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L302-L314) · [Before (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L603-L609)

```diff
-         JD.decode = function(DD) {
-           if (null == DD) return null;
-           var JD = tD(DD);
-           if (JD) return JD;
-           for (var FD = 0; FD < DD.width; FD++)
-             for (var kD = FD + 1; kD < DD.height; kD++) DD.get(FD, kD) !== DD.get(kD, FD) && (DD.set(FD, kD, !DD.get(FD, kD)), DD.set(kD, FD, !DD.get(kD, FD)));
-           return tD(DD)
+       }), []);
+       const [gJ, wJ] = (0, pI.useState)(!1);
+       (0, pI.useEffect)((() => {
+         let II = !0;
+         const JI = () => {
+             II && wJ(!0)
+           },
+           iI = setTimeout(JI, GI),
+           pI = OI.current;
+         pI && pI.decode().then(JI, JI);
+         for (const rI of NI.b) wI.soundManager.preload(rI);
+         return () => {
+           II = !1, clearTimeout(iI)
```

#### 13. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L611-L655` → after: `L316-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L316-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L316-L335) · [Before (L611-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L611-L655)

```diff
-       }, function(DD, JD, FD) {
-         Object.defineProperty(JD, "__esModule", {
-           value: !0
-         });
-         var kD, sD, UD = FD(7),
-           xD = FD(8);
- 
-         function dD(DD, JD) {
-           for (var FD = [], kD = "", sD = [10, 12, 14][JD], UD = DD.readBits(sD); UD >= 3;) {
-             if ((pD = DD.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var xD = Math.floor(pD / 100),
-               dD = Math.floor(pD / 10) % 10,
-               uD = pD % 10;
-             FD.push(48 + xD, 48 + dD, 48 + uD), kD += xD.toString() + dD.toString() + uD.toString(), UD -= 3
-           }
-           if (2 === UD) {
- ... (29 more removed lines; see GitHub link above)
+       }), []), (0, pI.useEffect)((() => {
+         gJ && vI && LI((II => "load" === II ? "show" : II))
+       }), [gJ, vI]), (0, pI.useEffect)((() => {
+         if ("show" === DI) {
+           YI.current = performance.now();
+           const II = [setTimeout((() => {
+             yI(QI.sting, .7)
+           }), fI), setTimeout((() => {
+             yI("exp_collect", .4)
+           }), tI), setTimeout((() => {
+             nI(!0)
+           }), TI), setTimeout((() => {
+             lI && yI("harp_pling", .35)
+           }), SI), setTimeout((() => {
+             BI && EJ.current()
+           }), VI), setTimeout((() => {
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L658-L683` → after: `L338-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L338-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L338-L343) · [Before (L658-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L658-L683)

```diff
- 
-         function zD(DD, JD) {
-           for (var FD = [], kD = "", sD = [8, 16, 16][JD], UD = DD.readBits(sD), xD = 0; xD < UD; xD++) {
-             var dD = DD.readBits(8);
-             FD.push(dD)
-           }
-           try {
-             kD += decodeURIComponent(FD.map((function(DD) {
-               return "%" + ("0" + DD.toString(16)).substr(-2)
-             })).join(""))
-           } catch (uD) {}
-           return {
-             bytes: FD,
-             text: kD
-           }
-         }
- ... (10 more removed lines; see GitHub link above)
+         if ("exit" === DI) {
+           const II = setTimeout((() => {
+             (0, PI.i)(iI)
+           }), CI ? 0 : bI);
+           return () => {
+             clearTimeout(II)
```

#### 15. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L686-L725` → after: `L346-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L346-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L346-L406) · [Before (L686-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L686-L725)

```diff
-         JD.decode = function(DD, JD) {
-           for (var FD, xD, uD, tD, eD = new UD.BitStream(DD), yD = JD <= 9 ? 0 : JD <= 26 ? 1 : 2, hD = {
-               text: "",
-               bytes: [],
-               chunks: [],
-               version: JD
-             }; eD.available() >= 4;) {
-             var rD = eD.readBits(4);
-             if (rD === sD.Terminator) return hD;
-             if (rD === sD.ECI) 0 === eD.readBits(1) ? hD.chunks.push({
-               type: kD.ECI,
-               assignmentNumber: eD.readBits(7)
-             }) : 0 === eD.readBits(1) ? hD.chunks.push({
-               type: kD.ECI,
-               assignmentNumber: eD.readBits(14)
-             }) : 0 === eD.readBits(1) ? hD.chunks.push({
- ... (24 more removed lines; see GitHub link above)
+       }), [DI, QI, lI, iI, CI, BI]);
+       const MJ = iI.amount + iI.bonus;
+       return (0, HI.jsx)(MI.c, {
+         className: "GemsBoughtScreen",
+         close: rJ,
+         togglePointerLock: !0,
+         forcePointerUnlock: !0,
+         globallyUniqueKey: "gemsBought",
+         closeOnPressBackground: !1,
+         escDoesExit: !1,
+         children: (0, HI.jsxs)("div", {
+           className: mI()("GemsBought", `GemsBought_${DI}`, `GemsBought_tier${iI.tier}`, {
+             GemsBoughtBig: QI.big,
+             GemsBoughtOwnWallet: JJ
+           }),
+           style: {
+ ... (45 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L727-L732` → after: `L408-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L408-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L408-L432) · [Before (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L727-L732)

```diff
-             } else if (rD === sD.Kanji) {
-               var SD = jD(eD, yD);
-               hD.text += SD.text, (tD = hD.bytes).push.apply(tD, SD.bytes), hD.chunks.push({
-                 type: kD.Kanji,
-                 bytes: SD.bytes,
-                 text: SD.text
+             })]
+           }), (0, HI.jsxs)("div", {
+             className: "GemsBoughtText",
+             children: [(0, HI.jsx)("div", {
+               className: "GemsBoughtTitle SmallTextBold",
+               children: rI("gemsBought:title")
+             }), (0, HI.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, HI.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, HI.jsx)(uI.f, {}), (0, HI.jsx)("span", {
+                 children: iI.amount.toLocaleString()
+               })]
+             }), (0, HI.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: rI("gemsBought:superGems")
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L734-L7836` → after: `L434-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L434-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L434-L446) · [Before (L734-L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L734-L7836)

```diff
-             }
-           }
-           if (0 === eD.available() || 0 === eD.readBits(eD.available())) return hD
-         }
-       }, function(DD, JD, FD) {
-         Object.defineProperty(JD, "__esModule", {
-           value: !0
-         });
-         var kD = function() {
-           function DD(DD) {
-             this.byteOffset = 0, this.bitOffset = 0, this.bytes = DD
-           }
-           return DD.prototype.readBits = function(DD) {
-             if (DD < 1 || DD > 32 || DD > this.available()) throw new Error("Cannot read " + DD.toString() + " bits");
-             var JD = 0;
-             if (this.bitOffset > 0) {
- ... (7087 more removed lines; see GitHub link above)
+             })]
+           }), BI && (KI || null !== hI) && (0, HI.jsxs)(HI.Fragment, {
+             children: [(0, HI.jsx)(qI, {
+               ref: IJ,
+               counting: JJ
+             }), (0, HI.jsx)(FI, {
+               flight: hI,
+               count: QI.walletGems,
+               total: MJ,
+               endAfterMs: JJ ? WI : void 0,
+               takeHeld: () => (0, PI.I)(iI),
+               onDone: () => {
+                 JJ ? LI("exit") : (0, PI.i)(iI)
```

#### 18. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L7838-L9416` → after: `L448-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L448-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L448-L464) · [Before (L7838-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L7838-L9416)

```diff
-               var rD = uD.getCoefficient(0);
-               if (0 === rD) return null;
-               var GD = DD.inverse(rD);
-               return [uD.multiply(GD), xD.multiply(GD)]
-             }(UD, UD.buildMonomial(JD, 1), jD, JD);
-           if (null === tD) return null;
-           var eD = function(DD, JD) {
-             var FD = JD.degree();
-             if (1 === FD) return [JD.getCoefficient(1)];
-             for (var kD = new Array(FD), sD = 0, UD = 1; UD < DD.size && sD < FD; UD++) 0 === JD.evaluateAt(UD) && (kD[sD] = DD.inverse(UD), sD++);
-             return sD !== FD ? null : kD
-           }(UD, tD[0]);
-           if (null == eD) return null;
-           for (var yD = function(DD, JD, FD) {
-               for (var sD = FD.length, UD = new Array(sD), xD = 0; xD < sD; xD++) {
-                 for (var dD = DD.inverse(FD[xD]), uD = 1, pD = 0; pD < sD; pD++) xD !== pD && (uD = DD.multiply(uD, kD.addOrSubtractGF(1, DD.multiply(FD[pD], dD))));
- ... (1563 more removed lines; see GitHub link above)
+             })]
+           }), (0, HI.jsx)("button", {
+             type: "button",
+             className: "GemsBoughtTap",
+             "data-pad-default-focus": !0,
+             "aria-label": rI("gemsBought:tapToContinue"),
+             onClick: rJ
+           })]
+         })
+       })
+     }
+   },
+   38404: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI
+     });
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9418-L9500` → after: `L466-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L466-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L466-L588) · [Before (L9418-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L9418-L9500)

```diff
-         function sD(DD, JD, FD, kD) {
-           var sD = DD.x - JD.x + FD.x - kD.x,
-             UD = DD.y - JD.y + FD.y - kD.y;
-           if (0 === sD && 0 === UD) return {
-             a11: JD.x - DD.x,
-             a12: JD.y - DD.y,
-             a13: 0,
-             a21: FD.x - JD.x,
-             a22: FD.y - JD.y,
-             a23: 0,
-             a31: DD.x,
-             a32: DD.y,
-             a33: 1
-           };
-           var xD = JD.x - FD.x,
-             dD = kD.x - FD.x,
- ... (67 more removed lines; see GitHub link above)
+     function rI(II) {
+       return II === (0, pI.h)().pG ? (0, pI.h)().rG : II
+     }
+   },
+   38398: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       soundManager: () => FI,
+       soundVolumes: () => cI
+     });
+     var pI = iI(12961),
+       rI = iI(955),
+       mI = iI(7927),
+       EI = iI(12952),
+       gI = iI(38402),
+       wI = iI(38469),
+       MI = iI(38404),
+ ... (107 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9510-L9601` → after: `L591-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L591-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L591-L656) · [Before (L9510-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L9510-L9601)

```diff
- 
-         function sD(DD) {
-           return DD.reduce((function(DD, JD) {
-             return DD + JD
-           }))
-         }
- 
-         function UD(DD, JD, FD, sD) {
-           var UD, xD, dD, uD, pD = [{
-               x: Math.floor(DD.x),
-               y: Math.floor(DD.y)
-             }],
-             zD = Math.abs(JD.y - DD.y) > Math.abs(JD.x - DD.x);
-           zD ? (UD = Math.floor(DD.y), xD = Math.floor(DD.x), dD = Math.floor(JD.y), uD = Math.floor(JD.x)) : (UD = Math.floor(DD.x), xD = Math.floor(DD.y), dD = Math.floor(JD.x), uD = Math.floor(JD.y));
-           for (var jD = Math.abs(dD - UD), tD = Math.abs(uD - xD), eD = Math.floor(-jD / 2), yD = UD < dD ? 1 : -1, hD = xD < uD ? 1 : -1, rD = !0, GD = UD, BD = xD; GD !== dD + yD; GD += yD) {
-             var LD = zD ? BD : GD,
- ... (76 more removed lines; see GitHub link above)
+         return pI
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, EI.h)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(II) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
+       }
+ ... (50 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9603-L9651` → after: `L658-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L658-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L658-L682) · [Before (L9603-L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L9603-L9651)

```diff
- 
-         function zD(DD, JD, FD, UD, dD) {
-           var pD, zD, jD;
-           try {
-             pD = function(DD, JD, FD, UD) {
-               var dD = (sD(xD(DD, FD, UD, 5)) / 7 + sD(xD(DD, JD, UD, 5)) / 7 + sD(xD(FD, DD, UD, 5)) / 7 + sD(xD(JD, DD, UD, 5)) / 7) / 4;
-               if (dD < 1) throw new Error("Invalid module size");
-               var uD = Math.round(kD(DD, JD) / dD),
-                 pD = Math.round(kD(DD, FD) / dD),
-                 zD = Math.floor((uD + pD) / 2) + 7;
-               switch (zD % 4) {
-                 case 0:
-                   zD++;
-                   break;
-                 case 2:
-                   zD--
- ... (33 more removed lines; see GitHub link above)
+         const HI = (0, kI.h)(),
+           qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
+           hI = HI.nC.wZ(HI.rG);
+         if (!qI || xI().sqrDist(qI, hI) > gI * gI) return nI;
+         let KI;
+         if (!uI) {
+           if (!this.spatialVoices.admit({
+               group: yI.has(DI) ? null : (0, LI.l)(II),
+               loudness: (0, LI.h)(JI, xI().Ru(qI, hI), wI),
+               startMs: performance.now(),
+               getDurationMs: () => {
+                 var II, JI;
+                 return null !== (II = null === (JI = KI) || void 0 === JI ? void 0 : JI.getDurationMs()) && void 0 !== II ? II : 0
+               },
+               isAlive: () => {
+                 var II, JI;
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9653-L9661` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L684) · [Before (L9653-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L9653-L9661)

```diff
-             })).filter((function(DD) {
-               return !!DD
-             })).sort((function(DD, JD) {
-               return DD.score - JD.score
-             }));
-           return {
-             alignmentPattern: yD >= 15 && GD.length ? GD[0] : rD,
-             dimension: zD
-           }
+             })) return nI
```

#### 23. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9663-L9797` → after: `L686-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L686-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L686-L708) · [Before (L9663-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L9663-L9797)

```diff
-         JD.locate = function(DD) {
-           for (var JD = [], FD = [], UD = [], xD = [], dD = function(kD) {
-               for (var dD = 0, uD = !1, pD = [0, 0, 0, 0, 0], zD = function(JD) {
-                   var UD = DD.get(JD, kD);
-                   if (UD === uD) dD++;
-                   else {
-                     pD = [pD[1], pD[2], pD[3], pD[4], dD], dD = 1, uD = UD;
-                     var zD = sD(pD) / 7,
-                       jD = Math.abs(pD[0] - zD) < zD && Math.abs(pD[1] - zD) < zD && Math.abs(pD[2] - 3 * zD) < 3 * zD && Math.abs(pD[3] - zD) < zD && Math.abs(pD[4] - zD) < zD && !UD,
-                       tD = sD(pD.slice(-3)) / 3,
-                       eD = Math.abs(pD[2] - tD) < tD && Math.abs(pD[3] - tD) < tD && Math.abs(pD[4] - tD) < tD && UD;
-                     if (jD) {
-                       var yD = JD - pD[3] - pD[4],
-                         hD = yD - pD[2],
-                         rD = {
-                           startX: hD,
- ... (119 more removed lines; see GitHub link above)
+         return KI = XI.play(uI), KI.setRelativeVolume(JI), KI.setPannerAttr({
+           refDistance: wI
+         }), KI.setPosition([qI[0], qI[1] + rI.g.ue * rI.g.playerEyeToHeightRatio, qI[2]]), !uI && (0, ZI.g)() && (0, ZI.e)(DI, II, qI[0] - hI[0], qI[2] - hI[2]), KI
+       }
+       preload(II) {
+         const JI = (0, pI.q)(II) ? [II] : (0, pI.z)(II);
+         if (0 === JI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
+         for (const iI of JI) this.loadSound(this.stereoSounds, iI)
+       }
+       preloadAtIdle(II) {
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI.c;
+         const iI = II.filter((II => !this.idlePreloads.has(II)));
+         for (const rI of iI) this.idlePreloads.add(rI);
+         const pI = this.idlePreloadGeneration;
+         (0, HI.e)(iI, {
+           ...JI,
+ ... (7 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9799-L9822` → after: `L710-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L710-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L710-L719) · [Before (L9799-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L9799-L9822)

```diff
-           });
-           var LD = pD(DD, yD),
-             SD = pD(DD, hD),
-             fD = pD(DD, rD),
-             nD = zD(DD, UD, LD, SD, fD);
-           return nD && BD.push({
-             alignmentPattern: {
-               x: nD.alignmentPattern.x,
-               y: nD.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: fD.x,
-               y: fD.y
-             },
-             topLeft: {
-               x: SD.x,
- ... (8 more removed lines; see GitHub link above)
+           }
+         })
+       }
+       loadSound(II, JI) {
+         const iI = II[JI];
+         if (iI) return iI;
+         const rI = this.makeSound(II, JI);
+         for (const EI of null !== (mI = (0, pI.u)(JI)) && void 0 !== mI ? mI : []) {
+           var mI;
+           II[EI] || this.makeSound(II, EI)
```

#### 25. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9824-L9825` → after: `L721-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L721-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/273.js#L721-L735) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/273.js#L9824-L9825)

```diff
-       }]).default
-     }, DD.exports = JD()
+         return rI
+       }
+       makeSound(II, JI) {
+         (0, qI.f)(JI);
+         const iI = new CI(JI, DI.d.get("soundVolume"));
+         return II[JI] = iI, iI
+       }
+       freeSoundsAfterGame() {
+         (0, hI.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const II of [this.stereoSounds, this.spatialSounds])
+           for (const [JI, iI] of Object.entries(II)) !XI.b.has((0, pI.l)(JI)) && iI.loaded() && (iI.unloadOnceIdle(), delete II[JI])
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/274.js#L4-L14) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/274.js#L4)

```diff
-   38112: (DD, JD, FD) => {
+   38404: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => rI
+     });
+     var pI = iI(3445);
+ 
+     function rI(II) {
+       return II === (0, pI.h)().pG ? (0, pI.h)().rG : II
+     }
+   },
+   38398: (II, JI, iI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L6` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/274.js#L16-L17) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/274.js#L6)

```diff
-       PRESET_SOURCES: () => kD
+       soundManager: () => FI,
+       soundVolumes: () => cI
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L9-L37` → after: `L48-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L48-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/274.js#L48-L277) · [Before (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/274.js#L9-L37)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
- ... (13 more removed lines; see GitHub link above)
+       stop: () => nI,
+       fade: () => nI,
+       rate: () => nI,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => nI,
+       setPannerAttr: () => nI,
+       setPosition: () => nI,
+       setMuffle: () => nI
+     };
+     class CI {
+       constructor(II, JI) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new wI.g, this._volumeMultiplier.setMultiplierType("globalVolume", JI), this._howl = (0, gI.countDecodesAs)(new mI.Howl({
+ ... (214 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/275.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [275];
+ export const ids = [274, 275];
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/275.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/275.js#L4)

```diff
-   38119: (DD, JD, FD) => {
+   42114: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/275.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/275.js#L6-L7)

```diff
-       harnessPackFiles: () => xD,
-       harnessPresetPack: () => dD
+       GiftOpening: () => EJ
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L9-L14` → after: `L8-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/275.js#L8-L145) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/275.js#L9-L14)

```diff
-     const kD = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function sD(DD) {
-       return [{
-         path: "pack.wgsl",
-         source: (await DD).default
-       }]
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(1566),
+       gI = iI(12),
+       wI = iI(2048),
+       MI = iI(4984),
+       uI = iI(7080),
+       xI = iI(2008),
+       kI = iI(1908),
+       eI = iI(4334),
+       PI = iI(4975),
+       DI = iI(4325),
+       LI = iI(1481),
+       XI = iI(6143),
+       HI = iI(1453);
+ ... (122 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L17-L43` → after: `L203-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L203-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/275.js#L203-L269) · [Before (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/275.js#L17-L43)

```diff
-       water: () => sD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       sway: () => sD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       crack: () => sD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
-       vivid: () => sD(Promise.resolve().then((function() {
-         var DD = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw DD.code = "MODULE_NOT_FOUND", DD
-       }))),
- ... (11 more removed lines; see GitHub link above)
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       bI = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       WI = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+       };
+ 
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L45-L46` → after: `L271-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L271-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/275.js#L271-L407) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/275.js#L45-L46)

```diff
-           path: "pack.wgsl",
-           source: DD.default
+           transform: "none"
+         }];
+         this.animate(this.parts.body, iI, {
+           duration: JI ? 200 : II.arriveMs,
+           fill: "none"
+         }), this.at(JI ? 200 : II.arriveMs, (() => {
+           this.setPhase("wait")
+         }))
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+ ... (121 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L48-L50` → after: `L409-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L409-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/275.js#L409-L596) · [Before (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/275.js#L48-L50)

```diff
-           path: "water.wgsl",
-           source: "#define WATER_CLOUDS\n"
-         }]
+           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
+           offset: .55
+         }, {
+           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
+         }], mI);
+         for (const MI of this.parts.lid.querySelectorAll(":scope > *")) this.animate(MI, [{
+           opacity: 1
+         }, {
+           opacity: 1,
+           offset: .55
+         }, {
+           opacity: 0
+         }], mI);
+         if (this.animate(this.parts.body, [{
+             transform: "scale(1.12, 0.84)"
+           }, {
+ ... (172 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L55-L67` → after: `L601-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L601-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/275.js#L601-L1422) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/275.js#L55-L67)

```diff
-       return "swizzle" === DD ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: kD
-       }]) : UD[DD]()
-     }
-     async function dD() {
-       const [{
-         checkShaderPackPreset: DD
-       }, {
-         loadShaderPackPreset: JD,
-         toStoredPreset: kD
-       }] = await Promise.all([FD.e(276).then((() => FD(38128))), FD.e(181).then((() => FD(9509)))]);
-       return DD(new URLSearchParams(location.search)), kD(await JD("low"), null, "low")
+       const JI = SI[II];
+       return {
+         ...JI,
+         burstAt: JI.chargeMs + JI.hitStopMs
+       }
+     }
+     const dI = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function aI(II, JI, iI) {
+       const pI = document.createElement("canvas"),
+         rI = Math.ceil(II * JI);
+       pI.width = rI, pI.height = rI;
+ ... (806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276];
+ export const ids = [274, 276];
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   38128: (DD, JD, FD) => {
+   42136: (II, JI, iI) => {
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L6-L7) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L6-L10)

```diff
-       RENDERER_STORAGE_KEY: () => uD,
-       checkShaderPackPreset: () => yD,
-       parseHarnessParams: () => zD,
-       parseShaderPack: () => rD,
-       sceneWithWorldParams: () => LD
+       openTeamRace: () => qJ,
+       showTeamRaceResult: () => hJ
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L12-L24` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L9-L38) · [Before (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L12-L24)

```diff
-     const kD = 72e4,
-       sD = {
-         dawn: 675,
-         sunrise: 697.5,
-         day: 0,
-         midday: 195,
-         afternoon: 195,
-         evening: 390,
-         sunset: 412.5,
-         dusk: 390,
-         night: 435,
-         midnight: 555
-       };
+     iI(4806), iI(39393), iI(39401);
+     var pI = iI(1427),
+       rI = iI.n(pI),
+       mI = iI(66),
+       EI = iI(1566),
+       gI = iI(1857),
+       wI = iI(38398),
+       MI = iI(4232),
+       uI = iI(1908),
+       xI = iI(3274),
+       kI = iI(2008),
+       eI = (iI(5314), iI(2771)),
+       PI = iI(4063),
+       DI = iI(4961),
+       LI = iI(2987),
+       XI = iI(2129),
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L27-L33` → after: `L41-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L41-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L41-L213) · [Before (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L27-L33)

```diff
-       if (null === DD) return null;
-       const JD = DD.trim().toLowerCase();
-       if (Object.hasOwn(sD, JD)) return sD[JD];
-       const FD = Number(JD);
-       if ("" === JD || !Number.isFinite(FD)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(sD).join(", ")}, got "${DD}"`);
-       const UD = kD / 1e3;
-       return (FD % UD + UD) % UD
+       return `TeamRaceTeam-${II}`
+     }
+ 
+     function VI(II) {
+       let {
+         team: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, EI.D)();
+       return (0, FI.jsxs)("span", {
+         className: rI()("TeamRaceTeamName", AI(JI)),
+         children: [(0, FI.jsx)(CI.b, {
+           team: JI
+         }), " ", NI(iI, JI)]
+       })
+ ... (157 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L37-L43` → after: `L217-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L217-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L217-L267) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L37-L43)

```diff
-       const JD = DD.get("skyTimePerFrame");
-       if (null === JD) return null;
-       const FD = Number(JD);
-       if ("" === JD || !Number.isFinite(FD) || FD <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${JD}"`);
-       if (!DD.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
-       if (DD.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
-       return FD
+       var JI;
+       let {
+         prizes: iI,
+         piece: pI,
+         className: mI,
+         onOpen: gI
+       } = II;
+       const {
+         t: wI
+       } = (0, EI.D)(), {
+         pack: MI,
+         cut: xI
+       } = sI(iI, pI), kI = "gloves" === pI ? function(II) {
+         var JI, iI;
+         const pI = fI(II);
+         return null !== (JI = null !== (iI = null === pI ? null : (0, HI.e)(pI)) && void 0 !== iI ? iI : (0, HI.g)("hands", oI)) && void 0 !== JI ? JI : (0, yI.h)(jI)
+ ... (35 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L49` → after: `L271-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L271-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L271-L293) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L49)

```diff
-       return "babylon" !== DD
+       let {
+         prizes: JI,
+         piece: iI,
+         name: pI
+       } = II;
+       const rI = dI(JI, iI);
+       return (0, FI.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": pI,
+         children: (0, FI.jsx)(KI.d, {
+           outfit: rI,
+           fallback: (0, FI.jsx)(TI, {
+             prizes: JI,
+             piece: iI,
+             className: "TeamRaceHeroWornFallback"
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L53-L70` → after: `L297-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L297-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L297-L340) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L53-L70)

```diff
-       var JD, FD, kD, sD, dD, zD;
-       const yD = new URLSearchParams(DD);
-       if (yD.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
-       const hD = yD.get("renderer"),
-         GD = null !== hD && void 0 !== hD ? hD : "babylon";
-       if ("babylon" !== GD && "lite" !== GD) throw new Error(`Unknown renderer "${GD}" - use babylon or lite`);
-       const BD = null !== (JD = yD.get("backend")) && void 0 !== JD ? JD : pD(GD) ? "webgpu" : "webgl";
-       if ("webgl" !== BD && "webgpu" !== BD) throw new Error(`Unknown backend "${BD}" - use webgl or webgpu`);
-       if (pD(GD) && "webgpu" !== BD) throw new Error(`renderer=${GD} is WebGPU only: drop backend=${BD} or use backend=webgpu`);
-       if ("babylon" === GD && "webgl" !== BD) throw new Error(`Babylon draws only on WebGL: drop backend=${BD}, or use renderer=lite for WebGPU`);
-       const LD = {};
-       for (const [UD, xD] of yD)
-         if (UD.startsWith("ls.")) {
-           if (UD.slice(3) === uD) throw new Error(`ls.${uD} is not allowed: use renderer=babylon|lite`);
-           try {
-             LD[UD.slice(3)] = JSON.parse(xD)
- ... (2 more removed lines; see GitHub link above)
+       let {
+         prizes: JI,
+         piece: iI,
+         reveal: pI = !1,
+         onOpen: gI,
+         name: wI = "",
+         children: MI
+       } = II;
+       const {
+         t: uI
+       } = (0, EI.D)(), xI = (0, mI.useRef)(null);
+       return (0, nI.d)(xI), (0, FI.jsxs)("div", {
+         className: rI()("TeamRaceHero", {
+           TeamRaceHeroReveal: pI
+         }),
+         children: [(0, FI.jsx)("div", {
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L72-L100` → after: `L342-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L342-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L342-L362) · [Before (L72-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L72-L100)

```diff
-         } return {
-         OF: null !== (FD = yD.get("OF")) && void 0 !== FD ? FD : "smoke",
-         backend: BD,
-         renderer: GD,
-         width: SD(yD.get("w")),
-         height: SD(yD.get("h")),
-         EY: qD(yD.get("aa")),
-         freeRun: null !== (kD = qD(yD.get("freeRun"))) && void 0 !== kD && kD,
-         rigOverlay: null !== (sD = qD(yD.get("rigOverlay"))) && void 0 !== sD && sD,
-         meshWorkers: null !== (dD = SD(yD.get("meshWorkers"))) && void 0 !== dD ? dD : 1,
-         worldSeed: yD.get("worldSeed"),
-         worldCenter: fD(yD.get("worldCenter")),
-         worldDistance: nD(yD.get("worldDistance")),
-         storageOverrides: LD,
-         Ct: rD(yD),
-         packSeconds: tD(yD, "packSeconds", GD),
- ... (13 more removed lines; see GitHub link above)
+         }, JI)))
+       })
+     }
+ 
+     function QI(II) {
+       let {
+         team: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, EI.D)();
+       return (0, FI.jsxs)("span", {
+         className: rI()("TeamRaceBadge", AI(JI)),
+         children: [(0, FI.jsx)(uI.d, {
+           name: "award"
+         }), iI("teamRace:profileBadge")]
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L104-L109` → after: `L366-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L366-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L366-L392) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L104-L109)

```diff
-       const kD = DD.get(JD);
-       if (null === kD) return null;
-       if ("lite" !== FD) throw new Error(`${JD}= needs renderer=lite: shader packs run on Lite only`);
-       const sD = Number(kD);
-       if ("" === kD || !Number.isFinite(sD) || sD < 0) throw new Error(`Expected ${JD}= in seconds, 0 or more, got "${kD}"`);
-       return sD
+       return "gloves" === iI ? function(II, JI) {
+         return null === JI ? II("teamRace:skinGloves") : (0, ZI.h)(JI)
+       }(II, fI(JI)) : "boots" === iI ? function(II, JI) {
+         return null === JI ? II("teamRace:skinBoots") : (0, ZI.h)(JI)
+       }(II, JI.restPack) : function(II, JI) {
+         return null === JI ? II("teamRace:fullSkin") : (0, ZI.h)(JI)
+       }(II, JI.topPack)
+     }
+     const vI = "\0";
+ 
+     function zI(II) {
+       let {
+         labelKey: JI,
+         gems: iI,
+         options: pI
+       } = II;
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L113-L115` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L396) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L113-L115)

```diff
-       const FD = tD(DD, "packSecondsPerFrame", JD);
-       if (null !== FD && !DD.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
-       return FD
+       return null !== JI && JI <= II.topPlaces ? "top" : null !== JI && JI <= II.prizePlaces ? "skin" : "rest"
```

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L119-L122` → after: `L400-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L400-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L400-L449) · [Before (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L119-L122)

```diff
-       if (!DD.has("shaderPackPreset")) return;
-       if (null === (0, dD.g)(DD)) throw new Error(`Unknown shaderPackPreset "${DD.get("shaderPackPreset")}" - use ${dD.b.join(", ")}`);
-       const JD = hD(DD);
-       if (DD.has("shaderPackUrl") || void 0 !== JD) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === JD ? "shaderPackUrl=" : `variants=${JD.trim()}`))
+       let {
+         race: JI,
+         team: iI,
+         openPrize: pI
+       } = II;
+       const {
+         t: rI
+       } = (0, EI.D)(), mI = JI.prizes[iI], gI = NI(rI, iI), wI = null === JI.result && JI.own.team === iI && JI.own.superGems > 0 ? UI(BI(JI, JI.own.place)) : null, MI = [{
+         piece: "skin",
+         title: rI("teamRace:topPlayers", {
+           places: JI.prizePlaces,
+           team: gI
+         })
+       }, {
+         piece: "boots",
+         title: rI("teamRace:everyoneElse")
+ ... (34 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L126-L127` → after: `L453-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L453-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L453-L492) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L126-L127)

```diff
-       var JD;
-       return (null !== (JD = DD.get("variants")) && void 0 !== JD ? JD : "").split(",").find((DD => DD.trim().startsWith("liteShaderPack")))
+       let {
+         prizes: JI,
+         piece: iI,
+         title: pI,
+         own: mI = !1,
+         className: gI,
+         onOpen: wI
+       } = II;
+       const {
+         t: MI
+       } = (0, EI.D)(), xI = lI(MI, JI, iI);
+       return (0, FI.jsxs)("button", {
+         type: "button",
+         className: rI()("TeamRaceTier", `TeamRaceTier-${iI}`, gI, {
+           TeamRaceTierOwn: mI
+         }),
+ ... (24 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L132-L150` → after: `L497-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L497-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L497-L596) · [Before (L132-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L132-L150)

```diff
-       const FD = DD.get("shaderPackUrl"),
-         kD = null !== (JD = DD.get("shaderPackMode")) && void 0 !== JD ? JD : "strict";
-       if (null === FD) {
-         if (DD.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== DD.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(DD) {
-           return "strict" === DD || "allow" === DD
-         }(kD)) throw new Error(`Unknown shaderPackMode "${kD}" - use strict or allow`);
-       const sD = hD(DD);
-       if (void 0 !== sD) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${sD.trim()}`);
-       return {
-         url: FD,
-         mode: kD
-       }
- ... (3 more removed lines; see GitHub link above)
+       let {
+         race: iI,
+         close: pI
+       } = II;
+       (0, eI.usePurchasesAllowed)(), (0, DI.j)();
+       const rI = null !== (JI = iI.hyperBonus) && void 0 !== JI ? JI : null;
+       return null === rI || Date.now() >= iI.endsAtMs ? null : rI.subscribed ? (0, FI.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, FI.jsx)(zI, {
+           labelKey: "teamRace:hyperYours",
+           gems: rI.dailySuperGems
+         })
+       }) : (0, PI.j)() && (0, eI.subscriptionsSold)() ? (0, FI.jsx)(LI.c, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+         analyticsClick: {
+           id: "team_race.hyper_rank_subscribe"
+ ... (84 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L153-L167` → after: `L599-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L599-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L599-L605) · [Before (L153-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L153-L167)

```diff
-       var FD, kD, sD, UD;
-       const xD = JD.worldDistance;
-       if (null !== xD) {
-         if ("worldgen" !== DD.Rj.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${DD.name}'s world is ${DD.Rj.type}`);
-         const [JD, FD] = xD, [kD, sD] = GD, [UD, dD] = BD;
-         if (JD < kD || JD > sD || FD < UD || FD > dD) throw new Error(`worldDistance=${JD},${FD} is outside the client's clamp (horizontal ${kD}-${sD}, vertical ${UD}-${dD})`)
-       }
-       return "worldgen" !== DD.Rj.type || null === JD.worldSeed && null === JD.worldCenter && null === xD ? DD : {
-         ...DD,
-         Rj: {
-           ...DD.Rj,
-           seed: null !== (FD = JD.worldSeed) && void 0 !== FD ? FD : DD.Rj.seed,
-           center: null !== (kD = JD.worldCenter) && void 0 !== kD ? kD : DD.Rj.center,
-           horizontalDistance: null !== (sD = null === xD || void 0 === xD ? void 0 : xD[0]) && void 0 !== sD ? sD : DD.Rj.horizontalDistance,
-           verticalDistance: null !== (UD = null === xD || void 0 === xD ? void 0 : xD[1]) && void 0 !== UD ? UD : DD.Rj.verticalDistance
+       const [iI, pI] = (0, mI.useState)(null);
+       return [null === iI ? null : (0, FI.jsx)(gJ, {
+         race: II,
+         team: iI.team,
+         piece: iI.piece,
+         back: () => {
+           pI(null)
```

#### 16. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L169` → after: `L607-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L607-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L607-L612) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L169)

```diff
-       }
+       }), function(II) {
+         pI({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JI,
+           piece: II
+         })
+       }]
```

#### 17. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L173-L176` → after: `L616-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L616-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L616-L640) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L173-L176)

```diff
-       if (null === DD) return null;
-       const JD = Number(DD);
-       if (!Number.isInteger(JD) || JD <= 0) throw new Error(`Expected a positive integer, got "${DD}"`);
-       return JD
+       let {
+         race: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, EI.D)(), {
+         team: pI,
+         place: rI,
+         prizeCutoff: mI,
+         superGems: gI
+       } = JI.own, wI = NI(iI, pI);
+       if (null !== JI.result) return null;
+       if (gI > 0 && "rest" !== BI(JI, rI) || null === mI) return null;
+       const MI = Math.max(mI - gI + 1, 1);
+       return (0, FI.jsx)("span", {
+         className: "TeamRaceStanding",
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L180-L183` → after: `L646-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L646-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L646-L745) · [Before (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L180-L183)

```diff
-       if (null === DD) return null;
-       const JD = DD.split(",").map(Number);
-       if (3 !== JD.length || JD.some((DD => !Number.isFinite(DD)))) throw new Error(`Expected x,y,z, got "${DD}"`);
-       return [JD[0], JD[1], JD[2]]
+       let {
+         race: JI,
+         team: iI,
+         row: pI,
+         rowKey: mI,
+         open: gI,
+         toggle: wI,
+         openPrize: MI,
+         rowRef: xI
+       } = II;
+       const {
+         t: kI
+       } = (0, EI.D)(), {
+         place: eI,
+         superGems: PI,
+         isOwn: DI,
+ ... (84 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L187-L190` → after: `L749-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L749-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L749-L835) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L187-L190)

```diff
-       if (null === DD) return null;
-       const JD = DD.split(",").map(Number);
-       if (2 !== JD.length || JD.some((DD => !Number.isInteger(DD) || DD <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${DD}"`);
-       return [JD[0], JD[1]]
+       let {
+         race: JI,
+         teamState: iI,
+         share: pI,
+         lists: gI,
+         shown: wI,
+         openPrize: MI,
+         openKey: uI,
+         setOpenKey: xI,
+         scrollMemory: kI
+       } = II;
+       const {
+         t: eI
+       } = (0, EI.D)(), {
+         team: PI,
+         top: DI
+ ... (71 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L194` → after: `L839-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L839-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/276.js#L839-L1562) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/276.js#L194)

```diff
-       return null === DD || "" === DD ? null : "0" !== DD && "false" !== DD
+       let {
+         race: JI,
+         lists: iI
+       } = II;
+       const {
+         t: pI
+       } = (0, EI.D)(), [gI, wI] = (0, mI.useState)(JI.own.team), [MI, uI] = wJ(JI, JI.own.team), [xI, kI] = (0, mI.useState)({
+         sun: null,
+         moon: null
+       }), eI = (II, JI) => {
+         kI((iI => ({
+           ...iI,
+           [II]: JI
+         })))
+       }, PI = (0, mI.useRef)({
+         sun: null,
+ ... (708 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277, 278];
+ export const ids = [277];
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/277.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/277.js#L4-L7)

```diff
-   38151: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       reportJsMainStall: () => dD,
-       resetJsMainStallReport: () => uD
+   38473: (II, JI, iI) => {
+     iI.d(JI, {
+       encode: () => jI
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L30` → after: `L8-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L8-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/277.js#L8-L359) · [Before (L9-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/277.js#L9-L30)

```diff
-     var kD = FD(38157),
-       sD = FD(2522),
-       UD = FD(38162);
-     let xD = !1;
- 
-     function dD(DD, JD, FD, dD) {
-       xD || (xD = !0, (0, sD.reportClientError)("wasm_load", (0, UD.b)(DD, JD, FD, dD, (0, UD.d)()), "JS-mainStall", !0, kD.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function uD() {
-       xD = !1
-     }
-   },
-   38162: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => xD,
- ... (6 more removed lines; see GitHub link above)
+     var pI = (II => (II[II.Border = -1] = "Border", II[II.Data = 0] = "Data", II[II.Function = 1] = "Function", II[II.Position = 2] = "Position", II[II.Timing = 3] = "Timing", II[II.Alignment = 4] = "Alignment", II))(pI || {});
+     const rI = [1, 0],
+       mI = [2, 3],
+       EI = [3, 2],
+       gI = {
+         L: [0, 1],
+         M: rI,
+         Q: mI,
+         H: EI
+       },
+       wI = /^\d*$/,
+       MI = /^[A-Z0-9 $%*+./:-]*$/,
+       uI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       xI = 1,
+       kI = 40,
+       eI = [
+ ... (336 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L32-L79` → after: `L361-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L361-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/277.js#L361-L423) · [Before (L32-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/277.js#L32-L79)

```diff
-       return null !== (DD = (0, kD.v)()) && void 0 !== DD ? DD : "unknown"
-     }
- 
-     function xD(DD, JD, FD, kD, UD) {
-       const xD = null === JD ? "untimed" : `${Math.round(JD)} ms`;
-       return `frames stalled, ${FD}, gpu ${(0,sD.d)(UD)}, blocking ${xD}, drawn ${Math.round(DD)} ms apart, timers ${kD.timers}, timer gap ${Math.round(kD.longestGapMs)} ms`
-     }
-   },
-   38157: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       CAPPED_COUNTS_VISIT_CAP: () => UD,
-       reportCappedWasmFailure: () => uD,
-       reportUncappedWasmFailure: () => dD,
-       reportWasmCrash: () => sD,
-       reportWasmFailure: () => xD
-     });
- ... (32 more removed lines; see GitHub link above)
+       if (!XI) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof II);
+       const qI = function(II, JI) {
+           let iI, pI, gI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             wI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             uI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(xI <= gI && gI <= wI && wI <= kI) || MI < -1 || MI > 7) throw new RangeError("Invalid value");
+           for (iI = gI;; iI++) {
+             const rI = 8 * bI(iI, JI),
+               mI = NI(II, iI);
+             if (mI <= rI) {
+               pI = mI;
+               break
+             }
+             if (iI >= wI) throw new RangeError("Data too long")
+           }
+ ... (47 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278];
+ export const ids = [277, 278];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/278.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   38157: (DD, JD, FD) => {
+   38817: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => wI
+     });
+     var pI = iI(5483),
+       rI = iI(1566),
+       mI = iI(5520),
+       EI = iI(2008),
+       gI = iI(1453);
+ 
+     function wI(II) {
+       let {
+         text: JI,
+         shareLabel: iI
+       } = II;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6-L10` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/278.js#L47) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/278.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => UD,
-       reportCappedWasmFailure: () => uD,
-       reportUncappedWasmFailure: () => dD,
-       reportWasmCrash: () => sD,
-       reportWasmFailure: () => xD
+       DevPhoneTestOverlay: () => LI
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L12-L21` → after: `L49-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L49-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/278.js#L49-L115) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/278.js#L12-L21)

```diff
-     var kD = FD(2522);
- 
-     function sD(DD) {
-       (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
-     }
-     const UD = kD.MAX_ERRORS_PER_VISIT - 4;
- 
-     function xD(DD, JD, FD, sD) {
-       (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
-         context: sD
+     var pI = iI(66),
+       rI = iI(38473),
+       mI = iI(908),
+       EI = iI(411),
+       gI = iI(38817),
+       wI = iI(6143),
+       MI = iI(1680),
+       uI = iI(6160),
+       xI = iI(6166),
+       kI = iI(1453);
+     const eI = "DevPhoneTest";
+ 
+     function PI() {
+       const [II, JI] = (0, pI.useState)((() => {
+         if ((0, xI.l)(window.location.hostname, (0, uI.j)())) return window.location.href;
+         const II = (0, uI.q)();
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L25-L27` → after: `L119-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L119-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/278.js#L119-L160) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/278.js#L25-L27)

```diff
-     function dD(DD, JD, FD, sD) {
-       (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
-         context: sD
+     function LI(II) {
+       let {
+         onDismiss: JI
+       } = II;
+       const iI = PI(),
+         rI = (0, pI.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, wI.d)("skipped"), (0, pI.useEffect)((() => ((0, MI.u)(eI, {
+         overridesPause: !0
+       }), () => {
+         (0, MI.r)(eI)
+       })), []);
+       return (0, kI.jsxs)("div", {
+         className: "DevPhoneTestOverlay",
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L30-L34` → after: `L163-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L163-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/278.js#L163-L582) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/278.js#L30-L34)

```diff
- 
-     function uD(DD, JD, FD, sD) {
-       (0, kD.reportClientError)(DD, JD, FD, !1, UD, {
-         context: sD
-       })
+   },
+   38473: (II, JI, iI) => {
+     iI.d(JI, {
+       encode: () => jI
+     });
+     var pI = (II => (II[II.Border = -1] = "Border", II[II.Data = 0] = "Data", II[II.Function = 1] = "Function", II[II.Position = 2] = "Position", II[II.Timing = 3] = "Timing", II[II.Alignment = 4] = "Alignment", II))(pI || {});
+     const rI = [1, 0],
+       mI = [2, 3],
+       EI = [3, 2],
+       gI = {
+         L: [0, 1],
+         M: rI,
+         Q: mI,
+         H: EI
+       },
+       wI = /^\d*$/,
+ ... (404 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [279, 293];
+ export const ids = [279];
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L4-L8) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L4-L13)

```diff
-   38891: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => zD
-     });
-     var kD = FD(953),
-       sD = FD(2235),
-       UD = FD(2227),
-       xD = FD(1447),
-       dD = FD(4639),
-       uD = FD(1349);
+   38475: function(II) {
+     var JI;
+     "undefined" !== typeof self && self, JI = function() {
+       return function(II) {
+         var JI = {};
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L15-L198` → after: `L10-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L10-L23) · [Before (L15-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L15-L198)

```diff
-     function pD() {
-       return (0, dD.d)(kD.F, null !== sD.appBridge.appHello && null === (0, UD.appHelloStore)())
-     }
- 
-     function zD() {
-       const {
-         t: DD
-       } = (0, xD.I)();
-       return pD() ? (0, uD.jsx)("div", {
-         className: "StoreAppUpdateLine SmallTextLight",
-         children: DD("dailyDrop:updateAppToBuy")
-       }) : null
-     }
-   },
-   38694: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (168 more removed lines; see GitHub link above)
+         function iI(pI) {
+           if (JI[pI]) return JI[pI].exports;
+           var rI = JI[pI] = {
+             i: pI,
+             l: !1,
+             exports: {}
+           };
+           return II[pI].call(rI.exports, rI, rI.exports, iI), rI.l = !0, rI.exports
+         }
+         return iI.m = II, iI.c = JI, iI.d = function(II, JI, pI) {
+           iI.o(II, JI) || Object.defineProperty(II, JI, {
+             configurable: !1,
+             enumerable: !0,
+             get: pI
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L200-L274` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L25-L29) · [Before (L200-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L200-L274)

```diff
-         })]
-       })
-     }
-     var BD = FD(2428),
-       LD = FD(38694),
-       SD = FD(1385),
-       fD = FD(3016),
-       nD = FD(18),
-       qD = FD(6738),
-       ID = FD(2983),
-       cD = FD(1788),
-       CD = FD(4682),
-       ZD = FD(4701);
-     const VD = 24,
-       bD = Math.PI / 180;
- 
- ... (59 more removed lines; see GitHub link above)
+         }, iI.n = function(II) {
+           var JI = II && II.__esModule ? function() {
+             return II.default
+           } : function() {
+             return II
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L276-L293` → after: `L31-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L31-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L31-L61) · [Before (L276-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L276-L293)

```diff
-           document.addEventListener("visibilitychange", JD)
-         })) : Promise.resolve());
-         const FD = Math.min(JD(), ED);
-         if (FD <= 0) return null;
-         const kD = await DD.captureFrame(FD);
-         if (null !== kD || !aD()) return null !== kD && MD(kD) ? (ND(kD), null) : kD
-       }
-     }
-     async function HD(DD, JD) {
-       const FD = performance.now();
-       let kD = 0,
-         sD = aD() ? FD : null;
-       const UD = () => {
-           aD() ? sD ??= performance.now() : null !== sD && (kD += performance.now() - sD, sD = null)
-         },
-         xD = () => {
- ... (2 more removed lines; see GitHub link above)
+           return iI.d(JI, "a", JI), JI
+         }, iI.o = function(II, JI) {
+           return Object.prototype.hasOwnProperty.call(II, JI)
+         }, iI.p = "", iI(iI.s = 3)
+       }([function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = function() {
+           function II(II, JI) {
+             this.width = JI, this.height = II.length / JI, this.data = II
+           }
+           return II.createEmpty = function(JI, iI) {
+             return new II(new Uint8ClampedArray(JI * iI), JI)
+           }, II.prototype.get = function(II, JI) {
+             return !(II < 0 || II >= this.width || JI < 0 || JI >= this.height) && !!this.data[JI * this.width + II]
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L295-L317` → after: `L63-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L63-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L63-L158) · [Before (L295-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L295-L317)

```diff
-       document.addEventListener("visibilitychange", UD);
-       try {
-         let FD = await RD(DD);
-         for (; null === FD && JD() && xD() > 0;) FD = await RD(DD, xD);
-         return FD
-       } finally {
-         document.removeEventListener("visibilitychange", UD)
-       }
-     }
-     var oD = FD(4108);
-     const gD = 1e4;
- 
-     function vD(DD) {
-       let {
-         cosmetics: JD
-       } = DD;
- ... (7 more removed lines; see GitHub link above)
+         var rI = function() {
+           function II(II, JI, iI) {
+             this.primitive = II, this.size = JI, this.generatorBase = iI, this.expTable = new Array(this.size), this.logTable = new Array(this.size);
+             for (var rI = 1, mI = 0; mI < this.size; mI++) this.expTable[mI] = rI, (rI *= 2) >= this.size && (rI = (rI ^ this.primitive) & this.size - 1);
+             for (mI = 0; mI < this.size - 1; mI++) this.logTable[this.expTable[mI]] = mI;
+             this.zero = new pI.default(this, Uint8ClampedArray.from([0])), this.one = new pI.default(this, Uint8ClampedArray.from([1]))
+           }
+           return II.prototype.multiply = function(II, JI) {
+             return 0 === II || 0 === JI ? 0 : this.expTable[(this.logTable[II] + this.logTable[JI]) % (this.size - 1)]
+           }, II.prototype.inverse = function(II) {
+             if (0 === II) throw new Error("Can't invert 0");
+             return this.expTable[this.size - this.logTable[II] - 1]
+           }, II.prototype.buildMonomial = function(II, JI) {
+             if (II < 0) throw new Error("Invalid monomial degree less than 0");
+             if (0 === JI) return this.zero;
+             var iI = new Uint8ClampedArray(II + 1);
+ ... (80 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L319-L358` → after: `L160-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L160-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L160-L182) · [Before (L319-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L319-L358)

```diff
-     function PD(DD) {
-       let {
-         worn: JD,
-         BD: FD,
-         LD: sD,
-         prompting: dD,
-         className: uD
-       } = DD;
-       const {
-         t: pD
-       } = (0, kD.I)(), tD = (0, xD.useRef)(null), [eD, yD] = (0, xD.useState)(null), [hD, GD] = (0, xD.useState)(!1), BD = (0, xD.useMemo)((() => ({
-         ...JD,
-         [FD]: sD
-       })), [JD, FD, sD]), LD = (0, xD.useRef)([]), SD = (0, xD.useRef)(null), fD = (0, xD.useRef)(0), nD = (0, xD.useRef)(null), qD = (0, xD.useRef)(!0), ID = (0, xD.useCallback)((() => {
-         const DD = SD.current,
-           JD = LD.current,
- ... (24 more removed lines; see GitHub link above)
+         function gI(II) {
+           var JI = EI.locate(II);
+           if (!JI) return null;
+           for (var iI = 0, pI = JI; iI < pI.length; iI++) {
+             var gI = pI[iI],
+               wI = mI.extract(II, gI),
+               MI = rI.decode(wI.matrix);
+             if (MI) return {
+               binaryData: MI.bytes,
+               data: MI.text,
+               chunks: MI.chunks,
+               version: MI.version,
+               location: {
+                 topRightCorner: wI.mappingFunction(gI.dimension, 0),
+                 topLeftCorner: wI.mappingFunction(0, 0),
+                 bottomRightCorner: wI.mappingFunction(gI.dimension, gI.dimension),
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L360-L361` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L184) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L360-L361)

```diff
-           if (null !== FD) LD.current[UD] = FD, sD++, 0 === UD && yD("stills");
-           else if (0 === UD) break
+           return null
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L363-L511` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L186-L188) · [Before (L363-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L363-L511)

```diff
-         sD > 0 && console.info(`Lucky Skin Block's Before: ${sD} stills in ${Math.round(performance.now()-FD)} ms`)
-       }
- 
-       function ED(DD) {
-         var JD, FD;
-         (null === (JD = nD.current) || void 0 === JD ? void 0 : JD.pointerId) === DD.pointerId && (nD.current = null, qD.current || (fD.current = mD(fD.current, LD.current), ID(), null === (FD = tD.current) || void 0 === FD || FD.turnCamera(fD.current)))
-       }(0, xD.useEffect)((() => {
-         "stills" === eD && ID()
-       }), [eD, ID]), (0, xD.useEffect)((() => () => {
-         for (const DD of LD.current) DD && ND(DD);
-         LD.current = []
-       }), []);
-       const YD = dD,
-         MD = YD ? {
-           onPointerDown: DD => {
-             null === nD.current && (DD.currentTarget.setPointerCapture(DD.pointerId), nD.current = {
- ... (133 more removed lines; see GitHub link above)
+         var wI = {
+           inversionAttempts: "attemptBoth"
+         };
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L513-L524` → after: `L190-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L190-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L190-L202) · [Before (L513-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L513-L524)

```diff
-       function ND(DD) {
-         null !== mD && (0, lD.e)(mD, DD), FD()
-       }(0, xD.useEffect)((() => {
-         (0, UD.t)("daily_drop.reveal_step", eD)
-       }), [eD]), (0, xD.useEffect)((() => {
-         const DD = XD[eD];
-         if (void 0 === DD) return;
-         const JD = setTimeout((() => {
-           yD(QD[eD])
-         }), DD);
-         return () => {
-           clearTimeout(JD)
+         function MI(II, JI, iI, rI) {
+           void 0 === rI && (rI = {});
+           var mI = wI;
+           Object.keys(mI || {}).forEach((function(II) {
+             mI[II] = rI[II] || mI[II]
+           }));
+           var EI = "attemptBoth" === mI.inversionAttempts || "invertFirst" === mI.inversionAttempts,
+             MI = "onlyInvert" === mI.inversionAttempts || "invertFirst" === mI.inversionAttempts,
+             uI = pI.binarize(II, JI, iI, EI),
+             xI = uI.binarized,
+             kI = uI.inverted,
+             eI = gI(MI ? kI : xI);
+           return eI || "attemptBoth" !== mI.inversionAttempts && "invertFirst" !== mI.inversionAttempts || (eI = gI(MI ? xI : kI)), eI
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L526-L695` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L204-L209) · [Before (L526-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L526-L695)

```diff
-       }), [eD]);
-       const aD = sD(`dailyDrop:kind_${CD.BD}`),
-         RD = uD && sD("dailyDrop:collected", {
-           count: uD.collected.length,
-           total: uD.total
-         }),
-         HD = "revealed" === eD || "shrinking" === eD,
-         oD = "equip" !== eD && "remind" !== eD;
-       return (0, rD.jsx)(qD.d, {
-         className: "DailyDropRevealScreen",
-         close: "remind" === eD ? () => {
-           ND(!1)
-         } : FD,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         children: (0, rD.jsxs)(jD.e, {
- ... (154 more removed lines; see GitHub link above)
+         MI.default = MI, JI.default = MI
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = iI(0);
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L697-L698` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L211-L212) · [Before (L697-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L697-L698)

```diff
-         function SD() {
-           null !== yD.current && (yD.current = null, eD(null))
+         function rI(II, JI, iI) {
+           return II < JI ? JI : II > iI ? iI : II
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L700-L723` → after: `L214-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L214-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L214-L246) · [Before (L700-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L700-L723)

```diff
-         return LD.current = DD, {
-           state: FD,
-           view: kD,
-           claiming: sD,
-           claimFailed: zD,
-           reveal: tD,
-           open: async function() {
-             if (!BD.current) {
-               BD.current = !0, pD(!0), jD(!1);
-               try {
-                 const {
-                   state: DD,
-                   drop: JD
-                 } = await (0, UD.e)();
-                 if (null === DD || null === JD) return;
-                 if (!LD.current) return;
- ... (8 more removed lines; see GitHub link above)
+         var mI = function() {
+           function II(II, JI) {
+             this.width = II, this.data = new Uint8ClampedArray(II * JI)
+           }
+           return II.prototype.get = function(II, JI) {
+             return this.data[JI * this.width + II]
+           }, II.prototype.set = function(II, JI, iI) {
+             this.data[JI * this.width + II] = iI
+           }, II
+         }();
+         JI.binarize = function(II, JI, iI, EI) {
+           if (II.length !== JI * iI * 4) throw new Error("Malformed data passed to binarizer.");
+           for (var gI = new mI(JI, iI), wI = 0; wI < JI; wI++)
+             for (var MI = 0; MI < iI; MI++) {
+               var uI = II[4 * (MI * JI + wI) + 0],
+                 xI = II[4 * (MI * JI + wI) + 1],
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L726-L727` → after: `L264-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L264-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L264-L269) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L726-L727)

```diff
-           },
-           closeReveal: SD
+           return EI ? {
+             binarized: cI,
+             inverted: nI
+           } : {
+             binarized: cI
+           }
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L729-L787` → after: `L271-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L271-L278) · [Before (L729-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L729-L787)

```diff
-       }(DD, JD);
-       return {
-         shown: (0, UD.p)(sD.view) || null !== sD.reveal,
-         tile: sD.state && sD.view && (0, rD.jsx)(GD, {
-           state: sD.state,
-           view: sD.view,
-           claiming: sD.claiming,
-           onOpen: sD.open
-         }),
-         claimFailed: sD.claimFailed && (0, rD.jsx)("div", {
-           className: "StoreNotice StoreNoticeError",
-           children: FD("dailyDrop:claimFailed")
-         }),
-         reveal: sD.reveal && (0, rD.jsx)(wD, {
-           drop: sD.reveal.drop,
-           onClose: sD.closeReveal
- ... (43 more removed lines; see GitHub link above)
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = iI(0),
+           rI = iI(6),
+           mI = iI(9),
+           EI = iI(10);
```

#### 16. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L789-L799` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L280-L282) · [Before (L789-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L789-L799)

```diff
-     function eD(DD) {
-       return async function(DD) {
-         if (DD.remindersOn || (0, kD.i)(kD.e.get("gameState"))) return null;
-         const JD = await tD();
-         if (null !== uD.h.getItem(JD)) return null;
-         const [FD, xD] = await Promise.all([(0, UD.f)().catch((DD => (console.error("Couldn't tell whether this device can take push notifications:", DD), null))), hD()]);
-         if (null === FD && !xD) return null;
-         if (null !== FD && ((0, sD.c)() || (0, UD.j)())) return null;
-         return {
-           askedKey: JD,
-           requester: FD
+         function gI(II, JI) {
+           for (var iI = II ^ JI, pI = 0; iI;) pI++, iI &= iI - 1;
+           return pI
```

#### 17. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L808-L845` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L285-L286) · [Before (L808-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L808-L845)

```diff
-     function hD() {
-       return (0, dD.c)().then((DD => DD.app + DD.browser + DD.msnPlay > 0), (DD => (console.error("Couldn't tell where push notifications reach this account:", DD), !0)))
-     }
-     async function rD(DD) {
-       const JD = (0, zD.v)({
-           remindersOn: !0
-         }),
-         FD = null === DD ? Promise.resolve() : DD(),
-         [kD, sD] = await Promise.allSettled([JD, FD]);
-       "rejected" === kD.status && console.error("Failed to turn on Lucky Skin Block reminders:", kD.reason), "rejected" === sD.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", sD.reason), "rejected" !== kD.status && "rejected" !== sD … [truncated]
-         translationKey: "dailyDrop:remindFailed"
-       })
-     }
- 
-     function GD() {
-       tD().then((DD => {
- ... (22 more removed lines; see GitHub link above)
+         function wI(II, JI) {
+           return JI << 1 | II
```

#### 18. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L847-L924` → after: `L288-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L288-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L288-L507) · [Before (L847-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L847-L924)

```diff
-       })
-     }
-   },
-   38683: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => GD,
-       e: () => eD
-     });
-     var kD = FD(66),
-       sD = FD(105),
-       UD = FD(5864),
-       xD = FD(1447),
-       dD = FD(1788),
-       uD = FD(1530),
-       pD = FD(1862),
-       zD = FD(38681),
- ... (62 more removed lines; see GitHub link above)
+         var MI = [{
+             bits: 21522,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+               dataMask: 0
+             }
+           }, {
+             bits: 20773,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+               dataMask: 1
+             }
+           }, {
+             bits: 24188,
+             formatInfo: {
+               errorCorrectionLevel: 1,
+ ... (204 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L926-L928` → after: `L509-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L509-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L509-L521) · [Before (L926-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L926-L928)

```diff
-                 return {
-                   files: kD,
-                   refusal: sD
+               return iI.setRegion(6, 9, 1, JI - 17, !0), iI.setRegion(9, 6, JI - 17, 1, !0), II.versionNumber > 6 && (iI.setRegion(JI - 11, 0, 3, 6, !0), iI.setRegion(0, JI - 11, 6, 3, !0)), iI
+             }(JI), gI = [], MI = 0, xI = 0, kI = !0, eI = mI - 1; eI > 0; eI -= 2) {
+             6 === eI && eI--;
+             for (var PI = 0; PI < mI; PI++)
+               for (var DI = kI ? mI - 1 - PI : PI, LI = 0; LI < 2; LI++) {
+                 var XI = eI - LI;
+                 if (!EI.get(XI, DI)) {
+                   xI++;
+                   var HI = II.get(XI, DI);
+                   rI({
+                     y: DI,
+                     x: XI
+                   }) && (HI = !HI), MI = wI(HI, MI), 8 === xI && (gI.push(MI), xI = 0, MI = 0)
```

#### 20. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L930-L1107` → after: `L523-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L523-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L523-L526) · [Before (L930-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L930-L1107)

```diff
-               }(JD, UD, sD);
-               LD(xD.refusal), FD(xD.files)
-             }
-           }), (0, jD.jsx)(pD.h, {
-             className: "PlayerFeedbackAttachButton",
-             disabled: eD || JD.length >= sD.maxFiles,
-             padMouseOnly: !0,
-             onClick: () => {
-               (0, UD.e)(GD.current)
-             },
-             children: yD("feedback:attach")
-           })]
-         }), JD.length > 0 && (0, jD.jsx)("ul", {
-           className: "PlayerFeedbackFiles",
-           "data-replay-redact": !0,
-           children: JD.map(((DD, kD) => {
- ... (162 more removed lines; see GitHub link above)
+               }
+             kI = !kI
+           }
+           return gI
```

#### 21. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1203-L1251` → after: `L529-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L529-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L529-L543) · [Before (L1203-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L1203-L1251)

```diff
-     function LD(DD) {
-       let {
-         close: JD
-       } = DD;
-       const {
-         t: FD
-       } = (0, dD.I)(), [UD, xD] = (0, kD.useState)(!1), uD = (yD = window.location.origin, rD = FD("giftCard:heading"), {
-         link: `${yD}${sD.f}`,
-         text: rD
-       });
-       var yD, rD;
-       return (0, BD.jsxs)("div", {
-         className: "GiftCardExitPrompt",
-         children: [(0, BD.jsx)(eD.c, {
-           children: FD("giftCardExitPrompt:title")
-         }), (0, BD.jsx)("div", {
- ... (33 more removed lines; see GitHub link above)
+         function kI(II) {
+           var JI = function(II) {
+             var JI = II.height,
+               iI = Math.floor((JI - 17) / 4);
+             if (iI <= 6) return EI.VERSIONS[iI - 1];
+             for (var pI = 0, rI = 5; rI >= 0; rI--)
+               for (var mI = JI - 9; mI >= JI - 11; mI--) pI = wI(II.get(mI, rI), pI);
+             var MI = 0;
+             for (mI = 5; mI >= 0; mI--)
+               for (rI = JI - 9; rI >= JI - 11; rI--) MI = wI(II.get(mI, rI), MI);
+             for (var uI, xI = 1 / 0, kI = 0, eI = EI.VERSIONS; kI < eI.length; kI++) {
+               var PI = eI[kI];
+               if (PI.infoBits === pI || PI.infoBits === MI) return PI;
+               var DI = gI(pI, PI.infoBits);
+               DI < xI && (uI = PI, xI = DI), (DI = gI(MI, PI.infoBits)) < xI && (uI = PI, xI = DI)
```

#### 22. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1253-L1544` → after: `L545-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L545-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L545-L561) · [Before (L1253-L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L1253-L1544)

```diff
-           }), FD("giftCardExitPrompt:neverAgain")]
-         }), (0, BD.jsx)(jD.S, {
-           className: "GiftCardExitPromptCancel",
-           onClick: JD,
-           children: FD("general:cancel")
-         })]
-       })
-     }
- 
-     function SD(DD) {
-       const JD = (0, rD.n)(),
-         FD = (0, kD.useRef)(null);
-       (0, kD.useEffect)((() => {
-         var kD, sD;
-         if (DD) return void(FD.current = (0, hD.g)());
-         const dD = FD.current;
- ... (276 more removed lines; see GitHub link above)
+             return xI <= 3 ? uI : void 0
+           }(II);
+           if (!JI) return null;
+           var iI = function(II) {
+             for (var JI = 0, iI = 0; iI <= 8; iI++) 6 !== iI && (JI = wI(II.get(iI, 8), JI));
+             for (var pI = 7; pI >= 0; pI--) 6 !== pI && (JI = wI(II.get(8, pI), JI));
+             var rI = II.height,
+               mI = 0;
+             for (pI = rI - 1; pI >= rI - 7; pI--) mI = wI(II.get(8, pI), mI);
+             for (iI = rI - 8; iI < rI; iI++) mI = wI(II.get(iI, 8), mI);
+             for (var EI = 1 / 0, uI = null, xI = 0, kI = MI; xI < kI.length; xI++) {
+               var eI = kI[xI],
+                 PI = eI.bits,
+                 DI = eI.formatInfo;
+               if (PI === JI || PI === mI) return DI;
+               var LI = gI(JI, PI);
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1546-L1716` → after: `L563-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L563-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L563-L582) · [Before (L1546-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L1546-L1716)

```diff
-           })]
-         }, DD.pack.packageId))), zD && (0, yD.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, yD.jsx)(dD.e, {
-             level: 2,
-             as: "span",
-             className: "NewPlayerDealLimit",
-             children: tD("newPlayerDeal:limit")
-           })
-         })]
-       })
-     }
-   },
-   38931: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => tD
- ... (155 more removed lines; see GitHub link above)
+             return EI <= 3 ? uI : null
+           }(II);
+           if (!iI) return null;
+           var pI = function(II, JI, iI) {
+             var pI = JI.errorCorrectionLevels[iI],
+               rI = [],
+               mI = 0;
+             if (pI.ecBlocks.forEach((function(II) {
+                 for (var JI = 0; JI < II.numBlocks; JI++) rI.push({
+                   numDataCodewords: II.dataCodewordsPerBlock,
+                   codewords: []
+                 }), mI += II.dataCodewordsPerBlock + pI.ecCodewordsPerBlock
+               })), II.length < mI) return null;
+             II = II.slice(0, mI);
+             for (var EI = pI.ecBlocks[0].dataCodewordsPerBlock, gI = 0; gI < EI; gI++)
+               for (var wI = 0, MI = rI; wI < MI.length; wI++) MI[wI].codewords.push(II.shift());
+ ... (4 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1718-L1747` → after: `L584-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L584-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L584-L601) · [Before (L1718-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L1718-L1747)

```diff
-           }(UD), null, "newPlayerDeal", {
-             followPending: !1
-           }).then((DD => {
-             ! function(DD, JD, FD) {
-               const sD = (0, GD.e)(JD);
-               switch (DD.kind) {
-                 case "completed":
-                   nD(sD, FD);
-                   break;
-                 case "pending":
-                 case "blocked":
-                   fD.followForPage(DD.intentId, (() => {
-                     hD.premiumCurrencyWalletStore.refresh(), nD(sD, FD)
-                   }));
-                   break;
-                 case "unknownPackage":
- ... (14 more removed lines; see GitHub link above)
+             for (; II.length > 0;)
+               for (var kI = 0, eI = rI; kI < eI.length; kI++) eI[kI].codewords.push(II.shift());
+             return rI
+           }(xI(II, JI, iI), JI, iI.errorCorrectionLevel);
+           if (!pI) return null;
+           for (var uI = pI.reduce((function(II, JI) {
+               return II + JI.numDataCodewords
+             }), 0), kI = new Uint8ClampedArray(uI), eI = 0, PI = 0, DI = pI; PI < DI.length; PI++) {
+             var LI = DI[PI],
+               XI = mI.decode(LI.codewords, LI.codewords.length - LI.numDataCodewords);
+             if (!XI) return null;
+             for (var HI = 0; HI < LI.numDataCodewords; HI++) kI[eI++] = XI[HI]
+           }
+           try {
+             return rI.decode(kI, JI.versionNumber)
+           } catch (qI) {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L1749-L2195` → after: `L603-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L603-L609) · [Before (L1749-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L1749-L2195)

```diff
-       }
-     }
-   },
-   38991: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => PD
-     });
-     FD(38993);
-     var kD = FD(1447),
-       sD = FD(6867),
-       UD = FD(1875),
-       xD = FD(1385),
-       dD = FD(1319),
-       uD = FD.n(dD),
-       pD = FD(1530),
-       zD = FD(1788),
- ... (431 more removed lines; see GitHub link above)
+         JI.decode = function(II) {
+           if (null == II) return null;
+           var JI = kI(II);
+           if (JI) return JI;
+           for (var iI = 0; iI < II.width; iI++)
+             for (var pI = iI + 1; pI < II.height; pI++) II.get(iI, pI) !== II.get(pI, iI) && (II.set(iI, pI, !II.get(iI, pI)), II.set(pI, iI, !II.get(pI, iI)));
+           return kI(II)
```

#### 26. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2197-L2201` → after: `L611-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L611-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L611-L656) · [Before (L2197-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2197-L2201)

```diff
-       });
-       const jD = [...FD.topPacks].sort(((DD, JD) => DD.places - JD.places));
-       for (const {
-           pack: kD,
-           places: xD
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI, rI, mI = iI(7),
+           EI = iI(8);
+ 
+         function gI(II, JI) {
+           for (var iI = [], pI = "", rI = [10, 12, 14][JI], mI = II.readBits(rI); mI >= 3;) {
+             if ((MI = II.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
+             var EI = Math.floor(MI / 100),
+               gI = Math.floor(MI / 10) % 10,
+               wI = MI % 10;
+             iI.push(48 + EI, 48 + gI, 48 + wI), pI += EI.toString() + gI.toString() + wI.toString(), mI -= 3
+           }
+           if (2 === mI) {
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2706-L2722` → after: `L659-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L659-L673) · [Before (L2706-L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2706-L2722)

```diff
-     function qD(DD, JD) {
-       if (null !== DD && "site" !== DD) return JD("disableChat" === DD ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
-     }
-     const ID = (0, kD.memo)((function(DD) {
-       let {
-         inGame: JD
-       } = DD;
-       const {
-         t: FD,
-         selectedLanguage: kD
-       } = (0, sD.I)(), {
-         clientEscMenuOptions: rD,
-         showDebugOverlay: GD,
-         isTouchScreen: BD
-       } = (0, UD.p)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), LD = (0, eD.n)("hideCoordinates"), ID = (0, jD.h)();
-       let cD = "settingsMenu:showCoordinates",
- ... (1 more removed lines; see GitHub link above)
+         function uI(II, JI) {
+           for (var iI = [], pI = "", rI = [8, 16, 16][JI], mI = II.readBits(rI), EI = 0; EI < mI; EI++) {
+             var gI = II.readBits(8);
+             iI.push(gI)
+           }
+           try {
+             pI += decodeURIComponent(iI.map((function(II) {
+               return "%" + ("0" + II.toString(16)).substr(-2)
+             })).join(""))
+           } catch (wI) {}
+           return {
+             bytes: iI,
+             text: pI
+           }
+         }
```

#### 28. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2724-L2786` → after: `L675-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L675-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L675-L679) · [Before (L2724-L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2724-L2786)

```diff
-       function ZD(DD) {
-         const JD = new Intl.DisplayNames([DD], {
-           type: "language"
-         }).of(DD);
-         return JD.charAt(0).toUpperCase() + JD.slice(1)
-       }
-       return LD && (cD = "settingsMenu:showCoordinatesHidden", CD = "settingsMenu:showChunkCoordinatesHidden"), (0, SD.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [(0, SD.jsx)(fD, {}), JD && xD.featureFlags.canUseInviteLinks && (0, SD.jsxs)("div", {
-           className: "SettingBox",
-           children: [(0, SD.jsx)("div", {
-             className: "SettingsMenuInviteHeader",
-             children: FD("settingsMenu:inviteLink")
-           }), (0, SD.jsx)(dD.d, {})]
-         }), (0, SD.jsxs)("div", {
-           className: "SettingBox",
- ... (47 more removed lines; see GitHub link above)
+         function xI(II, JI) {
+           for (var iI = [], pI = "", rI = [8, 10, 12][JI], mI = II.readBits(rI), gI = 0; gI < mI; gI++) {
+             var wI = II.readBits(13),
+               MI = Math.floor(wI / 192) << 8 | wI % 192;
+             MI += MI < 7936 ? 33088 : 49472, iI.push(MI >> 8, 255 & MI), pI += String.fromCharCode(EI.shiftJISTable[MI])
```

#### 29. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2788-L2804` → after: `L681-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L681-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L681-L712) · [Before (L2788-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2788-L2804)

```diff
-         }), (0, SD.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, SD.jsx)(tD.d, {
-             label: FD(cD),
-             checked: rD.showCoordinates,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showCoordinates: DD
-               })
-             },
-             disabled: LD
-           }), (0, SD.jsx)(tD.d, {
-             label: FD(CD),
-             checked: rD.showChunkCoordinates,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
- ... (1 more removed lines; see GitHub link above)
+           return {
+             bytes: iI,
+             text: pI
+           }
+         }
+         JI.decode = function(II, JI) {
+           for (var iI, EI, wI, kI, eI = new mI.BitStream(II), PI = JI <= 9 ? 0 : JI <= 26 ? 1 : 2, DI = {
+               text: "",
+               bytes: [],
+               chunks: [],
+               version: JI
+             }; eI.available() >= 4;) {
+             var LI = eI.readBits(4);
+             if (LI === rI.Terminator) return DI;
+             if (LI === rI.ECI) 0 === eI.readBits(1) ? DI.chunks.push({
+               type: pI.ECI,
+ ... (16 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2806-L2813` → after: `L714-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L714-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L714-L718) · [Before (L2806-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2806-L2813)

```diff
-             },
-             disabled: LD
-           }), (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showFps"),
-             checked: rD.showFPS,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showFPS: DD
+             } else if (LI === rI.Alphanumeric) {
+               var HI = MI(eI, PI);
+               DI.text += HI.text, (EI = DI.bytes).push.apply(EI, HI.bytes), DI.chunks.push({
+                 type: pI.Alphanumeric,
+                 text: HI.text
```

#### 31. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2815-L2821` → after: `L720-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L720-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L720-L725) · [Before (L2815-L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2815-L2821)

```diff
-             }
-           }), "site" !== ID && (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showChat"),
-             checked: null === ID && rD.showChat,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showChat: DD
+             } else if (LI === rI.Byte) {
+               var qI = uI(eI, PI);
+               DI.text += qI.text, (wI = DI.bytes).push.apply(wI, qI.bytes), DI.chunks.push({
+                 type: pI.Byte,
+                 bytes: qI.bytes,
+                 text: qI.text
```

#### 32. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2823-L2831` → after: `L727-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L727-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L727-L732) · [Before (L2823-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2823-L2831)

```diff
-             },
-             disabled: null !== ID,
-             note: qD(ID, FD)
-           }), (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showDebugOverlay"),
-             checked: GD,
-             onClick: DD => {
-               UD.e.set({
-                 showDebugOverlay: DD
+             } else if (LI === rI.Kanji) {
+               var hI = xI(eI, PI);
+               DI.text += hI.text, (kI = DI.bytes).push.apply(kI, hI.bytes), DI.chunks.push({
+                 type: pI.Kanji,
+                 bytes: hI.bytes,
+                 text: hI.text
```

#### 33. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2834-L2840` → after: `L735-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L735-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L735-L753) · [Before (L2834-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2834-L2840)

```diff
-           }), (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showNewItemIndicator"),
-             checked: rD.showNewItemIndicator,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showNewItemIndicator: DD
-               })
+           }
+           if (0 === eI.available() || 0 === eI.readBits(eI.available())) return DI
+         }
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = function() {
+           function II(II) {
+             this.byteOffset = 0, this.bitOffset = 0, this.bytes = II
+           }
+           return II.prototype.readBits = function(II) {
+             if (II < 1 || II > 32 || II > this.available()) throw new Error("Cannot read " + II.toString() + " bits");
+             var JI = 0;
+             if (this.bitOffset > 0) {
+               var iI = 8 - this.bitOffset,
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2842-L5174` → after: `L755-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L755-L758) · [Before (L2842-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L2842-L5174)

```diff
-           }), (0, SD.jsx)(tD.d, {
-             label: FD("settingsMenu:showTeamSymbols"),
-             checked: rD.showTeamSymbols,
-             onClick: DD => {
-               UD.e.setClientEscMenuOptions({
-                 showTeamSymbols: DD
-               })
-             },
-             circleInfoText: FD("settingsMenu:showTeamSymbolsInfo")
-           })]
-         })]
-       })
-     }))
-   },
-   38551: (DD, JD, FD) => {
-     FD.d(JD, {
- ... (2317 more removed lines; see GitHub link above)
+             if (II > 0) {
+               for (; II >= 8;) JI = JI << 8 | 255 & this.bytes[this.byteOffset], this.byteOffset++, II -= 8;
+               var mI;
+               if (II > 0) rI = 255 >> (mI = 8 - II) << mI, JI = JI << II | (this.bytes[this.byteOffset] & rI) >> mI, this.bitOffset += II
```

#### 35. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L5176-L5994` → after: `L760-L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L760-L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L760-L7806) · [Before (L5176-L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L5176-L5994)

```diff
-           }, DD.key)))
-         }) : uD ? (0, qD.jsx)(kJ, {
-           entry: uD
-         }) : (0, qD.jsx)(JJ, {
-           count: 3
-         })
-       })
-     }
- 
-     function xF() {
-       var DD;
-       const {
-         t: JD
-       } = (0, YD.I)(), FD = cJ(), kD = eJ(null === (DD = FD.shopInfo[FD.categoryKey]) || void 0 === DD ? void 0 : DD.items, "myOrder");
-       return 0 === kD.length ? (0, qD.jsx)("div", {
-         className: "SmpScreen",
- ... (803 more removed lines; see GitHub link above)
+             return JI
+           }, II.prototype.available = function() {
+             return 8 * (this.bytes.length - this.byteOffset) - this.bitOffset
+           }, II
+         }();
+         JI.BitStream = pI
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         }), JI.shiftJISTable = {
+           32: 32,
+           33: 33,
+           34: 34,
+           35: 35,
+           36: 36,
+           37: 37,
+ ... (7031 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L5996-L6377` → after: `L7808-L7819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR7808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L7808-L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L7808-L7819) · [Before (L5996-L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L5996-L6377)

```diff
-       }), [pD]), (0, qD.jsxs)("div", {
-         className: "BedwarsQuickBuyEditBar",
-         children: [(0, qD.jsx)("span", {
-           className: "BedwarsQuickBuyEditLabel",
-           children: uD("bedwarsShop:editing")
-         }), (0, qD.jsxs)(kD.e, {
-           level: 2,
-           surface: "sunken",
-           as: "span",
-           className: UD()("BedwarsQuickBuyEditCount", {
-             BedwarsQuickBuyEditCountFull: JD >= FD
-           }),
-           title: uD("bedwarsShop:pinnedCount", {
-             pinned: JD,
-             max: FD
-           }),
- ... (366 more removed lines; see GitHub link above)
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         });
+         var pI = iI(1),
+           rI = iI(2);
+         JI.decode = function(II, JI) {
+           var iI = new Uint8ClampedArray(II.length);
+           iI.set(II);
+           for (var mI = new pI.default(285, 256, 0), EI = new rI.default(mI, iI), gI = new Uint8ClampedArray(JI), wI = !1, MI = 0; MI < JI; MI++) {
+             var uI = EI.evaluateAt(mI.exp(MI + mI.generatorBase));
+             gI[gI.length - 1 - MI] = uI, 0 !== uI && (wI = !0)
```

#### 37. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6379-L6426` → after: `L7821-L7823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR7821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L7821-L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L7821-L7823) · [Before (L6379-L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L6379-L6426)

```diff
-         }
-       }(((DD, JD, FD) => {
-         var kD;
-         const sD = null === (kD = document.elementFromPoint(JD, FD)) || void 0 === kD ? void 0 : kD.closest("[data-qb-slot]"),
-           UD = sD ? Math.min(Number(sD.dataset.qbSlot), xD.length - 1) : -1; - 1 !== UD && xD[UD] !== DD && dD(gF(xD, DD, UD))
-       })), BD = JD[FD].items;
-       if (FD !== sD.categoryKey) return (0, qD.jsx)("div", {
-         className: "BedwarsShopGrid",
-         children: (0, oF.G)(BD).map((DD => {
-           var JD;
-           const FD = BD[DD],
-             kD = null === (JD = FD.bedwars) || void 0 === JD ? void 0 : JD.pin,
-             sD = void 0 !== kD && xD.includes(kD);
-           return (0, qD.jsx)(Fk, {
-             itemKey: DD,
-             item: FD,
- ... (32 more removed lines; see GitHub link above)
+           if (!wI) return iI;
+           var xI = new rI.default(mI, gI),
+             kI = function(II, JI, iI, pI) {
```

#### 38. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6428-L6433` → after: `L7825-L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR7825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L7825-L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L7825-L7860) · [Before (L6428-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L6428-L6433)

```diff
-               const sD = null === (FD = UD[DD].bedwars) || void 0 === FD ? void 0 : FD.pin;
-               void 0 === sD || JD.has(sD) || JD.set(sD, {
-                 categoryKey: kD,
-                 itemKey: DD
-               })
-             }
+               JI.degree() < iI.degree() && (JI = (rI = [iI, JI])[0], iI = rI[1]);
+               for (var mI = JI, EI = iI, gI = II.zero, wI = II.one; EI.degree() >= pI / 2;) {
+                 var MI = mI,
+                   uI = gI;
+                 if (gI = wI, (mI = EI).isZero()) return null;
+                 EI = MI;
+                 for (var xI = II.zero, kI = mI.getCoefficient(mI.degree()), eI = II.inverse(kI); EI.degree() >= mI.degree() && !EI.isZero();) {
+                   var PI = EI.degree() - mI.degree(),
+                     DI = II.multiply(EI.getCoefficient(EI.degree()), eI);
+                   xI = xI.addOrSubtract(II.buildMonomial(PI, DI)), EI = EI.addOrSubtract(mI.multiplyByMonomial(PI, DI))
+                 }
+                 if (wI = xI.multiplyPoly(gI).addOrSubtract(uI), EI.degree() >= mI.degree()) return null
+               }
+               var LI = wI.getCoefficient(0);
+               if (0 === LI) return null;
+               var XI = II.inverse(LI);
+ ... (20 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6760-L6848` → after: `L7864-L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L7864-L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L7864-L7895) · [Before (L6760-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L6760-L6848)

```diff
-       }), [JD]);
-       return (0, qD.jsx)("div", {
-         ref: FD,
-         className: "BedwarsShopScrollbar",
-         onPointerDown: DD => {
-           const FD = JD.current,
-             kD = sD.current;
-           if (!FD || !kD || DD.target !== DD.currentTarget) return;
-           const UD = DD.clientY < kD.getBoundingClientRect().top;
-           FD.scrollBy({
-             top: (UD ? -1 : 1) * FD.clientHeight * .8,
-             behavior: "smooth"
-           })
-         },
-         "aria-hidden": !0,
-         children: (0, qD.jsx)(kD.e, {
- ... (73 more removed lines; see GitHub link above)
+       }, function(II, JI, iI) {
+         Object.defineProperty(JI, "__esModule", {
+           value: !0
+         }), JI.VERSIONS = [{
+           infoBits: null,
+           versionNumber: 1,
+           alignmentPatternCenters: [],
+           errorCorrectionLevels: [{
+             ecCodewordsPerBlock: 7,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 19
+             }]
+           }, {
+             ecCodewordsPerBlock: 10,
+             ecBlocks: [{
+ ... (16 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6850` → after: `L7897-L7924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L7897-L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L7897-L7924) · [Before (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L6850)

```diff
-           scale: "1.12"
+           infoBits: null,
+           versionNumber: 2,
+           alignmentPatternCenters: [6, 18],
+           errorCorrectionLevels: [{
+             ecCodewordsPerBlock: 10,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 34
+             }]
+           }, {
+             ecCodewordsPerBlock: 16,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 28
+             }]
+           }, {
+ ... (12 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L6852` → after: `L7926-L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L7926-L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/chunks/js/279.js#L7926-L7953) · [Before (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/chunks/js/279.js#L6852)

```diff
-           scale: "1"
+           infoBits: null,
+           versionNumber: 3,
+           alignmentPatternCenters: [6, 22],
+           errorCorrectionLevels: [{
+             ecCodewordsPerBlock: 15,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 55
+             }]
+           }, {
+             ecCodewordsPerBlock: 26,
+             ecBlocks: [{
+               numBlocks: 1,
+               dataCodewordsPerBlock: 44
+             }]
+           }, {
+ ... (12 more added lines; see GitHub link above)
```
