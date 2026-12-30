# Changed — Bundle Modifications Report (Part 115 / 135)

- **Updated at**: `2026-12-30T20:51 JST`
- **Part**: `115 / 135` (**414** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 114](part-114.md) · [Part 116 →](part-116.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playGameSources.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/playGameSources.js` (382 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c)

#### 6. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L36)

```diff
-             const ww = `${Ww} ${Sw} ${Kw}`,
+             const mm = `${Pm} ${Lm} ${xm}`,
```

#### 7. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L50)

```diff
-       return Kw.push(...ow.values()), Kw.sort(((ww, dw) => ww.z0 - dw.z0 || ww.x0 - dw.x0)).map((ww => `x${vw(ww.x0,ww.x1)} z${vw(ww.z0,ww.z1)} ${ww.name}`))
+       return xm.push(...Am.values()), xm.sort(((mm, Hm) => mm.z0 - Hm.z0 || mm.x0 - Hm.x0)).map((mm => `x${Dm(mm.x0,mm.x1)} z${Dm(mm.z0,mm.z1)} ${mm.name}`))
```

#### 8. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L57-L58` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L57-L58) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L57-L58)

```diff
-         Cw = [`The chunk from ${ww.join(" ")} to ${Ww.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
-       null !== Kw && Cw.push(`The player's feet are at ${Kw.map(Math.floor).join(" ")}, ${Sw?"in this chunk":"outside this chunk"}.`);
+         Fm = [`The chunk from ${mm.join(" ")} to ${Pm.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+       null !== xm && Fm.push(`The player's feet are at ${xm.map(Math.floor).join(" ")}, ${Lm?"in this chunk":"outside this chunk"}.`);
```

#### 9. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L63)

```diff
-         (null === ow || void 0 === ow ? void 0 : ow.boxes) === Kw ? ow.to = sw : Hw.push({
+         (null === Am || void 0 === Am ? void 0 : Am.boxes) === xm ? Am.to = dm : hm.push({
```

#### 10. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L73)

```diff
-         const ww = `y${vw(sw.from,sw.to)}: ${sw.boxes}`;
+         const mm = `y${Dm(dm.from,dm.to)}: ${dm.boxes}`;
```

#### 11. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L75)

```diff
-           Cw.push(`Cut short: the layers from y${sw.from} up aren't shown, as there are too many blocks.`);
+           Fm.push(`Cut short: the layers from y${dm.from} up aren't shown, as there are too many blocks.`);
```

#### 12. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L83)

```diff
-   13565: (ww, dw, xw) => {
+   13670: (mm, Hm, Um) => {
```

#### 13. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L85)

```diff
-       b: () => Kw
+       d: () => xm
```

#### 14. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L90)

```diff
-       return !sw.c.get("isTouchScreen") && null !== document.pointerLockElement
+       return !dm.d.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 15. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L93)

```diff
-   43146: (ww, dw, xw) => {
+   43442: (mm, Hm, Um) => {
```

#### 16. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L95-L97)

```diff
-       b: () => vw,
-       d: () => ow,
-       f: () => Kw
+       e: () => Dm,
+       i: () => Am,
+       k: () => xm
```

#### 17. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L115)

```diff
-   13484: (ww, dw, xw) => {
+   13597: (mm, Hm, Um) => {
```

#### 18. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L121-L122` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L119-L122) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L121-L122)

```diff
-       l: () => Sw,
-       p: () => Hw
+       k: () => Dm,
+       n: () => Pm,
+       o: () => Lm,
+       r: () => hm
```

#### 19. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L125)

```diff
-       Kw = xw(2849);
+       xm = Um(2727);
```

#### 20. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L129)

```diff
-       return null !== (ww = null === (dw = Kw.c.get("_spectatorHud")) || void 0 === dw ? void 0 : dw.watchingId) && void 0 !== ww ? ww : null
+       return null !== (mm = null === (Hm = xm.c.get("_spectatorHud")) || void 0 === Hm ? void 0 : Hm.watchingId) && void 0 !== mm ? mm : null
```

#### 21. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L138)

```diff
-       return null !== (null !== (ww = Kw.c.get("_spectatorHud")) && void 0 !== ww ? ww : null)
+       return null !== (null !== (mm = xm.c.get("_spectatorHud")) && void 0 !== mm ? mm : null)
```

#### 22. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L149)

```diff
-         xw = [(0, sw.q)("yourAttackHit", dw), (0, sw.q)("damagedByOtherPlayer", dw), (0, sw.q)("localGunHitmarker", ww)];
+         Um = [(0, dm.p)("yourAttackHit", Hm), (0, dm.p)("damagedByOtherPlayer", Hm), (0, dm.p)("localGunHitmarker", mm)];
```

#### 23. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L158)

```diff
-       return null === xw ? dw(ww) : `${ww}` === `${xw}`
+       return null === Um ? Hm(mm) : `${mm}` === `${Um}`
```

#### 24. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L169)

```diff
-   42284: (ww, dw, xw) => {
+   42515: (mm, Hm, Um) => {
```

#### 25. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L171-L172` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L171-L172) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L171-L172)

```diff
-       e: () => Ow,
-       g: () => vw
+       c: () => Bm,
+       f: () => Dm
```

#### 26. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L174)

```diff
-     var sw = xw(6871);
+     var dm = Um(6904);
```

#### 27. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L179)

```diff
-       return ow ??= xw.e(309).then((() => xw(42112))).then((ww => {
+       return Am ??= Um.e(309).then((() => Um(42346))).then((mm => {
```

#### 28. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L187)

```diff
-             ow = (0, sw.t)(dw);
+             Am = (0, dm.x)(Hm);
```

#### 29. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L191)

```diff
-             for (const Ow of xw.split(sw.r)) Kw.add(Ow);
+             for (const Bm of Um.split(dm.q)) xm.add(Bm);
```

#### 30. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L193)

```diff
-         }(dw.split(sw.r), xw, ow)
+         }(Hm.split(dm.q), Um, Am)
```

#### 31. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L204)

```diff
-   8500: (ww, dw, xw) => {
+   8550: (mm, Hm, Um) => {
```

#### 32. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L206-L207` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L206-L207) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L206-L207)

```diff
-       c: () => Iw,
-       f: () => Mw
+       e: () => pm,
+       g: () => Im
```

#### 33. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L209)

```diff
-     var sw = xw(1825),
+     var dm = Um(1731),
```

#### 34. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L211-L216` → after: `L211-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L211-L216) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L211-L216)

```diff
-     var ow = xw(161);
-     var vw = xw(476);
-     var Ow = xw(4964),
-       Ww = xw(8507),
-       Sw = xw(8531),
-       Cw = xw(8301);
+     var Am = Um(151);
+     var Dm = Um(469);
+     var Bm = Um(4938),
+       Pm = Um(8555),
+       Lm = Um(8582),
+       Fm = Um(8343);
```

#### 35. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L227)

```diff
-         if (!vw) throw console.error(`No QTE implementation registered for type: ${dw}`), new Error(`No QTE implementation registered for type: ${dw}`);
+         if (!Dm) throw console.error(`No QTE implementation registered for type: ${Hm}`), new Error(`No QTE implementation registered for type: ${Hm}`);
```

#### 36. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L233)

```diff
-         this.mouseSub = Kw.m.subscribe("QTEMouseState", (ww => {
+         this.mouseSub = xm.l.subscribe("QTEMouseState", (mm => {
```

#### 37. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L238)

```diff
-         })), this.stopInputActions = (0, Sw.i)((ww => {
+         })), this.stopInputActions = (0, Lm.f)((mm => {
```

#### 38. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L240)

```diff
-         })), this.tickSub = Kw.m.subscribe("noaTick", (ww => {
+         })), this.tickSub = xm.l.subscribe("noaTick", (mm => {
```

#### 39. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L245)

```diff
-           this.isCompleted || this.implementation.handleTick(Ow.r / 1e3)
+           this.isCompleted || this.implementation.handleTick(Bm.s / 1e3)
```

#### 40. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L250)

```diff
-         this.mouseSub && (Kw.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ww = this.stopInputActions) || void 0 === ww || ww.call(this), this.stopInputActions = null, null === (dw = this.stopShellTicks) || void 0 === dw || dw.call(this), this.stopShellTicks = nu … [truncated]
+         this.mouseSub && (xm.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (mm = this.stopInputActions) || void 0 === mm || mm.call(this), this.stopInputActions = null, null === (Hm = this.stopShellTicks) || void 0 === Hm || Hm.call(this), this.stopShellTicks = nu … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L262)

```diff
-     const Dw = new sw.b,
+     const km = new dm.e,
```

#### 42. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L269)

```diff
-           this.resolveRequest = dw, this.tearDownNotification = xw, this.progress = 0, this.kK = void 0, this.QK = void 0, this.RK = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           this.resolveRequest = Hm, this.tearDownNotification = Um, this.progress = 0, this.jx = void 0, this.Zx = void 0, this.Cx = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
```

#### 43. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L271)

```diff
-           this.kK = null !== (sw = Ow.kK) && void 0 !== sw ? sw : .075, this.QK = null !== (Kw = Ow.QK) && void 0 !== Kw ? Kw : 1, this.progress = null !== (ow = Ow.lK) && void 0 !== ow ? ow : 30, this.RK = null !== (vw = Ow.RK) && void 0 !== vw && vw, this.parameters = Ow
+           this.jx = null !== (dm = Bm.jx) && void 0 !== dm ? dm : .075, this.Zx = null !== (xm = Bm.Zx) && void 0 !== xm ? xm : 1, this.progress = null !== (Am = Bm.Xx) && void 0 !== Am ? Am : 30, this.Cx = null !== (Dm = Bm.Cx) && void 0 !== Dm && Dm, this.parameters = Bm
```

#### 44. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L274)

```diff
-           ww && !this.isCompleted && (this.clickCount++, this.progress += this.QK, this.progress >= 100 && this.complete(!0))
+           mm && !this.isCompleted && (this.clickCount++, this.progress += this.Zx, this.progress >= 100 && this.complete(!0))
```

#### 45. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L278)

```diff
-             if (this.progress -= this.kK, this.RK && this.progress <= 0) this.complete(!1);
+             if (this.progress -= this.jx, this.Cx && this.progress <= 0) this.complete(!1);
```

#### 46. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L303)

```diff
-           this.resolveRequest = dw, this.tearDownNotification = xw, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ww, this.timeWindowMs = null !== (sw = this.parameters.GK) && void … [truncated]
+           this.resolveRequest = Hm, this.tearDownNotification = Um, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = mm, this.timeWindowMs = null !== (dm = this.parameters.zx) && void … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L324)

```diff
-               GK: this.timeWindowMs
+               zx: this.timeWindowMs
```

#### 48. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L340-L341` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L340-L341) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L340-L341)

```diff
-             BK: ow.d.clamp(Kw.BK, .05, 1)
-           }, this.progress = null !== (sw = Kw.lK) && void 0 !== sw ? sw : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+             Sx: Am.d.clamp(xm.Sx, .05, 1)
+           }, this.progress = null !== (dm = xm.Xx) && void 0 !== dm ? dm : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 49. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L352)

```diff
-           this.moverPosition += ww * this.parameters.LK * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+           this.moverPosition += mm * this.parameters.gx * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
```

#### 50. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L358)

```diff
-           const ww = ow.d.clamp(1 - .7 * this.parameters.gK, 0, 1.4);
+           const mm = Am.d.clamp(1 - .7 * this.parameters.yx, 0, 1.4);
```

#### 51. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L362-L363` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L362-L363) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L362-L363)

```diff
-           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.wo : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = ow.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
-           const ww = this.parameters.BK / 2,
+           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.Ex : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = Am.d.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
+           const mm = this.parameters.Sx / 2,
```

#### 52. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L369)

```diff
-           const ww = this.parameters.BK / 2;
+           const mm = this.parameters.Sx / 2;
```

#### 53. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L373)

```diff
-           this.isMoverInCatchZone() ? this.progress += this.parameters.xo * ww : this.progress -= this.parameters.Ko * ww, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.RK && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
+           this.isMoverInCatchZone() ? this.progress += this.parameters.Vx * mm : this.progress -= this.parameters.Wx * mm, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.Cx && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L384)

```diff
-               BK: this.parameters.BK,
+               Sx: this.parameters.Sx,
```

#### 55. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L399` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L399) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L399)

```diff
-           this.resolveRequest = dw, this.tearDownNotification = xw, this.startTime = void 0, this.speed = void 0, this.vo = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           this.resolveRequest = Hm, this.tearDownNotification = Um, this.startTime = void 0, this.speed = void 0, this.Gx = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
```

#### 56. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L403-L405` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L403-L405) · [Before (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L403-L405)

```diff
-             speed: null !== (sw = Sw.speed) && void 0 !== sw ? sw : .5,
-             vo: ow.d.clamp(Sw.vo, .05, 1),
-             label: null !== (Kw = Sw.label) && void 0 !== Kw ? Kw : [{
+             speed: null !== (dm = Lm.speed) && void 0 !== dm ? dm : .5,
+             Gx: Am.d.clamp(Lm.Gx, .05, 1),
+             label: null !== (xm = Lm.label) && void 0 !== xm ? xm : [{
```

#### 57. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L408-L411` → after: `L408-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L408-L411) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L408-L411)

```diff
-             icon: null !== (vw = Sw.icon) && void 0 !== vw ? vw : null,
-             scale: null !== (Ow = Sw.scale) && void 0 !== Ow ? Ow : 1,
-             rotation: null !== (Ww = Sw.rotation) && void 0 !== Ww ? Ww : 0
-           }, this.speed = this.parameters.speed, this.vo = this.parameters.vo, this.startTime = Date.now()
+             icon: null !== (Dm = Lm.icon) && void 0 !== Dm ? Dm : null,
+             scale: null !== (Bm = Lm.scale) && void 0 !== Bm ? Bm : 1,
+             rotation: null !== (Pm = Lm.rotation) && void 0 !== Pm ? Pm : 0
+           }, this.speed = this.parameters.speed, this.Gx = this.parameters.Gx, this.startTime = Date.now()
```

#### 58. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L416)

```diff
-             const ww = Math.abs(this.markerPosition - .5) <= this.vo / 2;
+             const mm = Math.abs(this.markerPosition - .5) <= this.Gx / 2;
```

#### 59. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L425)

```diff
-           this.markerPosition = ww <= .5 ? 2 * ww : 2 - 2 * ww
+           this.markerPosition = mm <= .5 ? 2 * mm : 2 - 2 * mm
```

#### 60. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L451-L452` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L451-L452) · [Before (L451-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L451-L452)

```diff
-           if (dw <= this.parameters.Ho && dw >= -this.parameters.Ho) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Wo) return void this.complete(!0)
+           if (Hm <= this.parameters.mA && Hm >= -this.parameters.mA) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Yx) return void this.complete(!0)
```

#### 61. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L457) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L457)

```diff
-           this.misses++, this.lastClickResult = !1, !(0, vw.J)(this.parameters.bo) && this.misses > this.parameters.bo ? this.complete(!1) : this.shrinkStartTime = Date.now()
+           this.misses++, this.lastClickResult = !1, !(0, Dm.L)(this.parameters.HA) && this.misses > this.parameters.HA ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 62. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L461` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L461) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L461)

```diff
-           this.getOuterCircleProgress() < -this.parameters.Ho && this.handleMiss()
+           this.getOuterCircleProgress() < -this.parameters.mA && this.handleMiss()
```

#### 63. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L464)

```diff
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.Co
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.ix
```

#### 64. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L476)

```diff
-               Wo: this.parameters.Wo,
+               Yx: this.parameters.Yx,
```

#### 65. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L490)

```diff
-       (0, Cw.j)(Ow.v.Qte, tw ? Ow.v.Qte : 0), tw ? Kw.m.Mb("qteStateUpdated", tw.getState()) : Kw.m.Mb("qteStateUpdated", {
+       (0, Fm.j)(Bm.z.Qte, lm ? Bm.z.Qte : 0), lm ? xm.l.Oh("qteStateUpdated", lm.getState()) : xm.l.Oh("qteStateUpdated", {
```

#### 66. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L557)

```diff
-   13918: (ww, dw, xw) => {
+   14027: (mm, Hm, Um) => {
```

#### 67. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L559)

```diff
-       e: () => ow
+       c: () => Am
```

#### 68. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L565)

```diff
-       return sw ??= Promise.all([xw.e(312), xw.e(1)]).then((() => xw(45021))).then((ww => (Kw = ww, ww)), (ww => {
+       return dm ??= Promise.all([Um.e(312), Um.e(1)]).then((() => Um(45298))).then((mm => (xm = mm, mm)), (mm => {
```

#### 69. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L570)

```diff
-   13472: (ww, dw, xw) => {
+   13592: (mm, Hm, Um) => {
```

#### 70. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L572)

```diff
-       e: () => Kw
+       c: () => xm
```

#### 71. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L574) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L574)

```diff
-     var sw = xw(1622);
+     var dm = Um(1520);
```

#### 72. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L579)

```diff
-         const xw = (0, sw.b)();
+         const Um = (0, dm.c)();
```

#### 73. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L589)

```diff
-   44845: (ww, dw, xw) => {
+   45124: (mm, Hm, Um) => {
```

#### 74. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L594-L600` → after: `L594-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L594-L600) · [Before (L594-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L594-L600)

```diff
-     var sw = xw(2826),
-       Kw = xw(43340),
-       ow = xw(8507),
-       vw = xw(42468),
-       Ow = xw(44821),
-       Ww = xw(5004),
-       Sw = xw(2849);
+     var dm = Um(2704),
+       xm = Um(43633),
+       Am = Um(8555),
+       Dm = Um(42722),
+       Bm = Um(45104),
+       Pm = Um(4980),
+       Lm = Um(2727);
```

#### 75. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L603)

```diff
-       return (0, Ww.e)(Sw.c.get("_spectatorHud"), ww, Sw.c.get(ww))
+       return (0, Pm.d)(Lm.c.get("_spectatorHud"), mm, Lm.c.get(mm))
```

#### 76. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L606) · [Before (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L606)

```diff
-       bw = xw(2864);
+       bm = Um(2739);
```

#### 77. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L610-L613` → after: `L610-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L610-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L610-L613) · [Before (L610-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L610-L613)

```diff
-           health: null !== (ww = Cw("_health")) && void 0 !== ww ? ww : null,
-           maxHealth: null !== (dw = Cw("_totalMaxHealth")) && void 0 !== dw ? dw : null,
-           shield: null !== (xw = Cw("_shield")) && void 0 !== xw ? xw : null,
-           maxShield: null !== (sw = Cw("maxShield")) && void 0 !== sw ? sw : null
+           health: null !== (mm = Fm("_health")) && void 0 !== mm ? mm : null,
+           maxHealth: null !== (Hm = Fm("_totalMaxHealth")) && void 0 !== Hm ? Hm : null,
+           shield: null !== (Um = Fm("_shield")) && void 0 !== Um ? Um : null,
+           maxShield: null !== (dm = Fm("maxShield")) && void 0 !== dm ? dm : null
```

#### 78. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L615)

```diff
-       }), [], (0, bw.j)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
+       }), [], (0, bm.k)("_health", "_totalMaxHealth", "_shield", "maxShield", "_spectatorHud")),
```

#### 79. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L635-L637` → after: `L635-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L635-L637) · [Before (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L635-L637)

```diff
-       return null !== (ww = Cw("_aura")) && void 0 !== ww ? ww : null
-     }), [], (0, bw.j)("_aura", "_spectatorHud"));
-     const Mw = (0, bw.d)("chatRemoved");
+       return null !== (mm = Fm("_aura")) && void 0 !== mm ? mm : null
+     }), [], (0, bm.k)("_aura", "_spectatorHud"));
+     const Im = (0, bm.c)("chatRemoved");
```

#### 80. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L651)

```diff
-         translationKey: `touchKeys:${ww}`
+         translationKey: `touchKeys:${mm}`
```

#### 81. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L663-L670` → after: `L663-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L663-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L663-L670) · [Before (L663-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L663-L670)

```diff
-     var Nw = xw(8527),
-       Pw = xw(8524),
-       yw = xw(44478),
-       Ew = xw(44498),
-       fw = xw(44852),
-       Jw = xw(44487);
-     (0, Jw.l)(Nw.Wc.Chat, (ww => {
-       if (ww.payloadKind !== Pw.Cc.Msgpack) return;
+     var Mm = Um(8576),
+       Km = Um(8570),
+       Qm = Um(44766),
+       qm = Um(44790),
+       cm = Um(45128),
+       Xm = Um(44779);
+     (0, Xm.h)(Mm.Nc.Chat, (mm => {
+       if (mm.payloadKind !== Km.xc.Msgpack) return;
```

#### 82. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L682-L683` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L682-L683) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L682-L683)

```diff
-           serverChatMsgId: null !== dw && void 0 !== dw ? dw : void 0,
-           worldCodeLineId: null !== xw && void 0 !== xw ? xw : void 0,
+           serverChatMsgId: null !== Hm && void 0 !== Hm ? Hm : void 0,
+           worldCodeLineId: null !== Um && void 0 !== Um ? Um : void 0,
```

#### 83. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L687)

```diff
-           worldCodeOutput: null !== vw && void 0 !== vw ? vw : void 0
+           worldCodeOutput: null !== Dm && void 0 !== Dm ? Dm : void 0
```

#### 84. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L689-L692` → after: `L689-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L689-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L689-L692) · [Before (L689-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L689-L692)

```diff
-       }((0, yw.c)(ww.payload));
-       null !== dw && Hw.m.Mb("chat", dw, !0)
-     })), (0, Jw.l)(Nw.Wc.ChatRemoved, (ww => {
-       if (ww.payloadKind === Pw.Cc.Msgpack) {
+       }((0, Qm.d)(mm.payload));
+       null !== Hm && hm.l.Oh("chat", Hm, !0)
+     })), (0, Xm.h)(Mm.Nc.ChatRemoved, (mm => {
+       if (mm.payloadKind === Km.xc.Msgpack) {
```

#### 85. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L695-L696` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L695-L696) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L695-L696)

```diff
-         } = (0, yw.c)(ww.payload);
-         Hw.m.Mb("chatRemoved", dw, !0)
+         } = (0, Qm.d)(mm.payload);
+         hm.l.Oh("chatRemoved", Hm, !0)
```

#### 86. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L704-L706` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L704-L706) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L704-L706)

```diff
-           name: null !== (dw = fw.g.getName(ww)) && void 0 !== dw ? dw : null,
-           local: (0, Ew.c)() === ww,
-           profileEffect: null !== (xw = null === (sw = (0, fw.h)(ww)) || void 0 === sw ? void 0 : sw.profileEffect) && void 0 !== xw ? xw : null
+           name: null !== (Hm = cm.d.getName(mm)) && void 0 !== Hm ? Hm : null,
+           local: (0, qm.g)() === mm,
+           profileEffect: null !== (Um = null === (dm = (0, cm.h)(mm)) || void 0 === dm ? void 0 : dm.profileEffect) && void 0 !== Um ? Um : null
```

#### 87. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L709) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L709)

```diff
-         watch: ww => (0, Hw.q)("chat", (dw => {
+         watch: mm => (0, hm.p)("chat", (Hm => {
```

#### 88. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L719-L720` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L719-L720) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L719-L720)

```diff
-             serverChatMsgId: null !== xw && void 0 !== xw ? xw : null,
-             worldCodeLineId: null !== sw && void 0 !== sw ? sw : null,
+             serverChatMsgId: null !== Um && void 0 !== Um ? Um : null,
+             worldCodeLineId: null !== dm && void 0 !== dm ? dm : null,
```

#### 89. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L734)

```diff
-           yO: sw,
+           BB: dm,
```

#### 90. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L737)

```diff
-         return null !== (dw = null === (xw = (0, vw.i)()) || void 0 === xw ? void 0 : xw.clientApi.sendChat(sw, Kw)) && void 0 !== dw && dw
+         return null !== (Hm = null === (Um = (0, Dm.h)()) || void 0 === Um ? void 0 : Um.clientApi.sendChat(dm, xm)) && void 0 !== Hm && Hm
```

#### 91. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L740-L742` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L740-L742) · [Before (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L740-L742)

```diff
-     var iw = xw(952),
-       aw = xw(44435),
-       Aw = xw(2792);
+     var Cm = Um(911),
+       nm = Um(44727),
+       om = Um(2658);
```

#### 92. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L747)

```diff
-           const xw = (0, vw.i)();
+           const Um = (0, Dm.h)();
```

#### 93. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L750` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L750) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L750)

```diff
-           if (0 !== (aw.u.playerFlags(sw.apiView, 0) & aw.Td.Crouching)) return !1;
+           if (0 !== (nm.x.playerFlags(dm.apiView, 0) & nm.sd.Crouching)) return !1;
```

#### 94. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L756-L757` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L756-L757) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L756-L757)

```diff
-               return (0, Aw.o)(ww, dw) < xw
-             }(jw, ww, null !== (dw = Sw.c.get("blockReach")) && void 0 !== dw ? dw : iw.f.uD)
+               return (0, om.j)(mm, Hm) < Um
+             }(zm, mm, null !== (Hm = Lm.c.get("blockReach")) && void 0 !== Hm ? Hm : Cm.h.Ik)
```

#### 95. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L763)

```diff
-           null === (dw = (0, vw.i)()) || void 0 === dw || dw.clickCodeBlock(ww)
+           null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.clickCodeBlock(mm)
```

#### 96. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L766-L768) · [Before (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L766-L768)

```diff
-     var uw = xw(44455),
-       rw = xw(44855),
-       lw = xw(156);
+     var Tm = Um(44745),
+       em = Um(45136),
+       Sm = Um(144);
```

#### 97. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L770-L773` → after: `L770-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L770-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L770-L773) · [Before (L770-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L770-L773)

```diff
-     var Qw = xw(8500),
-       Rw = xw(44466),
-       zw = xw(44449),
-       ew = xw(44471);
+     var gm = Um(8550),
+       ym = Um(44753),
+       Em = Um(44736),
+       Vm = Um(44758);
```

#### 98. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L780)

```diff
-         if ("Cs" === ww) {
+         if ("YU" === mm) {
```

#### 99. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L785` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L785) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L785)

```diff
-           } = xw.Cs, ow = Object.keys(ww)[0], vw = ww[ow];
+           } = Um.YU, Am = Object.keys(mm)[0], Dm = mm[Am];
```

#### 100. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L798` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L798) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L798)

```diff
-         return null !== (dw = null === (xw = (0, vw.i)()) || void 0 === xw ? void 0 : xw.renderFrame.projectWorldPosToScreenPos(ww)) && void 0 !== dw ? dw : {
+         return null !== (Hm = null === (Um = (0, Dm.h)()) || void 0 === Um ? void 0 : Um.renderFrame.projectWorldPosToScreenPos(mm)) && void 0 !== Hm ? Hm : {
```

#### 101. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L807-L815` → after: `L807-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L807-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L807-L815) · [Before (L807-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L807-L815)

```diff
-       Zw || (Zw = !0, (0, Jw.l)(Nw.Wc.ProgressBarUpdate, (ww => {
-         const dw = (0, ew.f)(ww);
-         (0, ew.b)(dw) && Hw.m.Mb("progressBarUpdate", dw, !0)
-       })), (0, Jw.l)(Rw.t, (ww => {
-         const dw = (0, ew.d)(Rw.t, ww);
-         dw && Hw.m.Mb("middleScreenBarInitiate", {
-           duration: dw.Bv,
-           Lv: dw.Lv,
-           horizBarRemOffset: dw.gv
+       fm || (fm = !0, (0, Xm.h)(Mm.Nc.ProgressBarUpdate, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         (0, Vm.e)(Hm) && hm.l.Oh("progressBarUpdate", Hm, !0)
+       })), (0, Xm.h)(ym.z, (mm => {
+         const Hm = (0, Vm.i)(ym.z, mm);
+         Hm && hm.l.Oh("middleScreenBarInitiate", {
+           duration: Hm.oD,
+           zD: Hm.zD,
+           horizBarRemOffset: Hm.JD
```

#### 102. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L817-L820` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L817-L820) · [Before (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L817-L820)

```diff
-       })), (0, Jw.l)(Nw.Wc.RemoveMiddleScreenBar, (() => {
-         Hw.m.Mb("middleScreenBarRemove")
-       })), (0, Jw.l)(Rw.ab, (ww => {
-         const dw = (0, ew.d)(Rw.ab, ww);
+       })), (0, Xm.h)(Mm.Nc.RemoveMiddleScreenBar, (() => {
+         hm.l.Oh("middleScreenBarRemove")
+       })), (0, Xm.h)(ym._, (mm => {
+         const Hm = (0, Vm.i)(ym._, mm);
```

#### 103. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L823-L825` → after: `L823-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L823-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L823-L825) · [Before (L823-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L823-L825)

```diff
-           const ww = dw.Wv ? null === (xw = (0, vw.i)()) || void 0 === xw ? void 0 : xw.renderFrame.projectDirectionToScreenPos(dw.Wv) : void 0;
-           Hw.m.Mb("sendHitmarker", {
-             Ov: dw.Ov,
+           const mm = Hm.rA ? null === (Um = (0, Dm.h)()) || void 0 === Um ? void 0 : Um.renderFrame.projectDirectionToScreenPos(Hm.rA) : void 0;
+           hm.l.Oh("sendHitmarker", {
+             SA: Hm.SA,
```

#### 104. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L829-L830` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L829-L830) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L829-L830)

```diff
-       })), (0, Jw.l)(Rw.db, (ww => {
-         const dw = (0, ew.d)(Rw.db, ww);
+       })), (0, Xm.h)(ym.gb, (mm => {
+         const Hm = (0, Vm.i)(ym.gb, mm);
```

#### 105. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L836-L837` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L836-L837) · [Before (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L836-L837)

```diff
-             aK: Kw,
-             jK: ow
+             Ix: xm,
+             Mx: Am
```

#### 106. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L839` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L839) · [Before (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L839)

```diff
-           Hw.m.Mb("setDirectionArrow", {
+           hm.l.Oh("setDirectionArrow", {
```

#### 107. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L844)

```diff
-             jK: ow
+             Mx: Am
```

#### 108. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L847-L849` → after: `L847-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L847-L849) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L847-L849)

```diff
-       })), (0, Jw.l)(Rw.d, (ww => {
-         const dw = (0, ew.d)(Rw.d, ww);
-         dw && Hw.m.Mb("clearDirectionArrow", {
+       })), (0, Xm.h)(ym.g, (mm => {
+         const Hm = (0, Vm.i)(ym.g, mm);
+         Hm && hm.l.Oh("clearDirectionArrow", {
```

#### 109. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L852-L857` → after: `L852-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L852-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L852-L857) · [Before (L852-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L852-L857)

```diff
-       })), (0, Jw.l)(Rw.m, (ww => {
-         const dw = (0, ew.d)(Rw.m, ww);
-         dw && Hw.m.Mb("flyingMiddleMessage", {
-           content: Gw(dw.Ss),
-           bs: dw.bs,
-           Ds: dw.Ds
+       })), (0, Xm.h)(ym.p, (mm => {
+         const Hm = (0, Vm.i)(ym.p, mm);
+         Hm && hm.l.Oh("flyingMiddleMessage", {
+           content: Wm(Hm.wU),
+           Hd: Hm.Hd,
+           Ud: Hm.Ud
```

#### 110. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L859-L860` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L859-L860) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L859-L860)

```diff
-       })), (0, Jw.l)(Nw.Wc.WorldVariation, (ww => {
-         const dw = (0, ew.f)(ww);
+       })), (0, Xm.h)(Mm.Nc.WorldVariation, (mm => {
+         const Hm = (0, Vm.m)(mm);
```

#### 111. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L862-L863` → after: `L862-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L862-L863) · [Before (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L862-L863)

```diff
-           const ww = dw === lw.f ? null : {
-             message: `Currently loaded as variation: ${dw}`,
+           const mm = Hm === Sm.e ? null : {
+             message: `Currently loaded as variation: ${Hm}`,
```

#### 112. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L866` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L866) · [Before (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L866)

```diff
-           Hw.m.Mb("showPermanentBottomMessage", ww, !0)
+           hm.l.Oh("showPermanentBottomMessage", mm, !0)
```

#### 113. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L868-L869` → after: `L868-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L868-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L868-L869) · [Before (L868-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L868-L869)

```diff
-       })), (0, Jw.l)(Rw.H, (ww => {
-         const dw = (0, ew.d)(Rw.H, ww);
+       })), (0, Xm.h)(ym.H, (mm => {
+         const Hm = (0, Vm.i)(ym.H, mm);
```

#### 114. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L884)

```diff
-           Qw.c.queueQTE(ww, xw, Kw).getResult().then((dw => {
+           gm.e.queueQTE(mm, Um, xm).getResult().then((Hm => {
```

#### 115. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L886) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L886)

```diff
-             "boolean" === typeof dw && (null === (xw = (0, vw.i)()) || void 0 === xw || xw.send(zw.e.QteResponse, {
+             "boolean" === typeof Hm && (null === (Um = (0, Dm.h)()) || void 0 === Um || Um.send(Em.c.QteResponse, {
```

#### 116. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L891-L901` → after: `L891-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L891-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L891-L901) · [Before (L891-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L891-L901)

```diff
-         }(dw.id, dw.hK)
-       })), (0, Jw.l)(Rw.S, (ww => {
-         const dw = (0, ew.d)(Rw.S, ww);
-         "number" === typeof dw && Qw.c.cancelQTE(dw)
-       })), (0, Jw.h)((() => {
-         Qw.c.reset()
-       })), (0, Jw.j)((() => {
-         Qw.c.reset()
-       })), (0, Jw.l)(Nw.Wc.EditItemCraftingRecipes, (ww => {
-         const dw = (0, ew.f)(ww);
-         (0, ew.b)(dw) && Hw.m.Mb("craftingRecipesEdited", {
+         }(Hm.id, Hm.Kx)
+       })), (0, Xm.h)(ym.U, (mm => {
+         const Hm = (0, Vm.i)(ym.U, mm);
+         "number" === typeof Hm && gm.e.cancelQTE(Hm)
+       })), (0, Xm.e)((() => {
+         gm.e.reset()
+       })), (0, Xm.g)((() => {
+         gm.e.reset()
+       })), (0, Xm.h)(Mm.Nc.EditItemCraftingRecipes, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         (0, Vm.e)(Hm) && hm.l.Oh("craftingRecipesEdited", {
```

#### 117. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L905-L908` → after: `L905-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L905-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L905-L908) · [Before (L905-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L905-L908)

```diff
-       })), (0, Jw.l)(Rw.Q, (ww => {
-         const dw = (0, ew.d)(Rw.Q, ww);
-         dw && Hw.m.Mb("craftingRecipesEdited", {
-           itemName: dw.Cw,
+       })), (0, Xm.h)(ym.T, (mm => {
+         const Hm = (0, Vm.i)(ym.T, mm);
+         Hm && hm.l.Oh("craftingRecipesEdited", {
+           itemName: Hm.Lm,
```

#### 118. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L929)

```diff
-       return aw.u.playerFlags(ww.api.apiView, 0)
+       return nm.x.playerFlags(mm.api.apiView, 0)
```

#### 119. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L932-L934` → after: `L932-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L932-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L932-L934) · [Before (L932-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L932-L934)

```diff
-         freeCamera: (0, Ew.b)((ww => () => {
-           const dw = ww.isSessionLive && 0 !== (gw(ww) & aw.Td.FreeCamMoves),
-             xw = ww.freeCameraAllowed() && null === Bw.c.get("scriptedCameraFacing");
+         freeCamera: (0, qm.d)((mm => () => {
+           const Hm = mm.isSessionLive && 0 !== (im(mm) & nm.sd.FreeCamMoves),
+             Um = mm.freeCameraAllowed() && null === wm.d.get("scriptedCameraFacing");
```

#### 120. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L941` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L941) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L941)

```diff
-           null === (dw = (0, vw.i)()) || void 0 === dw || dw.setFreeCameraMovesFly(ww)
+           null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.setFreeCameraMovesFly(mm)
```

#### 121. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L946-L947` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L946-L947) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L946-L947)

```diff
-           const ww = (0, vw.i)();
-           return null !== ww && void 0 !== ww && ww.isSessionLive && ww.renderFrame.hasView && 0 !== (gw(ww) & aw.Td.FreeCam) ? ww.renderFrame.cameraPosition : null
+           const mm = (0, Dm.h)();
+           return null !== mm && void 0 !== mm && mm.isSessionLive && mm.renderFrame.hasView && 0 !== (im(mm) & nm.sd.FreeCam) ? mm.renderFrame.cameraPosition : null
```

#### 122. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L950)

```diff
-     var sd = xw(2805);
+     var dH = Um(2672);
```

#### 123. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L955)

```diff
-       const ww = (0, vw.i)();
+       const mm = (0, Dm.h)();
```

#### 124. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L957` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L957) · [Before (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L957)

```diff
-       const dw = 0 !== (aw.u.playerFlags(ww.api.apiView, 0) & aw.Td.FreeCam);
+       const Hm = 0 !== (nm.x.playerFlags(mm.api.apiView, 0) & nm.sd.FreeCam);
```

#### 125. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L960-L962` → after: `L960-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L960-L962) · [Before (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L960-L962)

```diff
-         const sw = (0, sd.l)(null !== (dw = null === (xw = sd.v.toggleFreeCam) || void 0 === xw ? void 0 : xw[0]) && void 0 !== dw ? dw : null);
-         Hw.m.Mb("showBottomMessage", {
-           message: `Free Camera ${ww?"Enabled":"Disabled"}${sw?` - Press ${sw} to toggle`:""}`,
+         const dm = (0, dH.m)(null !== (Hm = null === (Um = dH.A.toggleFreeCam) || void 0 === Um ? void 0 : Um[0]) && void 0 !== Hm ? Hm : null);
+         hm.l.Oh("showBottomMessage", {
+           message: `Free Camera ${mm?"Enabled":"Disabled"}${dm?` - Press ${dm} to toggle`:""}`,
```

#### 126. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L968-L971` → after: `L968-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L968-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L968-L971) · [Before (L968-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L968-L971)

```diff
-     var Od = xw(161),
-       Wd = xw(10386);
-     var Sd = xw(44864),
-       Cd = xw(44493);
+     var BH = Um(151),
+       PH = Um(10461);
+     var LH = Um(45153),
+       FH = Um(44785);
```

#### 127. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L982` → after: `L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L982) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L982)

```diff
-         label: null !== (dw = (0, Sd.b)(ww, "interactionPrompt")) && void 0 !== dw ? dw : null
+         label: null !== (Hm = (0, LH.b)(mm, "interactionPrompt")) && void 0 !== Hm ? Hm : null
```

#### 128. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L986` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L986) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L986)

```diff
-       [aw.zc.Open, {
+       [nm.rc.Open, {
```

#### 129. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L989` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L989) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L989)

```diff
-       [aw.zc.Close, {
+       [nm.rc.Close, {
```

#### 130. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L992)

```diff
-       [aw.zc.Milk, {
+       [nm.rc.Milk, {
```

#### 131. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L995` → after: `L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L995) · [Before (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L995)

```diff
-       [aw.zc.Shear, {
+       [nm.rc.Shear, {
```

#### 132. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L998)

```diff
-       [aw.zc.Tame, {
+       [nm.rc.Tame, {
```

#### 133. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1001) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1001)

```diff
-       [aw.zc.Feed, {
+       [nm.rc.Feed, {
```

#### 134. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1004) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1004)

```diff
-       [aw.zc.Ride, {
+       [nm.rc.Ride, {
```

#### 135. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1010` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1010) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1010)

```diff
-         this.target = Hd, this.eW = aw.qd, this.optionName = null, this.pickaxe = new nw
+         this.target = hH, this.XP = nm.Sc, this.optionName = null, this.pickaxe = new Nm
```

#### 136. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1014-L1016` → after: `L1014-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1014-L1016) · [Before (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1014-L1016)

```diff
-         const xw = aw.u.targetBlockId(ww.api.apiView, 0);
-         xw !== this.eW && (this.eW = xw, this.optionName = xw === aw.qd ? null : `${ww.tables.getMetaInfo(xw).rootName}CrosshairText`);
-         const sw = null === this.optionName ? null : null !== (dw = ww.tables.getClientOption(this.optionName)) && void 0 !== dw ? dw : null;
+         const Um = nm.x.targetBlockId(mm.api.apiView, 0);
+         Um !== this.XP && (this.XP = Um, this.optionName = Um === nm.Sc ? null : `${mm.tables.getMetaInfo(Um).rootName}CrosshairText`);
+         const dm = null === this.optionName ? null : null !== (Hm = mm.tables.getClientOption(this.optionName)) && void 0 !== Hm ? Hm : null;
```

#### 137. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1019)

```diff
-           if (0 === (aw.u.playerFlags(ww.api.apiView, 0) & aw.Td.Breaking) || dw === aw.qd || 0 === dw) return null;
+           if (0 === (nm.x.playerFlags(mm.api.apiView, 0) & nm.sd.Breaking) || Hm === nm.Sc || 0 === Hm) return null;
```

#### 138. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1026-L1027` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1026-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1026-L1027) · [Before (L1026-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1026-L1027)

```diff
-             Ww = null !== (sw = ow.getItemStat(vw, "harvestLevel")) && void 0 !== sw ? sw : 0;
-           return (0, Od.kc)({
+             Pm = null !== (dm = Am.getItemStat(Dm, "harvestLevel")) && void 0 !== dm ? dm : 0;
+           return (0, BH.nc)({
```

#### 139. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1033)

```diff
-           }) && null !== (Kw = Wd.h[Ww]) && void 0 !== Kw ? Kw : null
+           }) && null !== (xm = PH.f[Pm]) && void 0 !== xm ? xm : null
```

#### 140. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1038)

```diff
-           return xw === aw.zc.Entity ? md(ww.promptEntity) : xw === aw.zc.TameWith ? {
+           return Um === nm.rc.Entity ? aH(mm.promptEntity) : Um === nm.rc.TameWith ? {
```

#### 141. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1044) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1044)

```diff
-           } : null !== (dw = Dd.get(xw)) && void 0 !== dw ? dw : null;
+           } : null !== (Hm = kH.get(Um)) && void 0 !== Hm ? Hm : null;
```

#### 142. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1047) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1047)

```diff
-         return this.target = (0, bw.m)(this.target, {
+         return this.target = (0, bm.n)(this.target, {
```

#### 143. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1058)

```diff
-           return null !== (ww = null === (dw = td) || void 0 === dw ? void 0 : dw.target) && void 0 !== ww ? ww : Hd
+           return null !== (mm = null === (Hm = lH) || void 0 === Hm ? void 0 : Hm.target) && void 0 !== mm ? mm : hH
```

#### 144. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1062) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1062)

```diff
-           const xw = (0, Ew.g)((xw => {
+           const Um = (0, qm.h)((Um => {
```

#### 145. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1102-L1105` → after: `L1102-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1102-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1102-L1105) · [Before (L1102-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1102-L1105)

```diff
-         hotbar: Cd.d.states.hotbar,
-         heldItemAim: Cd.d.states.heldItemAim,
-         crouching: (0, Ew.b)((ww => function(ww) {
-           const dw = () => 0 !== (aw.u.playerFlags(ww.apiView, 0) & aw.Td.Crouching);
+         hotbar: FH.e.states.hotbar,
+         heldItemAim: FH.e.states.heldItemAim,
+         crouching: (0, qm.d)((mm => function(mm) {
+           const Hm = () => 0 !== (nm.x.playerFlags(mm.apiView, 0) & nm.sd.Crouching);
```

#### 146. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1117-L1119` → after: `L1117-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1117-L1119) · [Before (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1117-L1119)

```diff
-         flight: (0, Ew.b)((ww => () => function(ww) {
-           const dw = aw.u.playerFlags(ww.apiView, 0);
-           return Yw(0 !== (dw & aw.Td.CanFly), 0 !== (dw & aw.Td.Flying))
+         flight: (0, qm.d)((mm => () => function(mm) {
+           const Hm = nm.x.playerFlags(mm.apiView, 0);
+           return Rm(0 !== (Hm & nm.sd.CanFly), 0 !== (Hm & nm.sd.Flying))
```

#### 147. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1121)

```diff
-         gliderBoostFuel: (0, Ew.b)((ww => () => aw.u.gliderBoostFuel(ww.api.apiView, 0)), 0, (ww => (0, ow.v)(ww))),
+         gliderBoostFuel: (0, qm.d)((mm => () => nm.x.gliderBoostFuel(mm.api.apiView, 0)), 0, (mm => (0, Am.v)(mm))),
```

#### 148. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1125-L1127` → after: `L1125-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1125-L1127) · [Before (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1125-L1127)

```diff
-         hotbarSlotRequested: Cd.d.events.hotbarSlotRequested,
-         hotbarScrolled: Cd.d.events.hotbarScrolled,
-         numberKeyPressed: Cd.d.events.numberKeyPressed,
+         hotbarSlotRequested: FH.e.events.hotbarSlotRequested,
+         hotbarScrolled: FH.e.events.hotbarScrolled,
+         numberKeyPressed: FH.e.events.numberKeyPressed,
```

#### 149. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1129` → after: `L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1129) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1129)

```diff
-           watch: ww => (0, Hw.q)("shotPlayer", (dw => {
+           watch: mm => (0, hm.p)("shotPlayer", (Hm => {
```

#### 150. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1146)

```diff
-         selectHotbarSlot: Cd.d.commands.selectHotbarSlot,
+         selectHotbarSlot: FH.e.commands.selectHotbarSlot,
```

#### 151. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1154` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1154) · [Before (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1154)

```diff
-           const sw = (0, vw.i)(),
+           const dm = (0, Dm.h)(),
```

#### 152. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1158-L1159` → after: `L1158-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1158-L1159) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1158-L1159)

```diff
-             Ow = 0 !== (aw.u.playerFlags(ow, 0) & aw.Td.Breaking);
-           return Md.read(performance.now(), Ow, aw.u.momentumFrac(ow, 0))
+             Bm = 0 !== (nm.x.playerFlags(Am, 0) & nm.sd.Breaking);
+           return NH.read(performance.now(), Bm, nm.x.momentumFrac(Am, 0))
```

#### 153. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1162` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1162) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1162)

```diff
-     var yd = xw(44441);
+     var qH = Um(44729);
```

#### 154. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1166` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1166) · [Before (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1166)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.LobbyManage, ww)
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.LobbyManage, mm)
```

#### 155. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1169-L1174` → after: `L1169-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1169-L1174) · [Before (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1169-L1174)

```diff
-     var fd = xw(821),
-       Jd = xw(42768),
-       pd = xw(13565),
-       Td = xw(2303),
-       Ud = xw(4964),
-       Ad = xw(8531);
+     var vH = Um(793),
+       XH = Um(43050),
+       tH = Um(13670),
+       jH = Um(2179),
+       ZH = Um(4938),
+       CH = Um(8582);
```

#### 156. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1182) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1182)

```diff
-       "inGame" !== Bw.c.get("gameState") || (0, Td.q)() || Hw.m.Mb("ctrlCrouchWithoutFullscreen")
+       "inGame" !== wm.d.get("gameState") || (0, jH.o)() || hm.l.Oh("ctrlCrouchWithoutFullscreen")
```

#### 157. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1188)

```diff
-             ud && (ud = !1, Hw.m.Mb("requestEmoteWheelHoldOpen"))
+             JH && (JH = !1, hm.l.Oh("requestEmoteWheelHoldOpen"))
```

#### 158. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1192` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1192) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1192)

```diff
-           Hw.m.Mb("toggleFullCoordinateOverlay")
+           hm.l.Oh("toggleFullCoordinateOverlay")
```

#### 159. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1195` → after: `L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1195) · [Before (L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1195)

```diff
-           (0, Jd.e)() || Hw.m.Mb("YKeyPressed")
+           (0, XH.c)() || hm.l.Oh("YKeyPressed")
```

#### 160. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1198) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1198)

```diff
-           (0, Jd.e)() || Hw.m.Mb("XKeyPressed")
+           (0, XH.c)() || hm.l.Oh("XKeyPressed")
```

#### 161. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1202-L1203` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1202-L1203) · [Before (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1202-L1203)

```diff
-           Hw.m.Mb("mouseState", {
-             DS: fd.b.DownFirePrimary,
+           hm.l.Oh("mouseState", {
+             YP: vH.d.DownFirePrimary,
```

#### 162. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1208-L1209` → after: `L1208-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1208-L1209) · [Before (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1208-L1209)

```diff
-           Hw.m.Mb("mouseState", {
-             DS: fd.b.DownFireSecondary,
+           hm.l.Oh("mouseState", {
+             YP: vH.d.DownFireSecondary,
```

#### 163. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1214-L1215` → after: `L1214-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1214-L1215) · [Before (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1214-L1215)

```diff
-           Hw.m.Mb("mouseState", {
-             DS: fd.b.TouchDownLong,
+           hm.l.Oh("mouseState", {
+             YP: vH.d.TouchDownLong,
```

#### 164. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1222` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1222) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1222)

```diff
-           hd(!1), ud ? (ud = !1, (0, pd.b)() || Hw.m.Mb("requestEmoteWheelHoldOpen")) : Hw.m.Mb("requestEmoteWheelHoldRelease")
+           oH(!1), JH ? (JH = !1, (0, tH.d)() || hm.l.Oh("requestEmoteWheelHoldOpen")) : hm.l.Oh("requestEmoteWheelHoldRelease")
```

#### 165. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1226-L1227` → after: `L1226-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1226-L1227) · [Before (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1226-L1227)

```diff
-           Hw.m.Mb("mouseState", {
-             DS: fd.b.UpFirePrimary,
+           hm.l.Oh("mouseState", {
+             YP: vH.d.UpFirePrimary,
```

#### 166. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1232-L1233` → after: `L1232-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1232-L1233) · [Before (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1232-L1233)

```diff
-           Hw.m.Mb("mouseState", {
-             DS: fd.b.UpFireSecondary,
+           hm.l.Oh("mouseState", {
+             YP: vH.d.UpFireSecondary,
```

#### 167. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1238-L1239` → after: `L1238-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1238-L1239) · [Before (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1238-L1239)

```diff
-           Hw.m.Mb("mouseState", {
-             DS: fd.b.UpFirePrimary,
+           hm.l.Oh("mouseState", {
+             YP: vH.d.UpFirePrimary,
```

#### 168. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1247-L1248` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1247-L1248) · [Before (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1247-L1248)

```diff
-       kd || (kd = !0, (0, Ad.i)((ww => {
-         if ((0, Kw.c)()) return;
+       eH || (eH = !0, (0, CH.f)((mm => {
+         if ((0, xm.e)()) return;
```

#### 169. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1259-L1267` → after: `L1259-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1259-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1259-L1267) · [Before (L1259-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1259-L1267)

```diff
-     var Rd = xw(486),
-       zd = xw(1417),
-       ed = xw(106),
-       Gd = xw(5041),
-       Fd = xw(30),
-       Zd = xw(44639),
-       Xd = xw(44872),
-       Bd = xw(1847),
-       Ld = xw(4982);
+     var rH = Um(483),
+       gH = Um(1321),
+       yH = Um(92),
+       EH = Um(5004),
+       VH = Um(25),
+       WH = Um(44914),
+       OH = Um(45162),
+       fH = Um(1762),
+       GH = Um(4959);
```

#### 170. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1272` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1272) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1272)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.CodeCollab, (0, zw.p)(ww), (0, Ld.i)(ww))
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.CodeCollab, (0, Em.n)(mm), (0, GH.e)(mm))
```

#### 171. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1275-L1276` → after: `L1275-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1275-L1276) · [Before (L1275-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1275-L1276)

```diff
-     var dx = xw(5056),
-       xx = xw(13472);
+     var iH = Um(5021),
+       mU = Um(13592);
```

#### 172. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1282` → after: `L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1282) · [Before (L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1282)

```diff
-       return "inGame" === Bw.c.get("gameState") && !(0, Jd.e)()
+       return "inGame" === wm.d.get("gameState") && !(0, XH.c)()
```

#### 173. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1286` → after: `L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1286) · [Before (L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1286)

```diff
-           (0, Td.H)(ww, "inventory", (0, yd.m)())
+           (0, jH.K)(mm, "inventory", (0, qH.i)())
```

#### 174. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1289` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1289) · [Before (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1289)

```diff
-           sx && vx() && (0, Td.M)(ww, Rd.r.SHOP, !sx.shopIsEmpty(Sw.c.get("shopInfo")))
+           HU && xU() && (0, jH.R)(mm, rH.q.SHOP, !HU.shopIsEmpty(Lm.c.get("shopInfo")))
```

#### 175. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1293` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1293) · [Before (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1293)

```diff
-           vx() && (0, Td.Q)(ww, (0, dx.e)({
+           xU() && (0, jH.T)(mm, (0, iH.b)({
```

#### 176. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1296)

```diff
-           }), null !== (dw = null === (xw = sx) || void 0 === xw ? void 0 : xw.getClientGameLeaderboardKey()) && void 0 !== dw ? dw : null)
+           }), null !== (Hm = null === (Um = HU) || void 0 === Um ? void 0 : Um.getClientGameLeaderboardKey()) && void 0 !== Hm ? Hm : null)
```

#### 177. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1301` → after: `L1301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1301) · [Before (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1301)

```diff
-           xw ? (0, Td.T)(ww, !0, xw) : (0, Td.H)(ww, "retentionFeatures", !(!Sw.c.get("_tasks") && !Sw.c.get("_availableLeaderboards")))
+           Um ? (0, jH.V)(mm, !0, Um) : (0, jH.K)(mm, "retentionFeatures", !(!Lm.c.get("_tasks") && !Lm.c.get("_availableLeaderboards")))
```

#### 178. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1303` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1303) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1303)

```diff
-         OpenInviteLink: Gd.d,
+         OpenInviteLink: EH.g,
```

#### 179. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1306)

```diff
-             const dw = (0, vw.i)(),
+             const Hm = (0, Dm.h)(),
```

#### 180. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1308-L1310` → after: `L1308-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1308-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1308-L1310) · [Before (L1308-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1308-L1310)

```diff
-               sw = xw ? xw.yI(xw.localId) : null;
-             (0, Td.X)(ww, null !== sw && (0, Ld.e)((0, Bd.e)()), (() => {
-               (0, Ld.o)(sw, "key")
+               dm = Um ? Um.zN(Um.localId) : null;
+             (0, jH.Z)(mm, null !== dm && (0, GH.d)((0, fH.b)()), (() => {
+               (0, GH.j)(dm, "key")
```

#### 181. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1315` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1315) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1315)

```diff
-           Hw.m.Mb("showUi", !1)
+           hm.l.Oh("showUi", !1)
```

#### 182. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1320) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1320)

```diff
-           Hw.m.Mb("showUi", !0)
+           hm.l.Oh("showUi", !0)
```

#### 183. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1325)

```diff
-       Kx || (Kx = !0, xw.e(232).then((() => xw(65546))).then((ww => {
+       UU || (UU = !0, Um.e(232).then((() => Um(65997))).then((mm => {
```

#### 184. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1329-L1331` → after: `L1329-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1329-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1329-L1331) · [Before (L1329-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1329-L1331)

```diff
-       })), (0, Zd.z)((ww => {
-         ww || !(0, Zd.f)() || (0, ed.isMobile)() || !Fd.k.getItem("disableFullscreen") || (0, Td.q)() || (zd.f.openEscMenu(), (0, Xd.k)())
-       })), (0, Ad.i)((ww => {
+       })), (0, WH.K)((mm => {
+         mm || !(0, WH.h)() || (0, yH.isMobile)() || !VH.f.getItem("disableFullscreen") || (0, jH.o)() || (gH.d.openEscMenu(), (0, OH.i)())
+       })), (0, CH.f)((mm => {
```

#### 185. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1338` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1338) · [Before (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1338)

```diff
-         (0, Kw.c)() || (xw ? null === (ow = Ox[dw]) || void 0 === ow || ow.call(Ox, function(ww) {
+         (0, xm.e)() || (Um ? null === (Am = AU[Hm]) || void 0 === Am || Am.call(AU, function(mm) {
```

#### 186. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1343` → after: `L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1343) · [Before (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1343)

```diff
-               event: (0, xx.e)("inputAction")
+               event: (0, mU.c)("inputAction")
```

#### 187. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1370` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1370) · [Before (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1370)

```diff
-     Hw.m.subscribe("clientTaskProgress", (ww => {
+     hm.l.subscribe("clientTaskProgress", (mm => {
```

#### 188. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1373-L1379` → after: `L1373-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1373-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1373-L1379) · [Before (L1373-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1373-L1379)

```diff
-     var Hx = xw(801),
-       bx = xw(122),
-       mx = xw(1838),
-       Dx = xw(2125),
-       Yx = xw(42750);
-     var tx = xw(1897),
-       cx = xw(1631);
+     var LU = Um(780),
+       FU = Um(115),
+       hU = Um(1748),
+       bU = Um(1997),
+       aU = Um(43027);
+     var kU = Um(1814),
+       RU = Um(1526);
```

#### 189. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1383` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1383) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1383)

```diff
-       Hw.m.Mb("clearUiRequests");
+       hm.l.Oh("clearUiRequests");
```

#### 190. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1390) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1390)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.CompleteTask, (0, zw.q)(ww))
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.CompleteTask, (0, Em.p)(mm))
```

#### 191. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1398-L1400` → after: `L1398-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1398-L1400) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1398-L1400)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.GeneralCookieSet, (0, zw.A)({
-           gW: xw,
-           wS: sw
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.GeneralCookieSet, (0, Em.B)({
+           zP: Um,
+           JP: dm
```

#### 192. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1405` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1405) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1405)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.AchievementRequest, (0, zw.f)(JSON.stringify(ww)))
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.AchievementRequest, (0, Em.f)(JSON.stringify(mm)))
```

#### 193. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1413-L1416` → after: `L1413-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1413-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1413-L1416) · [Before (L1413-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1413-L1416)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.UiRequestResp, (0, zw.eb)({
-           AO: xw,
-           jO: sw,
-           hO: 5
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.UiRequestResp, (0, Em.bb)({
+           RB: Um,
+           lB: dm,
+           IB: 5
```

#### 194. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1425` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1425) · [Before (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1425)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.UiRequestResponded, (0, zw.ab)({
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.UiRequestResponded, (0, Em.$)({
```

#### 195. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1432` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1432) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1432)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.CreatorPurchaseAnswer, (0, zw.s)(ww))
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.CreatorPurchaseAnswer, (0, Em.q)(mm))
```

#### 196. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1441` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1441) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1441)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.LeaderboardRequest, {
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.LeaderboardRequest, {
```

#### 197. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1451-L1453` → after: `L1451-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1451-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1451-L1453) · [Before (L1451-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1451-L1453)

```diff
-       Ix || (Ix = !0, (0, Jw.l)(Rw.f, (ww => {
-         const dw = (0, ew.d)(Rw.f, ww);
-         "string" === typeof dw && Promise.resolve().then((() => xw(5284))).then((ww => {
+       sU || (sU = !0, (0, Xm.h)(ym.l, (mm => {
+         const Hm = (0, Vm.i)(ym.l, mm);
+         "string" === typeof Hm && Promise.resolve().then((() => Um(5229))).then((mm => {
```

#### 198. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1459-L1464` → after: `L1459-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1459-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1459-L1464) · [Before (L1459-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1459-L1464)

```diff
-       })), (0, Jw.l)(Rw.bb, (ww => {
-         const dw = (0, ew.d)(Rw.bb, ww);
-         "number" === typeof dw && Hw.m.Mb("serverUpdating", Date.now() + dw, !0)
-       })), (0, Jw.l)(Rw.E, (ww => {
-         const dw = (0, ew.d)(Rw.E, ww);
-         if ((0, ew.b)(dw)) {
+       })), (0, Xm.h)(ym.cb, (mm => {
+         const Hm = (0, Vm.i)(ym.cb, mm);
+         "number" === typeof Hm && hm.l.Oh("serverUpdating", Date.now() + Hm, !0)
+       })), (0, Xm.h)(ym.G, (mm => {
+         const Hm = (0, Vm.i)(ym.G, mm);
+         if ((0, Vm.e)(Hm)) {
```

#### 199. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1466-L1467` → after: `L1466-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1466-L1467) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1466-L1467)

```diff
-             JK: ww,
-             pK: xw
+             hx: mm,
+             bx: Um
```

#### 200. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1471-L1472` → after: `L1471-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1471-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1471-L1472) · [Before (L1471-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1471-L1472)

```diff
-               JK: dw,
-               pK: xw
+               hx: Hm,
+               bx: Um
```

#### 201. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1474-L1476` → after: `L1474-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1474-L1476) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1474-L1476)

```diff
-             const sw = null !== dw && void 0 !== dw ? dw : (0, Bd.e)().gameNameWithVariation;
-             (0, Hx.z)(sw) && ((0, Yx.m)(), (0, mx.nb)((() => {
-               console.log("Received matchmaking order from game server to game", dw), (0, Bw.k)("inGameReplay"), (0, Dx.navigatePreserveSearch)((0, bx.c)(sw, null !== xw && void 0 !== xw ? xw : void 0))
+             const dm = null !== Hm && void 0 !== Hm ? Hm : (0, fH.b)().gameNameWithVariation;
+             (0, LU.B)(dm) && ((0, aU.k)(), (0, hU.ob)((() => {
+               console.log("Received matchmaking order from game server to game", Hm), (0, wm.j)("inGameReplay"), (0, bU.navigatePreserveSearch)((0, FU.c)(dm, null !== Um && void 0 !== Um ? Um : void 0))
```

#### 202. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1479-L1480` → after: `L1479-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1479-L1480) · [Before (L1479-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1479-L1480)

```diff
-             JK: "string" === typeof ww ? ww : null,
-             pK: "string" === typeof xw ? xw : null
+             hx: "string" === typeof mm ? mm : null,
+             bx: "string" === typeof Um ? Um : null
```

#### 203. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1483-L1486` → after: `L1483-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1483-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1483-L1486) · [Before (L1483-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1483-L1486)

```diff
-       })), (0, Jw.l)(Nw.Wc.NewUiRequest, (ww => {
-         const dw = (0, ew.f)(ww);
-         (0, ew.b)(dw) && "number" === typeof dw.id && (0, ew.b)(dw.clientParameters) && function(ww, dw) {
-           Hw.m.Mb("newUiRequest", {
+       })), (0, Xm.h)(Mm.Nc.NewUiRequest, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         (0, Vm.e)(Hm) && "number" === typeof Hm.id && (0, Vm.e)(Hm.clientParameters) && function(mm, Hm) {
+           hm.l.Oh("newUiRequest", {
```

#### 204. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1491-L1492` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1491-L1492) · [Before (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1491-L1492)

```diff
-       })), (0, Jw.l)(Rw.V, (ww => {
-         const dw = (0, ew.d)(Rw.V, ww);
+       })), (0, Xm.h)(ym.X, (mm => {
+         const Hm = (0, Vm.i)(ym.X, mm);
```

#### 205. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1494` → after: `L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1494) · [Before (L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1494)

```diff
-           Hw.m.Mb("removeUiRequest", ww, !0);
+           hm.l.Oh("removeUiRequest", mm, !0);
```

#### 206. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1498-L1500` → after: `L1498-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1498-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1498-L1500) · [Before (L1498-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1498-L1500)

```diff
-       })), (0, Jw.j)(nx), (0, Jw.l)(Nw.Wc.UiRequestPopup, (ww => {
-         const dw = (0, ew.f)(ww);
-         if ((0, ew.b)(dw) && "number" === typeof dw.id && ("string" === typeof dw.text || (0, ew.b)(dw.text) && "string" === typeof dw.text.translationKey)) {
+       })), (0, Xm.g)(IU), (0, Xm.h)(Mm.Nc.UiRequestPopup, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         if ((0, Vm.e)(Hm) && "number" === typeof Hm.id && ("string" === typeof Hm.text || (0, Vm.e)(Hm.text) && "string" === typeof Hm.text.translationKey)) {
```

#### 207. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1509) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1509)

```diff
-                   title: (0, cx.k)(ow.params, sw.gameBridge.latest("hiddenPlayerNames"))
+                   title: (0, RU.g)(Am.params, dm.gameBridge.latest("hiddenPlayerNames"))
```

#### 208. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1526-L1531` → after: `L1526-L1531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1526-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1526-L1531) · [Before (L1526-L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1526-L1531)

```diff
-       })), (0, Jw.l)(Nw.Wc.TopRightHelper, (ww => {
-         const dw = (0, ew.f)(ww);
-         void 0 !== dw && Hw.m.Mb("TopRightHelper", dw, !0)
-       })), (0, Jw.l)(Nw.Wc.TaskProgress, (ww => {
-         const dw = (0, ew.f)(ww);
-         (0, ew.b)(dw) && "string" === typeof dw.taskId && "number" === typeof dw.progress && Cx({
+       })), (0, Xm.h)(Mm.Nc.TopRightHelper, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         void 0 !== Hm && hm.l.Oh("TopRightHelper", Hm, !0)
+       })), (0, Xm.h)(Mm.Nc.TaskProgress, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         (0, Vm.e)(Hm) && "string" === typeof Hm.taskId && "number" === typeof Hm.progress && PU({
```

#### 209. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1537` → after: `L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1537) · [Before (L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1537)

```diff
-     const Px = iw.f.jD / 2,
+     const MU = Cm.h.kk / 2,
```

#### 210. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1548` → after: `L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1548) · [Before (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1548)

```diff
-         const ww = (0, vw.i)();
+         const mm = (0, Dm.h)();
```

#### 211. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1564` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1564) · [Before (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1564)

```diff
-           const bw = xw.eW(ow, Ww, Hw);
+           const bm = Um.XP(Am, Pm, hm);
```

#### 212. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1570-L1571` → after: `L1570-L1571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1570-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1570-L1571) · [Before (L1570-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1570-L1571)

```diff
-         const ww = (0, vw.i)();
-         return null !== ww && 0 !== (aw.u.playerFlags(ww.api.apiView, 0) & aw.Td.DropAhead)
+         const mm = (0, Dm.h)();
+         return null !== mm && 0 !== (nm.x.playerFlags(mm.api.apiView, 0) & nm.sd.DropAhead)
```

#### 213. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1574-L1577` → after: `L1574-L1577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1574-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1574-L1577) · [Before (L1574-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1574-L1577)

```diff
-     var px = xw(43146),
-       Tx = xw(44600),
-       Ux = xw(10839),
-       ix = xw(44507);
+     var vU = Um(43442),
+       XU = Um(44879),
+       tU = Um(10930),
+       jU = Um(44792);
```

#### 214. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1599` → after: `L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1599) · [Before (L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1599)

```diff
-       const vw = () => (xw = (0, bw.m)(xw, ww()), xw);
+       const Dm = () => (Um = (0, bm.n)(Um, mm()), Um);
```

#### 215. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1603` → after: `L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1603) · [Before (L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1603)

```diff
-           const dw = (0, fw.e)((dw => {
+           const Hm = (0, cm.c)((Hm => {
```

#### 216. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1607)

```diff
-           let xw = (0, Ew.c)();
+           let Um = (0, qm.g)();
```

#### 217. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1609) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1609)

```diff
-             const dw = (0, Ew.c)();
+             const Hm = (0, qm.g)();
```

#### 218. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1620) · [Before (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1620)

```diff
-           const ww = fw.g.ids(),
+           const mm = cm.d.ids(),
```

#### 219. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1625-L1627` → after: `L1625-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1625-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1625-L1627) · [Before (L1625-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1625-L1627)

```diff
-               name: null !== (xw = fw.g.getName(ow)) && void 0 !== xw ? xw : null,
-               ranks: null !== (sw = fw.g.getSetting(ow, "ranks")) && void 0 !== sw ? sw : hx,
-               cosmetics: null !== (Kw = (0, fw.h)(ow)) && void 0 !== Kw ? Kw : null
+               name: null !== (Um = cm.d.getName(Am)) && void 0 !== Um ? Um : null,
+               ranks: null !== (dm = cm.d.getSetting(Am, "ranks")) && void 0 !== dm ? dm : oU,
+               cosmetics: null !== (xm = (0, cm.h)(Am)) && void 0 !== xm ? xm : null
```

#### 220. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1633` → after: `L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1633) · [Before (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1633)

```diff
-             localId: (0, Ew.c)()
+             localId: (0, qm.g)()
```

#### 221. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1641` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1641) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1641)

```diff
-           for (const Kw of fw.g.ids()) {
+           for (const xm of cm.d.ids()) {
```

#### 222. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1644-L1646` → after: `L1644-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1644-L1646) · [Before (L1644-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1644-L1646)

```diff
-               colour: null !== (dw = fw.g.getSetting(Kw, "colorInLobbyLeaderboard")) && void 0 !== dw ? dw : null,
-               values: null !== (xw = fw.g.getSetting(Kw, "lobbyLeaderboardValues")) && void 0 !== xw ? xw : null,
-               tags: null !== (sw = fw.g.getSetting(Kw, "lobbyLeaderboardTags")) && void 0 !== sw ? sw : null
+               colour: null !== (Hm = cm.d.getSetting(xm, "colorInLobbyLeaderboard")) && void 0 !== Hm ? Hm : null,
+               values: null !== (Um = cm.d.getSetting(xm, "lobbyLeaderboardValues")) && void 0 !== Um ? Um : null,
+               tags: null !== (dm = cm.d.getSetting(xm, "lobbyLeaderboardTags")) && void 0 !== dm ? dm : null
```

#### 223. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1664` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1664) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1664)

```diff
-           watch: ww => (0, fw.e)((dw => {
+           watch: mm => (0, cm.c)((Hm => {
```

#### 224. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1666` → after: `L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1666) · [Before (L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1666)

```diff
-             const xw = (0, Ew.c)();
+             const Um = (0, qm.g)();
```

#### 225. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1669-L1671` → after: `L1669-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1669-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1669-L1671) · [Before (L1669-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1669-L1671)

```diff
-                 MK: dw,
-                 nK: sw,
-                 VK: Kw
+                 mx: Hm,
+                 Hx: dm,
+                 Ux: xm
```

#### 226. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1675-L1676` → after: `L1675-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1675-L1676) · [Before (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1675-L1676)

```diff
-                 nK: sw,
-                 VK: Kw
+                 Hx: dm,
+                 Ux: xm
```

#### 227. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1683-L1685` → after: `L1683-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1683-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1683-L1685) · [Before (L1683-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1683-L1685)

```diff
-       kx = xw(2579),
-       Qx = xw(1263),
-       Rx = xw(44704);
+       eU = Um(2438),
+       SU = Um(1197),
+       rU = Um(45e3);
```

#### 228. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1688-L1689` → after: `L1688-L1689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1688-L1689) · [Before (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1688-L1689)

```diff
-     var Gx = xw(39919),
-       Fx = xw(43002);
+     var EU = Um(40065),
+       VU = Um(43289);
```

#### 229. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1693` → after: `L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1693) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1693)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.ShopMenuChanged, (0, zw.U)(ww))
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.ShopMenuChanged, (0, Em.T)(mm))
```

#### 230. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1702` → after: `L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1702) · [Before (L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1702)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.send(zw.e.ItemBought, {
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.send(Em.c.ItemBought, {
```

#### 231. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1714` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1714) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1714)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.clientApi.sendMessageToServer(Gx.c, {
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.clientApi.sendMessageToServer(EU.e, {
```

#### 232. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1720` → after: `L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1720) · [Before (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1720)

```diff
-         null === (dw = (0, vw.i)()) || void 0 === dw || dw.clientApi.sendMessageToServer(Fx.l, {
+         null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.clientApi.sendMessageToServer(VU.i, {
```

#### 233. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1726-L1727` → after: `L1726-L1727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1726-L1727) · [Before (L1726-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1726-L1727)

```diff
-     var Bx = xw(8301);
-     const Lx = Ud.v.LookFrozen | Ud.v.ClicksSuppressed;
+     var fU = Um(8343);
+     const GU = ZH.z.LookFrozen | ZH.z.ClicksSuppressed;
```

#### 234. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1731-L1734` → after: `L1731-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1731-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1731-L1734) · [Before (L1731-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1731-L1734)

```diff
-       null !== (xw = (0, vw.i)()) && void 0 !== xw && xw.send(ww, dw) || console.warn(`[bloxd-wasm-client] message ${ww} not sent: no live game or the core's command ring is full`)
-     }(0, Jw.l)(Rw.hb, (ww => {
-       const dw = (0, ew.d)(Rw.hb, ww);
-       void 0 !== dw && Hw.m.Mb("setDiscordReportKey", dw)
+       null !== (Um = (0, Dm.h)()) && void 0 !== Um && Um.send(mm, Hm) || console.warn(`[bloxd-wasm-client] message ${mm} not sent: no live game or the core's command ring is full`)
+     }(0, Xm.h)(ym.jb, (mm => {
+       const Hm = (0, Vm.i)(ym.jb, mm);
+       void 0 !== Hm && hm.l.Oh("setDiscordReportKey", Hm)
```

#### 235. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1738-L1739` → after: `L1738-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1738-L1739) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1738-L1739)

```diff
-         gx(zw.e.IgnoreUser, (0, zw.D)({
-           fO: ww
+         wU(Em.c.IgnoreUser, (0, Em.D)({
+           LB: mm
```

#### 236. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1750-L1752` → after: `L1750-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1750-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1750-L1752) · [Before (L1750-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1750-L1752)

```diff
-         gx(zw.e.UserReport, (0, zw.pb)({
-           XW: dw,
-           BW: xw,
+         wU(Em.c.UserReport, (0, Em.kb)({
+           CP: Hm,
+           nP: Um,
```

#### 237. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1754-L1755` → after: `L1754-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1754-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1754-L1755) · [Before (L1754-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1754-L1755)

```diff
-           RW: ow,
-           LW: sw
+           cP: Am,
+           oP: dm
```

#### 238. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1764-L1766` → after: `L1764-L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1764-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1764-L1766) · [Before (L1764-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1764-L1766)

```diff
-         gx(zw.e.UserReport, (0, zw.pb)({
-           XW: "",
-           BW: dw,
+         wU(Em.c.UserReport, (0, Em.kb)({
+           CP: "",
+           nP: Hm,
```

#### 239. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1768-L1769` → after: `L1768-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1768-L1769) · [Before (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1768-L1769)

```diff
-           RW: sw,
-           LW: []
+           cP: dm,
+           oP: []
```

#### 240. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1773) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1773)

```diff
-         gx(zw.e.ReqDiscordReportKey, (0, zw.M)(ww))
+         wU(Em.c.ReqDiscordReportKey, (0, Em.N)(mm))
```

#### 241. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1781` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1781) · [Before (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1781)

```diff
-         "customGame" === dw ? gx(zw.e.CustomGameReport, (0, zw.w)({
+         "customGame" === Hm ? wU(Em.c.CustomGameReport, (0, Em.u)({
```

#### 242. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1783-L1784` → after: `L1783-L1784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1783-L1784) · [Before (L1783-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1783-L1784)

```diff
-           RW: sw
-         })) : gx(zw.e.LobbyReport, (0, zw.H)({
+           cP: dm
+         })) : wU(Em.c.LobbyReport, (0, Em.G)({
```

#### 243. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1786` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1786) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1786)

```diff
-           RW: sw
+           cP: dm
```

#### 244. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1790` → after: `L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1790) · [Before (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1790)

```diff
-         gx(zw.e.UpdateMyCosmetic, (0, zw.ob)(ww))
+         wU(Em.c.UpdateMyCosmetic, (0, Em.hb)(mm))
```

#### 245. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1793` → after: `L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1793) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1793)

```diff
-         !ww || jd ? (0, Bx.j)(Lx, ww ? Lx : 0) : Hw.m.Mb("requestEmoteWheelHoldRelease")
+         !mm || nH ? (0, fU.j)(GU, mm ? GU : 0) : hm.l.Oh("requestEmoteWheelHoldRelease")
```

#### 246. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1796-L1797` → after: `L1796-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1796-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1796-L1797) · [Before (L1796-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1796-L1797)

```diff
-     var ds = xw(44876),
-       xs = xw(10389);
+     var iU = Um(45164),
+       md = Um(10466);
```

#### 247. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1807` → after: `L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1807) · [Before (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1807)

```diff
-           const sw = (0, vw.i)();
+           const dm = (0, Dm.h)();
```

#### 248. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1841` → after: `L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1841) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1841)

```diff
-           }((ww => aw.u.viewProj(Ow.apiView, 0, ww)), dw, xw, ss), 128, Ks, os) ? {
+           }((mm => nm.x.viewProj(Bm.apiView, 0, mm)), Hm, Um, Hd), 128, Ud, dd) ? {
```

#### 249. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1844` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1844) · [Before (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1844)

```diff
-             name: (0, xs.j)(Ww)
+             name: (0, md.i)(Pm)
```

#### 250. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1851` → after: `L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1851) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1851)

```diff
-           null === (dw = (0, vw.i)()) || void 0 === dw || dw.setBlockHighlight(ww)
+           null === (Hm = (0, Dm.h)()) || void 0 === Hm || Hm.setBlockHighlight(mm)
```

#### 251. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1854-L1859` → after: `L1854-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1854-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1854-L1859) · [Before (L1854-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1854-L1859)

```diff
-     var Ws = xw(2838),
-       Ss = xw(44728),
-       Cs = xw(44674),
-       Hs = xw(44885),
-       bs = xw(3003),
-       ms = xw(986);
+     var Dd = Um(2714),
+       Bd = Um(45022),
+       Pd = Um(44969),
+       Ld = Um(45170),
+       Fd = Um(2904),
+       hd = Um(930);
```

#### 252. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1882` → after: `L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1882) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1882)

```diff
-       return ns && (0, Ss.f)()
+       return Nd && (0, Bd.i)()
```

#### 253. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1890` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1890) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1890)

```diff
-           if (null !== xw) Ts(null !== (dw = xw.icon) && void 0 !== dw ? dw : xw.name, Ds)
+           if (null !== Um) Xd(null !== (Hm = Um.icon) && void 0 !== Hm ? Hm : Um.name, bd)
```

#### 254. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1892-L1893` → after: `L1892-L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1892-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1892-L1893) · [Before (L1892-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1892-L1893)

```diff
-         for (const ww of [...aw.P, ...Ms]) Ts(ww, Ys);
-         as()
+         for (const mm of [...nm.R, ...Id]) Xd(mm, kd);
+         jd()
```

#### 255. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1908` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1908) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1908)

```diff
-     function as() {
+     function jd() {
```

#### 256. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1914-L1915` → after: `L1914-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1914-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1914-L1915) · [Before (L1914-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1914-L1915)

```diff
-           if (await (0, Ss.n)(), !Is) return void dw.asked.delete(ww);
-           if (!(0, Ss.f)()) return void(Vs = !0);
+           if (await (0, Bd.t)(), !pd) return void Hm.asked.delete(mm);
+           if (!(0, Bd.i)()) return void(sd = !0);
```

#### 257. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1917` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1917) · [Before (L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1917)

```diff
-             vw = null !== (xw = null === (Kw = document.querySelector(dw.icon)) || void 0 === Kw ? void 0 : Kw.getBoundingClientRect().width) && void 0 !== xw ? xw : 0,
+             Dm = null !== (Um = null === (xm = document.querySelector(Hm.icon)) || void 0 === xm ? void 0 : xm.getBoundingClientRect().width) && void 0 !== Um ? Um : 0,
```

#### 258. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1919` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1919) · [Before (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1919)

```diff
-             Ww = Math.round((vw > 0 ? vw : dw.fallbackRem * Ow) * ow);
+             Pm = Math.round((Dm > 0 ? Dm : Hm.fallbackRem * Bm) * Am);
```

#### 259. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1924` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1924) · [Before (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1924)

```diff
-               lineWidth: (0, bs.c)(ow)
+               lineWidth: (0, Fd.b)(Am)
```

#### 260. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1930-L1931` → after: `L1930-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1930-L1931) · [Before (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1930-L1931)

```diff
-           ys--, as()
-         })), as())
+           Qd--, jd()
+         })), jd())
```

#### 261. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1936-L1937` → after: `L1936-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1936-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1936-L1937) · [Before (L1936-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1936-L1937)

```diff
-     var As = xw(10384),
-       hs = xw(8562);
+     var Zd = Um(10457),
+       Cd = Um(8615);
```

#### 262. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1944-L1946` → after: `L1944-L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1944-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1944-L1946) · [Before (L1944-L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1944-L1946)

```diff
-     var ls = xw(44894),
-       ks = xw(6864),
-       Qs = xw(6871);
+     var Jd = Um(45175),
+       ud = Um(6897),
+       Td = Um(6904);
```

#### 263. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1952-L1953` → after: `L1952-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1952-L1953) · [Before (L1952-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1952-L1953)

```diff
-         xw = ww.startsWith(Qs.k),
-         [sw, Kw = sw, ow = sw] = (dw ? ww.slice(Qs.i.length) : xw ? ww.slice(Qs.k.length) : ww).split(Qs.g);
+         Um = mm.startsWith(Td.m),
+         [dm, xm = dm, Am = dm] = (Hm ? mm.slice(Td.i.length) : Um ? mm.slice(Td.m.length) : mm).split(Td.e);
```

#### 264. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1964) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1964)

```diff
-       const dw = null === Rs ? void 0 : (0, ks.d)(ww),
+       const Hm = null === ed ? void 0 : (0, ud.e)(mm),
```

#### 265. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1968-L1969` → after: `L1968-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1968-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1968-L1969) · [Before (L1968-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1968-L1969)

```diff
-     var Fs = xw(6855),
-       Zs = xw(13918);
+     var yd = Um(6894),
+       Ed = Um(14027);
```

#### 266. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1975) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1975)

```diff
-       return null !== (dw = null === (xw = Bs) || void 0 === xw ? void 0 : xw.drawnBlockModelIconUrl(ww)) && void 0 !== dw ? dw : null
+       return null !== (Hm = null === (Um = Wd) || void 0 === Um ? void 0 : Um.drawnBlockModelIconUrl(mm)) && void 0 !== Hm ? Hm : null
```

#### 267. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1977-L1978` → after: `L1977-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1977-L1978) · [Before (L1977-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1977-L1978)

```diff
-     var gs = xw(44635),
-       wK = xw(44749);
+     var fd = Um(44909),
+       Gd = Um(45036);
```

#### 268. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1986` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1986) · [Before (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1986)

```diff
-       return dK ??= xw.e(9).then((() => xw(40154))).then((ww => (xK && (xK = !1, (0, Ws.d)()), {
+       return wd ??= Um.e(9).then((() => Um(40298))).then((mm => (Yd && (Yd = !1, (0, Dd.d)()), {
```

#### 269. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L1996-L1997` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L1996-L1997) · [Before (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L1996-L1997)

```diff
-             const [ww, dw] = await Promise.all([vK(), (0, gs.b)()]);
-             null !== ww && (sK = new wK.e(dw, ww.layout))
+             const [mm, Hm] = await Promise.all([dx(), (0, fd.c)()]);
+             null !== mm && (mx = new Gd.c(Hm, mm.layout))
```

#### 270. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2012-L2013` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2012-L2013) · [Before (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2012-L2013)

```diff
-     var WK = xw(42255),
-       SK = xw(42281);
+     var Ax = Um(42483),
+       Dx = Um(42512);
```

#### 271. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2021` → after: `L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2021) · [Before (L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2021)

```diff
-       return DK || (DK = !0, (Xs ??= xw.e(3).then((() => xw(65562))).then((ww => (Bs = ww, !0)), (ww => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", ww), !1))), Xs).then((ww => {
+       return hx || (hx = !0, (Vd ??= Um.e(3).then((() => Um(66011))).then((mm => (Wd = mm, !0)), (mm => (console.warn("Block model icons failed to load, so model blocks show their flat sprite", mm), !1))), Vd).then((mm => {
```

#### 272. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2023` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2023) · [Before (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2023)

```diff
-       }))), mK ??= Promise.all([(0, Fs.i)(), (zs ??= xw.e(0).then((() => xw(65554))).then((ww => {
+       }))), Fx ??= Promise.all([(0, yd.e)(), (Sd ??= Um.e(0).then((() => Um(66008))).then((mm => {
```

#### 273. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2030-L2031` → after: `L2030-L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2030-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2030-L2031) · [Before (L2030-L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2030-L2031)

```diff
-           codes: (0, Qs.w)(dw, sw + 1),
-           pool: xw.split(Qs.r).map(es)
+           codes: (0, Td.B)(Hm, dm + 1),
+           pool: Um.split(Td.q).map(rd)
```

#### 274. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2035` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2035) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2035)

```diff
-       })), zs), (0, SK.i)(), xw.e(291).then((() => xw(39904)))]).then((ww => {
+       })), Sd), (0, Dx.f)(), Um.e(291).then((() => Um(40051)))]).then((mm => {
```

#### 275. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2045` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2045) · [Before (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2045)

```diff
-       return null !== (dw = null === (xw = (0, WK.h)()) || void 0 === xw ? void 0 : xw.textureUrl(ww)) && void 0 !== dw ? dw : HK.itemSpriteUrl(ww)
+       return null !== (Hm = null === (Um = (0, Ax.f)()) || void 0 === Um ? void 0 : Um.textureUrl(mm)) && void 0 !== Hm ? Hm : Px.itemSpriteUrl(mm)
```

#### 276. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2050) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2050)

```diff
-       return null !== (dw = null === (xw = (0, WK.h)()) || void 0 === xw ? void 0 : xw.textureUrl(ww)) && void 0 !== dw ? dw : null
+       return null !== (Hm = null === (Um = (0, Ax.f)()) || void 0 === Um ? void 0 : Um.textureUrl(mm)) && void 0 !== Hm ? Hm : null
```

#### 277. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2055` → after: `L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2055) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2055)

```diff
-       return null !== (dw = cK(ww)) && void 0 !== dw ? dw : HK.blockTextureUrl(ww)
+       return null !== (Hm = kx(mm)) && void 0 !== Hm ? Hm : Px.blockTextureUrl(mm)
```

#### 278. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2060` → after: `L2060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2060) · [Before (L2060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2060)

```diff
-       return null !== (dw = (0, Fs.e)(ww)) && void 0 !== dw ? dw : ww
+       return null !== (Hm = (0, yd.d)(mm)) && void 0 !== Hm ? Hm : mm
```

#### 279. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2064` → after: `L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2064) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2064)

```diff
-       const dw = (0, WK.h)();
+       const Hm = (0, Ax.f)();
```

#### 280. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2067` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2067) · [Before (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2067)

```diff
-         return null !== (dw = null === (xw = Bs) || void 0 === xw ? void 0 : xw.blockModelIconModels(ww)) && void 0 !== dw ? dw : [ww]
+         return null !== (Hm = null === (Um = Wd) || void 0 === Um ? void 0 : Um.blockModelIconModels(mm)) && void 0 !== Hm ? Hm : [mm]
```

#### 281. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2072` → after: `L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2072) · [Before (L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2072)

```diff
-       return void 0 !== (0, ks.d)(ww) ? ww : /^[1-9][0-9]*$/.test(ww) ? (0, ks.e)(Number(ww)) : void 0
+       return void 0 !== (0, ud.e)(mm) ? mm : /^[1-9][0-9]*$/.test(mm) ? (0, ud.i)(Number(mm)) : void 0
```

#### 282. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2079-L2080` → after: `L2079-L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2079-L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2079-L2080) · [Before (L2079-L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2079-L2080)

```diff
-         const dw = (0, Fs.e)(ww.slice(5));
-         return null !== (xw = void 0 === dw ? null : tK(dw)) && void 0 !== xw ? xw : HK.notFoundUrl()
+         const Hm = (0, yd.d)(mm.slice(5));
+         return null !== (Um = void 0 === Hm ? null : ax(Hm)) && void 0 !== Um ? Um : Px.notFoundUrl()
```

#### 283. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2082` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2082) · [Before (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2082)

```diff
-       return null !== (dw = HK.particleUrl(ww)) && void 0 !== dw ? dw : HK.notFoundUrl()
+       return null !== (Hm = Px.particleUrl(mm)) && void 0 !== Hm ? Hm : Px.notFoundUrl()
```

#### 284. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2090) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2090)

```diff
-       return sw ? "PaneBlock" : "StairsBlock" === ww ? ww : xw ? "SlabBlock" : "CubeBlock"
+       return dm ? "PaneBlock" : "StairsBlock" === mm ? mm : Um ? "SlabBlock" : "CubeBlock"
```

#### 285. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2101) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2101)

```diff
-           const ow = null !== (dw = IK(xw)) && void 0 !== dw ? dw : xw,
+           const Am = null !== (Hm = Nx(Um)) && void 0 !== Hm ? Hm : Um,
```

#### 286. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2107` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2107) · [Before (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2107)

```diff
-             Ww = (0, ks.d)(ow),
+             Pm = (0, ud.e)(Am),
```

#### 287. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2120` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2120) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2120)

```diff
-                 return null !== (xw = null !== (sw = null !== (Kw = MK(ww)) && void 0 !== Kw ? Kw : null === dw || void 0 === dw ? void 0 : dw.rotated[ww]) && void 0 !== sw ? sw : null === dw || void 0 === dw ? void 0 : dw.animated[ww]) && void 0 !== xw ? xw : HK.notFoundUrl()
+                 return null !== (Um = null !== (dm = null !== (xm = Rx(mm)) && void 0 !== xm ? xm : null === Hm || void 0 === Hm ? void 0 : Hm.rotated[mm]) && void 0 !== dm ? dm : null === Hm || void 0 === Hm ? void 0 : Hm.animated[mm]) && void 0 !== Um ? Um : Px.notFoundUrl()
```

#### 288. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2122` → after: `L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2122) · [Before (L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2122)

```diff
-               return null !== (dw = null === Cw || void 0 === Cw ? void 0 : Cw.cell(ww, sw)) && void 0 !== dw ? dw : sw
+               return null !== (Hm = null === Fm || void 0 === Fm ? void 0 : Fm.cell(mm, dm)) && void 0 !== Hm ? Hm : dm
```

#### 289. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2130-L2132` → after: `L2130-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2130-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2130-L2132) · [Before (L2130-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2130-L2132)

```diff
-             Yw = (0, WK.g)(),
-             tw = 0 === Yw ? ow : `${ow}#${Yw}`;
-           return (await (0, Zs.e)()).drawBlockIconUrl(tw, sw, Kw, (() => Dw))
+             Rm = (0, Ax.d)(),
+             lm = 0 === Rm ? Am : `${Am}#${Rm}`;
+           return (await (0, Ed.c)()).drawBlockIconUrl(lm, dm, xm, (() => km))
```

#### 290. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2141` → after: `L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2141) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2141)

```diff
-             url: null !== (xw = null !== (Kw = null === (ow = (0, WK.h)()) || void 0 === ow ? void 0 : ow.textureUrl(ww)) && void 0 !== Kw ? Kw : HK.ingameIconUrl(ww)) && void 0 !== xw ? xw : HK.notFoundUrl()
+             url: null !== (Um = null !== (xm = null === (Am = (0, Ax.f)()) || void 0 === Am ? void 0 : Am.textureUrl(mm)) && void 0 !== xm ? xm : Px.ingameIconUrl(mm)) && void 0 !== Um ? Um : Px.notFoundUrl()
```

#### 291. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2147-L2149` → after: `L2147-L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2147-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2147-L2149) · [Before (L2147-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2147-L2149)

```diff
-           if (0 === (0, ks.f)()) return (0, ls.e)(), sw.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(ww);
-           const vw = null !== (dw = IK(ww)) && void 0 !== dw ? dw : ww,
-             Ow = (0, ks.d)(vw),
+           if (0 === (0, ud.k)()) return (0, Jd.d)(), dm.DEFAULT_CLIENT_PAGE_SOURCES.lookups.itemIcon(mm);
+           const Dm = null !== (Hm = Nx(mm)) && void 0 !== Hm ? Hm : mm,
+             Bm = (0, ud.e)(Dm),
```

#### 292. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2156` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2156) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2156)

```diff
-             return null !== (dw = tK(nK(ww))) && void 0 !== dw ? dw : HK.notFoundUrl()
+             return null !== (Hm = ax(lx(mm))) && void 0 !== Hm ? Hm : Px.notFoundUrl()
```

#### 293. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2169` → after: `L2169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2169) · [Before (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2169)

```diff
-           if (void 0 !== Ow && "GrayscaleArmour" === bK.itemTypeOf(Ow) || Object.hasOwn(As.e, vw)) {
+           if (void 0 !== Bm && "GrayscaleArmour" === Lx.itemTypeOf(Bm) || Object.hasOwn(Zd.d, Dm)) {
```

#### 294. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2171` → after: `L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2171) · [Before (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2171)

```diff
-             const dw = null !== (Cw = (0, As.h)(ww)) && void 0 !== Cw ? Cw : (0, As.h)(vw);
+             const Hm = null !== (Fm = (0, Zd.g)(mm)) && void 0 !== Fm ? Fm : (0, Zd.g)(Dm);
```

#### 295. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2190` → after: `L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2190) · [Before (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2190)

```diff
-     var fK = xw(3236);
+     var Qx = Um(3166);
```

#### 296. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2195` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2195) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2195)

```diff
-       Hw.m.subscribe("gamePlayable", (() => {
+       hm.l.subscribe("gamePlayable", (() => {
```

#### 297. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2198` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2198) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2198)

```diff
-           if (void 0 === ww || JK || null !== (0, fK.k)()) return;
+           if (void 0 === mm || qx || null !== (0, Qx.q)()) return;
```

#### 298. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2207-L2208` → after: `L2207-L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2207-L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2207-L2208) · [Before (L2207-L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2207-L2208)

```diff
-             }, vw] = await Promise.all([UK(`${xw.p}${ww}`), xw.e(52).then((() => xw(65570))), xw.e(52).then((() => xw(65573))), xw.e(361).then((() => xw(55093))), (0, SK.i)()]);
-             pK = new Kw(sw(await ow(dw))), vw.answerFromItemSpriteSheet(pK), (0, Bw.i)(Bw.c.get("gameState")) || pK.resume()
+             }, Dm] = await Promise.all([Xx(`${Um.p}${mm}`), Um.e(52).then((() => Um(66025))), Um.e(52).then((() => Um(66028))), Um.e(361).then((() => Um(55333))), (0, Dx.f)()]);
+             cx = new xm(dm(await Am(Hm))), Dm.answerFromItemSpriteSheet(cx), (0, wm.i)(wm.d.get("gameState")) || cx.resume()
```

#### 299. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2213` → after: `L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2213) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2213)

```diff
-       })), Hw.m.subscribe("appManagerUpdated|gameState", (ww => {
+       })), hm.l.subscribe("appManagerUpdated|gameState", (mm => {
```

#### 300. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2220` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2220) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2220)

```diff
-       if (!dw.ok) throw new Error(`HTTP ${dw.status}`);
+       if (!Hm.ok) throw new Error(`HTTP ${Hm.status}`);
```

#### 301. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2228` → after: `L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2228) · [Before (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2228)

```diff
-           setChunkAddDistance: Cs.q,
+           setChunkAddDistance: Pd.m,
```

#### 302. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2235-L2236` → after: `L2235-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2235-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2235-L2236) · [Before (L2235-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2235-L2236)

```diff
-           oN: Cs.f,
-           drawCallStats: Hs.h,
+           kp: Pd.f,
+           drawCallStats: Ld.k,
```

#### 303. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2239` → after: `L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2239) · [Before (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2239)

```diff
-       }), (0, Ws.d)(), YK(), (0, ed.isWebKit)() || (0, Ss.n)(), ns || (ns = !0, Hw.m.subscribe("gameJoined", (() => {
+       }), (0, Dd.d)(), bx(), (0, yH.isWebKit)() || (0, Bd.t)(), Nd || (Nd = !0, hm.l.subscribe("gameJoined", (() => {
```

#### 304. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2247) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2247)

```diff
-       })), Hw.m.subscribe("gamePlayable", (() => {
+       })), hm.l.subscribe("gamePlayable", (() => {
```

#### 305. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2253-L2254` → after: `L2253-L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2253-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2253-L2254) · [Before (L2253-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2253-L2254)

```diff
-     var aK = xw(460),
-       AK = xw(44901);
+     var jx = Um(456),
+       Zx = Um(45178);
```

#### 306. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2261` → after: `L2261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2261) · [Before (L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2261)

```diff
-       return null === ww.amount || 1 === ww.amount ? ww.name : `${ww.amount} ${ww.name}`
+       return null === mm.amount || 1 === mm.amount ? mm.name : `${mm.amount} ${mm.name}`
```

#### 307. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2263` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2263) · [Before (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2263)

```diff
-     var qK = xw(44512);
+     var ox = Um(44798);
```

#### 308. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2267` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2267) · [Before (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2267)

```diff
-       if (!ww) return qK.e;
+       if (!mm) return ox.d;
```

#### 309. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2276-L2278` → after: `L2276-L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2276-L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2276-L2278) · [Before (L2276-L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2276-L2278)

```diff
-         null !== ww.game && dw.push(`Game: ${ww.game}.`);
-         const xw = null === ww.health ? "" : `, health ${Math.round(ww.health)}${null===ww.maxHealth?"":` of ${Math.round(ww.maxHealth)}`}`;
-         dw.push(`The player (the creator) stands at ${jK(ww.position)}${xw}, ${ww.creative?"in":"not in"} creative mode.`);
+         null !== mm.game && Hm.push(`Game: ${mm.game}.`);
+         const Um = null === mm.health ? "" : `, health ${Math.round(mm.health)}${null===mm.maxHealth?"":` of ${Math.round(mm.maxHealth)}`}`;
+         Hm.push(`The player (the creator) stands at ${Cx(mm.position)}${Um}, ${mm.creative?"in":"not in"} creative mode.`);
```

#### 310. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2280-L2282` → after: `L2280-L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2280-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2280-L2282) · [Before (L2280-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2280-L2282)

```diff
-         dw.push(sw ? `Holding (slot ${ww.heldSlot}): ${hK(sw)}.` : `Holding nothing (slot ${ww.heldSlot} is empty).`);
-         const Kw = ww.slots.flatMap(((ww, dw) => ww ? [`slot ${dw}: ${hK(ww)}`] : []));
-         dw.push(Kw.length > 0 ? `Inventory: ${Kw.join(", ")}.` : "Inventory: empty.");
+         Hm.push(dm ? `Holding (slot ${mm.heldSlot}): ${nx(dm)}.` : `Holding nothing (slot ${mm.heldSlot} is empty).`);
+         const xm = mm.slots.flatMap(((mm, Hm) => mm ? [`slot ${Hm}: ${nx(mm)}`] : []));
+         Hm.push(xm.length > 0 ? `Inventory: ${xm.join(", ")}.` : "Inventory: empty.");
```

#### 311. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2289) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2289)

```diff
-             const xw = "player" === ww.kind ? `player "${ww.name||"?"}"` : ww.name && ww.name !== ww.kind ? `${ww.kind} "${ww.name}"` : ww.kind,
+             const Um = "player" === mm.kind ? `player "${mm.name||"?"}"` : mm.name && mm.name !== mm.kind ? `${mm.kind} "${mm.name}"` : mm.kind,
```

#### 312. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2291` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2291) · [Before (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2291)

```diff
-             dw.push(`- ${xw} at ${jK(ww.position)}, ${sw} block${1===sw?"":"s"} away`)
+             Hm.push(`- ${Um} at ${Cx(mm.position)}, ${dm} block${1===dm?"":"s"} away`)
```

#### 313. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2293` → after: `L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2293) · [Before (L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2293)

```diff
-           vw.length > 20 && dw.push(`- and ${vw.length-20} more further away`)
+           Dm.length > 20 && Hm.push(`- and ${Dm.length-20} more further away`)
```

#### 314. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2295` → after: `L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2295) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2295)

```diff
-         return ww.droppedItems > 0 && dw.push(`${ww.droppedItems} dropped item${1===ww.droppedItems?" is":"s are"} on the ground nearby.`), dw.join("\n")
+         return mm.droppedItems > 0 && Hm.push(`${mm.droppedItems} dropped item${1===mm.droppedItems?" is":"s are"} on the ground nearby.`), Hm.join("\n")
```

#### 315. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2297` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2297) · [Before (L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2297)

```diff
-         game: null !== (dw = (0, Bd.e)().gameNameWithVariation) && void 0 !== dw ? dw : null,
+         game: null !== (Hm = (0, fH.b)().gameNameWithVariation) && void 0 !== Hm ? Hm : null,
```

#### 316. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2299-L2300` → after: `L2299-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2299-L2300) · [Before (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2299-L2300)

```diff
-         health: null !== (xw = Sw.c.get("_health")) && void 0 !== xw ? xw : null,
-         maxHealth: null !== (sw = Sw.c.get("_totalMaxHealth")) && void 0 !== sw ? sw : null,
+         health: null !== (Um = Lm.c.get("_health")) && void 0 !== Um ? Um : null,
+         maxHealth: null !== (dm = Lm.c.get("_totalMaxHealth")) && void 0 !== dm ? dm : null,
```

#### 317. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2319-L2320` → after: `L2319-L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2319-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2319-L2320) · [Before (L2319-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2319-L2320)

```diff
-           const ww = dw.yI(dw.localId);
-           return null !== ww && void 0 !== ww && ww.every(Number.isFinite) ? ww : null
+           const mm = Hm.zN(Hm.localId);
+           return null !== mm && void 0 !== mm && mm.every(Number.isFinite) ? mm : null
```

#### 318. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2322` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2322) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2322)

```diff
-         chunkBlocks: ww => xw.isLoaded(ww[0], ww[1], ww[2]) ? (ww, dw, sw) => xw.eW(ww, dw, sw) : null,
+         chunkBlocks: mm => Um.isLoaded(mm[0], mm[1], mm[2]) ? (mm, Hm, dm) => Um.XP(mm, Hm, dm) : null,
```

#### 319. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2338-L2340` → after: `L2338-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2338-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2338-L2340) · [Before (L2338-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2338-L2340)

```diff
-             if (null === ow || dw.isLocal(vw) || Ow >>> aw.d !== aw.r.Lifeform) continue;
-             const Ww = dw.yI(vw),
-               Sw = aK.i[Ow & aw.e];
+             if (null === Am || Hm.isLocal(Dm) || Bm >>> nm.e !== nm.t.Lifeform) continue;
+             const Pm = Hm.zN(Dm),
+               Lm = jx.j[Bm & nm.f];
```

#### 320. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2343` → after: `L2343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2343) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2343)

```diff
-               name: null !== (sw = ww.clientApi.getEntityName(ow)) && void 0 !== sw ? sw : null,
+               name: null !== (dm = mm.clientApi.getEntityName(Am)) && void 0 !== dm ? dm : null,
```

#### 321. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2351` → after: `L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2351) · [Before (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2351)

```diff
-           for (let xw = 0; xw < dw.idStr.length; xw++) null !== dw.idStr[xw] && dw.kinds[xw] >>> aw.d === aw.r.Item && ww++;
+           for (let Um = 0; Um < Hm.idStr.length; Um++) null !== Hm.idStr[Um] && Hm.kinds[Um] >>> nm.e === nm.t.Item && mm++;
```

#### 322. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2358) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2358)

```diff
-           if (!ww) return qK.b;
+           if (!mm) return ox.c;
```

#### 323. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2361-L2362` → after: `L2361-L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2361-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2361-L2362) · [Before (L2361-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2361-L2362)

```diff
-           const sw = iw.f.Ub,
-             Kw = (0, AK.i)(null !== dw && void 0 !== dw ? dw : xw, sw),
+           const dm = Cm.h.Bb,
+             xm = (0, Zx.h)(null !== Hm && void 0 !== Hm ? Hm : Um, dm),
```

#### 324. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2364` → after: `L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2364) · [Before (L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2364)

```diff
-           return ow ? (0, AK.d)(Kw, sw, ((dw, xw, sw) => {
+           return Am ? (0, Zx.b)(xm, dm, ((Hm, Um, dm) => {
```

#### 325. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2367-L2369` → after: `L2367-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2367-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2367-L2369) · [Before (L2367-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2367-L2369)

```diff
-           }), xw) : `The chunk from ${Kw.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${xw.map(Math.floor).join(" ")}.`
-         }(rK((0, vw.i)()), ww)),
-         worldCodeAiGameState: () => Promise.resolve(uK(rK((0, vw.i)())))
+           }), Um) : `The chunk from ${xm.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Um.map(Math.floor).join(" ")}.`
+         }(Jx((0, Dm.h)()), mm)),
+         worldCodeAiGameState: () => Promise.resolve(zx(Jx((0, Dm.h)())))
```

#### 326. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2378) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2378)

```diff
-             return null !== (dw = null === (xw = ww.runtime()) || void 0 === xw ? void 0 : xw.currentViewer) && void 0 !== dw ? dw : null
+             return null !== (Hm = null === (Um = mm.runtime()) || void 0 === Um ? void 0 : Um.currentViewer) && void 0 !== Hm ? Hm : null
```

#### 327. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2400` → after: `L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2400) · [Before (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2400)

```diff
-             dw && xw && dw.seek(Math.max(0, Math.min(xw.totalTicks - 1, xw.rb + ww * Pw.$d)))
+             Hm && Um && Hm.seek(Math.max(0, Math.min(Um.totalTicks - 1, Um.Rb + mm * Km.Rd)))
```

#### 328. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2406-L2407` → after: `L2406-L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2406-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2406-L2407) · [Before (L2406-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2406-L2407)

```diff
-                 xw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.view) && void 0 !== ww ? ww : null;
-               return null === dw || null === xw || xw.state === Pw.Hd.None ? (Ow = null, null) : (Ow = (0, bw.m)(Ow, {
+                 Um = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.view) && void 0 !== mm ? mm : null;
+               return null === Hm || null === Um || Um.state === Km.yd.None ? (Bm = null, null) : (Bm = (0, bm.n)(Bm, {
```

#### 329. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2409` → after: `L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2409) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2409)

```diff
-                 rb: xw.rb,
+                 Rb: Um.Rb,
```

#### 330. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2411-L2412` → after: `L2411-L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2411-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2411-L2412) · [Before (L2411-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2411-L2412)

```diff
-                 gb: Pw.$d,
-                 playing: xw.state === Pw.Hd.Playing,
+                 gb: Km.Rd,
+                 playing: Um.state === Km.yd.Playing,
```

#### 331. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2421-L2422` → after: `L2421-L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2421-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2421-L2422) · [Before (L2421-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2421-L2422)

```diff
-                 xw = null !== (ww = null === dw || void 0 === dw ? void 0 : dw.view) && void 0 !== ww ? ww : null;
-               return null === dw || null === xw || xw.state === Pw.Hd.None ? (Ww = null, null) : (Ww = (0, bw.m)(Ww, {
+                 Um = null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.view) && void 0 !== mm ? mm : null;
+               return null === Hm || null === Um || Um.state === Km.yd.None ? (Pm = null, null) : (Pm = (0, bm.n)(Pm, {
```

#### 332. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2432` → after: `L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2432) · [Before (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2432)

```diff
-               return null !== (dw = null === (xw = ww.runtime()) || void 0 === xw ? void 0 : xw.recorder.current) && void 0 !== dw ? dw : ix.b.states.replayRecorder.current()
+               return null !== (Hm = null === (Um = mm.runtime()) || void 0 === Um ? void 0 : Um.recorder.current) && void 0 !== Hm ? Hm : jU.e.states.replayRecorder.current()
```

#### 333. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2436` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2436) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2436)

```diff
-               watch: ww => (0, Hw.q)("replayViewer|videoExportChanged", (() => {
+               watch: mm => (0, hm.p)("replayViewer|videoExportChanged", (() => {
```

#### 334. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2450` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2450) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2450)

```diff
-             !0 === (null === (sw = vw()) || void 0 === sw ? void 0 : sw.isOpen) && Promise.all([xw.e(139), xw.e(94)]).then((() => xw(65548))).then((xw => {
+             !0 === (null === (dm = Dm()) || void 0 === dm ? void 0 : dm.isOpen) && Promise.all([Um.e(139), Um.e(94)]).then((() => Um(66001))).then((Um => {
```

#### 335. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2458` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2458) · [Before (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2458)

```diff
-                   return null !== (dw = null === (xw = ww.canvas) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
+                   return null !== (Hm = null === (Um = mm.canvas) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
```

#### 336. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2485` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2485) · [Before (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2485)

```diff
-                   null !== dw && void 0 !== dw && dw.view && dw.setSpeed((0, px.f)(dw.view.speed, "replaySpeedUp" === ww ? "up" : "down"));
+                   null !== Hm && void 0 !== Hm && Hm.view && Hm.setSpeed((0, vU.k)(Hm.view.speed, "replaySpeedUp" === mm ? "up" : "down"));
```

#### 337. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2498) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2498)

```diff
-                 rb: xw,
+                 Rb: Um,
```

#### 338. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2547` → after: `L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2547) · [Before (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2547)

```diff
-                 xw.e(166).then((() => xw(42738))).then((dw => {
+                 Um.e(166).then((() => Um(43023))).then((Hm => {
```

#### 339. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2578` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2578) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2578)

```diff
-               (0, Jd.h)(dw) && (null === (xw = ww.runtime()) || void 0 === xw || xw.recorder.viewerShown(dw))
+               (0, XH.f)(Hm) && (null === (Um = mm.runtime()) || void 0 === Um || Um.recorder.viewerShown(Hm))
```

#### 340. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2584` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2584) · [Before (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2584)

```diff
-                 bs: Kw,
+                 Hd: xm,
```

#### 341. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2586` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2586) · [Before (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2586)

```diff
-                 Ds: vw
+                 Ud: Dm
```

#### 342. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2614` → after: `L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2614) · [Before (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2614)

```diff
-               sw = null !== (dw = null === xw || void 0 === xw ? void 0 : xw.view) && void 0 !== dw ? dw : null;
+               dm = null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.view) && void 0 !== Hm ? Hm : null;
```

#### 343. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2617` → after: `L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2617) · [Before (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2617)

```diff
-             })(ww) : Ax.has(ww) ? nw.replayAction(ww) : "replayPlayPause" === ww ? xw && sw && sw.state !== Pw.Hd.None && nw.setReplayPlaying(sw.state !== Pw.Hd.Playing) : "replayChangeCameraMode" === ww ? null === xw || void 0 === xw || xw.cycleCameraMode() : "replayExit" === ww … [truncated]
+             })(mm) : CU.has(mm) ? Nm.replayAction(mm) : "replayPlayPause" === mm ? Um && dm && dm.state !== Km.yd.None && Nm.setReplayPlaying(dm.state !== Km.yd.Playing) : "replayChangeCameraMode" === mm ? null === Um || void 0 === Um || Um.cycleCameraMode() : "replayExit" === mm … [truncated]
```

#### 344. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2627` → after: `L2627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2627) · [Before (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2627)

```diff
-               return !0 !== (null === (dw = vw()) || void 0 === dw ? void 0 : dw.isOpen) ? null : null !== (xw = null === (sw = ww.cameraView) || void 0 === sw ? void 0 : sw.call(ww)) && void 0 !== xw ? xw : null
+               return !0 !== (null === (Hm = Dm()) || void 0 === Hm ? void 0 : Hm.isOpen) ? null : null !== (Um = null === (dm = mm.cameraView) || void 0 === dm ? void 0 : dm.call(mm)) && void 0 !== Um ? Um : null
```

#### 345. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2638` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2638) · [Before (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2638)

```diff
-               xw !== Iw && (Iw = xw, Hw.m.Mb("connectedGameChanged")), dw.fire()
+               Um !== pm && (pm = Um, hm.l.Oh("connectedGameChanged")), Hm.fire()
```

#### 346. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2647-L2648` → after: `L2647-L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2647-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2647-L2648) · [Before (L2647-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2647-L2648)

```diff
-                   return void((0, Jd.e)() || nw.saveClip())
-               }(0, Tx.d)() || ("replayViewerOpen" !== ww ? ww.startsWith("replay") && ((0, Jd.e)() || !0 === (null === (dw = vw()) || void 0 === dw ? void 0 : dw.inPlayback)) && Vw(ww) : tw("toggle"))
+                   return void((0, XH.c)() || Nm.saveClip())
+               }(0, XU.d)() || ("replayViewerOpen" !== mm ? mm.startsWith("replay") && ((0, XH.c)() || !0 === (null === (Hm = Dm()) || void 0 === Hm ? void 0 : Hm.inPlayback)) && sm(mm) : lm("toggle"))
```

#### 347. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2656` → after: `L2656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2656) · [Before (L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2656)

```diff
-           const dw = null === (ww = (0, vw.i)()) || void 0 === ww ? void 0 : ww.renderFrame;
+           const Hm = null === (mm = (0, Dm.h)()) || void 0 === mm ? void 0 : mm.renderFrame;
```

#### 348. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2666` → after: `L2666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2666) · [Before (L2666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2666)

```diff
-           return null !== (ww = null === (dw = (xw = (0, ow.P)()).canvas) || void 0 === dw ? void 0 : dw.call(xw)) && void 0 !== ww ? ww : null
+           return null !== (mm = null === (Hm = (Um = (0, Am.K)()).canvas) || void 0 === Hm ? void 0 : Hm.call(Um)) && void 0 !== mm ? mm : null
```

#### 349. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2668` → after: `L2668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2668) · [Before (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2668)

```diff
-         freecam: Kw.l
+         freecam: xm.m
```

#### 350. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2673` → after: `L2673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2673) · [Before (L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2673)

```diff
-           ...yd.i,
+           ...qH.h,
```

#### 351. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2681` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2681) · [Before (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2681)

```diff
-           ...yd.e,
+           ...qH.f,
```

#### 352. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2683` → after: `L2683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2683) · [Before (L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2683)

```diff
-           ...ds.d,
+           ...iU.h,
```

#### 353. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2686` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2686) · [Before (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2686)

```diff
-           ...uw.g
+           ...Tm.i
```

#### 354. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2692` → after: `L2692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2692) · [Before (L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2692)

```diff
-           ...yd.d,
+           ...qH.b,
```

#### 355. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2704` → after: `L2704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2704) · [Before (L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2704)

```diff
-           ...yd.h,
+           ...qH.g,
```

#### 356. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2710` → after: `L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2710) · [Before (L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2710)

```diff
-           ...ds.h,
+           ...iU.k,
```

#### 357. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2720-L2724` → after: `L2720-L2724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2720-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2720-L2724) · [Before (L2720-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2720-L2724)

```diff
-       (0, Ow.e)(Jw.o), (0, Kw.t)(kK.feed), (0, rw.e)(), Nx(), Xx || (Xx = !0, (0, Jw.l)(Rw.o, (ww => {
-         const dw = (0, ew.d)(Rw.o, ww);
-         (0, ew.b)(dw) && Hw.m.Mb("showShopFromServer", {
-           toggle: dw.Hw,
-           bw: dw.bw
+       (0, Bm.f)(Xm.j), (0, xm.r)(Tx.feed), (0, em.c)(), pU(), OU || (OU = !0, (0, Xm.h)(ym.t, (mm => {
+         const Hm = (0, Vm.i)(ym.t, mm);
+         (0, Vm.e)(Hm) && hm.l.Oh("showShopFromServer", {
+           toggle: Hm.Fm,
+           hm: Hm.hm
```

#### 358. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2726-L2731` → after: `L2726-L2731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2726-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2726-L2731) · [Before (L2726-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2726-L2731)

```diff
-       })), (0, Jw.l)(Nw.Wc.OverShopInfo, (ww => {
-         const dw = (0, ew.f)(ww);
-         (0, ew.b)(dw) && Hw.m.Mb("overShopInfo", dw.info, !0)
-       })), (0, Jw.l)(Nw.Wc.ShowShopTutorial, (() => {
-         Hw.m.Mb("showShopTutorial", null, !0)
-       }))), zx || (zx = !0, (0, Jw.h)((() => {
+       })), (0, Xm.h)(Mm.Nc.OverShopInfo, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         (0, Vm.e)(Hm) && hm.l.Oh("overShopInfo", Hm.info, !0)
+       })), (0, Xm.h)(Mm.Nc.ShowShopTutorial, (() => {
+         hm.l.Oh("showShopTutorial", null, !0)
+       }))), gU || (gU = !0, (0, Xm.e)((() => {
```

#### 359. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2733-L2740` → after: `L2733-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2733-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2733-L2740) · [Before (L2733-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2733-L2740)

```diff
-         (0, lx.resetLeaveEvents)(), null === (ww = ex) || void 0 === ww || ww(), ex = (0, Jw.e)() ? (0, Qx.n)(Jw.e) : null, (0, Jw.e)() || Hw.m.TY()
-       })), (0, Jw.l)(Nw.Wc.SetCookie, (ww => {
-         const dw = (0, ew.f)(ww),
-           xw = (0, Bd.e)().gameNameWithVariation;
-         (0, ew.b)(dw) && "string" === typeof dw.key && null !== xw && (0, kx.setCookie)(xw, dw.key, dw.value)
-       })), (0, Jw.l)(Nw.Wc.LeaveValues, (ww => {
-         const dw = (0, ew.f)(ww);
-         if ((0, ew.b)(dw) && "string" === typeof dw.leaveEventType) {
+         (0, TU.resetLeaveEvents)(), null === (mm = yU) || void 0 === mm || mm(), yU = (0, Xm.b)() ? (0, SU.n)(Xm.b) : null, (0, Xm.b)() || hm.l.kR()
+       })), (0, Xm.h)(Mm.Nc.SetCookie, (mm => {
+         const Hm = (0, Vm.m)(mm),
+           Um = (0, fH.b)().gameNameWithVariation;
+         (0, Vm.e)(Hm) && "string" === typeof Hm.key && null !== Um && (0, eU.setCookie)(Um, Hm.key, Hm.value)
+       })), (0, Xm.h)(Mm.Nc.LeaveValues, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         if ((0, Vm.e)(Hm) && "string" === typeof Hm.leaveEventType) {
```

#### 360. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2754-L2756` → after: `L2754-L2756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2754-L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2754-L2756) · [Before (L2754-L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2754-L2756)

```diff
-       })), (0, Jw.l)(Nw.Wc.CustomAnalyticsEvent, (ww => {
-         const dw = (0, ew.f)(ww);
-         if ((0, ew.b)(dw) && "string" === typeof dw.cat1) {
+       })), (0, Xm.h)(Mm.Nc.CustomAnalyticsEvent, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         if ((0, Vm.e)(Hm) && "string" === typeof Hm.cat1) {
```

#### 361. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2770-L2772` → after: `L2770-L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2770-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2770-L2772) · [Before (L2770-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2770-L2772)

```diff
-       })), (0, Jw.l)(Nw.Wc.ProgressionEvent, (ww => {
-         const dw = (0, ew.f)(ww);
-         if ((0, ew.b)(dw)) {
+       })), (0, Xm.h)(Mm.Nc.ProgressionEvent, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         if ((0, Vm.e)(Hm)) {
```

#### 362. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2788-L2790` → after: `L2788-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2788-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2788-L2790) · [Before (L2788-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2788-L2790)

```diff
-       })), (0, Jw.l)(Nw.Wc.ResourceEvent, (ww => {
-         const dw = (0, ew.f)(ww);
-         if ((0, ew.b)(dw)) {
+       })), (0, Xm.h)(Mm.Nc.ResourceEvent, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         if ((0, Vm.e)(Hm)) {
```

#### 363. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2806-L2808` → after: `L2806-L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2806-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2806-L2808) · [Before (L2806-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2806-L2808)

```diff
-       })), (0, Jw.l)(Nw.Wc.LeaderboardResponse, (ww => {
-         const dw = (0, ew.f)(ww);
-         if ((0, ew.b)(dw)) {
+       })), (0, Xm.h)(Mm.Nc.LeaderboardResponse, (mm => {
+         const Hm = (0, Vm.m)(mm);
+         if ((0, Vm.e)(Hm)) {
```

#### 364. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2815` → after: `L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2815) · [Before (L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2815)

```diff
-           Hw.m.Mb("leaderboardResponse", {
+           hm.l.Oh("leaderboardResponse", {
```

#### 365. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2822-L2830` → after: `L2822-L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2822-L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2822-L2830) · [Before (L2822-L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2822-L2830)

```diff
-       })), (0, Jw.l)(Rw.x, (ww => {
-         const dw = (0, ew.d)(Rw.x, ww);
-         "string" === typeof dw && (0, Rx.e)(ww.conn, dw)
-       })), (0, Jw.l)(Rw.y, (ww => {
-         const dw = (0, ew.d)(Rw.y, ww);
-         "string" === typeof dw && console.error(`[logErrorToConsole]: ${dw}`)
-       }))), Xw(), (0, ds.b)(), gd || (gd = !0, (0, Jw.l)(Rw.e, (ww => {
-         const dw = (0, ew.d)(Rw.e, ww);
-         void 0 !== dw && (0, Ld.r)(dw)
+       })), (0, Xm.h)(ym.A, (mm => {
+         const Hm = (0, Vm.i)(ym.A, mm);
+         "string" === typeof Hm && (0, rU.b)(mm.conn, Hm)
+       })), (0, Xm.h)(ym.B, (mm => {
+         const Hm = (0, Vm.i)(ym.B, mm);
+         "string" === typeof Hm && console.error(`[logErrorToConsole]: ${Hm}`)
+       }))), Gm(), (0, iU.b)(), wH || (wH = !0, (0, Xm.h)(ym.k, (mm => {
+         const Hm = (0, Vm.i)(ym.k, mm);
+         void 0 !== Hm && (0, GH.k)(Hm)
```

#### 366. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2834` → after: `L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2834) · [Before (L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2834)

```diff
-   42281: (ww, dw, xw) => {
+   42512: (mm, Hm, Um) => {
```

#### 367. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2836-L2837` → after: `L2836-L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2836-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2836-L2837) · [Before (L2836-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2836-L2837)

```diff
-       e: () => vw,
-       i: () => Ow
+       c: () => Dm,
+       f: () => Bm
```

#### 368. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2839` → after: `L2839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2839) · [Before (L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2839)

```diff
-     var sw = xw(42284);
+     var dm = Um(42515);
```

#### 369. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2844` → after: `L2844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2844) · [Before (L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2844)

```diff
-       return Kw ??= xw.e(87).then((() => xw(45118))).catch((ww => {
+       return xm ??= Um.e(87).then((() => Um(45405))).catch((mm => {
```

#### 370. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2850` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2850) · [Before (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2850)

```diff
-       return ow ??= Promise.all([vw(), (0, sw.g)()]).then((ww => {
+       return Am ??= Promise.all([Dm(), (0, dm.f)()]).then((mm => {
```

#### 371. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2858` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2858) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2858)

```diff
-   10384: (ww, dw, xw) => {
+   10457: (mm, Hm, Um) => {
```

#### 372. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2870-L2871` → after: `L2870-L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2870-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2870-L2871) · [Before (L2870-L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2870-L2871)

```diff
-       e: () => ow,
-       h: () => sw
+       d: () => Am,
+       g: () => dm
```

#### 373. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2899` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2899) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2899)

```diff
-   43002: (ww, dw, xw) => {
+   43289: (mm, Hm, Um) => {
```

#### 374. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2902` → after: `L2902-L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2902-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2902-L2903) · [Before (L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2902)

```diff
-       e: () => Kw,
+       f: () => xm,
+       h: () => Am,
```

#### 375. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2904-L2905` → after: `L2905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2905) · [Before (L2904-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2904-L2905)

```diff
-       l: () => Ow,
-       p: () => Ww
+       k: () => Pm
```

#### 376. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2907` → after: `L2907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2907) · [Before (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2907)

```diff
-     var sw = xw(821);
+     var dm = Um(793);
```

#### 377. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2916` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2916) · [Before (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2916)

```diff
-       return (0, sw.L)(dw) ? {
+       return (0, dm.A)(Hm) ? {
```

#### 378. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2921) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2921)

```diff
-   10532: (ww, dw, xw) => {
+   10612: (mm, Hm, Um) => {
```

#### 379. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L2923)

```diff
-       c: () => sw
+       b: () => dm
```

#### 380. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3085` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L3085) · [Before (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L3085)

```diff
-   39919: (ww, dw, xw) => {
+   40065: (mm, Hm, Um) => {
```

#### 381. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3087-L3088` → after: `L3087-L3088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3087-L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L3087-L3088) · [Before (L3087-L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L3087-L3088)

```diff
-       c: () => sw,
-       g: () => Kw
+       e: () => dm,
+       h: () => xm
```

#### 382. `bundles/bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3093` → after: `L3093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582cR3093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-32f46ecca2ff30677931c01729f36681874218558f8797f9eef9495c0221582c) · [After (L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playGameSources.js#L3093) · [Before (L3093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playGameSources.js#L3093)

```diff
-   8562: (ww, dw, xw) => {
+   8615: (mm, Hm, Um) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/playerCountDebug.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/playerCountDebug.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a)

#### 1. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L4)

```diff
-   55939: (ww, dw, xw) => {
+   56173: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L8-L9)

```diff
-     var sw = xw(44852),
-       Kw = xw(2482);
+     var dm = Um(45128),
+       xm = Um(2342);
```

#### 3. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L14)

```diff
-       vw || (vw = !0, (0, sw.e)((ww => {
+       Dm || (Dm = !0, (0, dm.c)((mm => {
```

#### 4. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L20-L21)

```diff
-       const ww = sw.g.ids().length;
-       0 !== ww && ww !== ow && (ow = ww, (0, Kw.h)("playercount", `players ${ww}`))
+       const mm = dm.d.ids().length;
+       0 !== mm && mm !== Am && (Am = mm, (0, xm.j)("playercount", `players ${mm}`))
```

#### 5. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L24)

```diff
-   44852: (ww, dw, xw) => {
+   45128: (mm, Hm, Um) => {
```

#### 6. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L26-L27)

```diff
-       e: () => bw,
-       g: () => Ww,
+       c: () => bm,
+       d: () => Pm,
```

#### 7. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L30-L34` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L34) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L30-L34)

```diff
-     var sw = xw(2831),
-       Kw = xw(1691),
-       ow = xw(44466),
-       vw = xw(44471),
-       Ow = xw(44487);
+     var dm = Um(2711),
+       xm = Um(1597),
+       Am = Um(44753),
+       Dm = Um(44758),
+       Bm = Um(44779);
```

#### 8. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L45-L46) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L45-L46)

```diff
-         for (const sw of ww.av) {
-           let ww = this.members.get(sw.Av);
+         for (const dm of mm.RD) {
+           let mm = this.members.get(dm.lD);
```

#### 9. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L50-L51)

```diff
-             }, this.members.set(sw.Av, ww), dw.added.push(sw.Av)), null !== sw.jv && (ww.name = sw.jv), null !== sw.hv || sw.qv.length > 0) {
-             const xw = null === sw.hv ? {} : JSON.parse(sw.hv);
+             }, this.members.set(dm.lD, mm), Hm.added.push(dm.lD)), null !== dm.ND && (mm.name = dm.ND), null !== dm.sD || dm.pD.length > 0) {
+             const Um = null === dm.sD ? {} : JSON.parse(dm.sD);
```

#### 10. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L53)

```diff
-             for (const dw of sw.qv) delete ww.settings[dw], xw[dw] = void 0;
+             for (const Hm of dm.pD) delete mm.settings[Hm], Um[Hm] = void 0;
```

#### 11. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L55)

```diff
-               playerId: sw.Av,
+               playerId: dm.lD,
```

#### 12. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L60)

```diff
-         for (const sw of ww.uv) {
+         for (const dm of mm.MD) {
```

#### 13. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L65)

```diff
-             name: null !== (xw = ww.name) && void 0 !== xw ? xw : void 0
+             name: null !== (Um = mm.name) && void 0 !== Um ? Um : void 0
```

#### 14. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L78)

```diff
-         return null !== (dw = null === (xw = this.members.get(ww)) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : void 0
+         return null !== (Hm = null === (Um = this.members.get(mm)) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : void 0
```

#### 15. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L97)

```diff
-     const Hw = new Kw.e;
+     const hm = new xm.d;
```

#### 16. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L105-L106) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L105-L106)

```diff
-     }(0, Ow.l)(ow.Z, (ww => {
-       const dw = (0, vw.d)(ow.Z, ww);
+     }(0, Bm.h)(Am.Z, (mm => {
+       const Hm = (0, Dm.i)(Am.Z, mm);
```

#### 17. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L108)

```diff
-       const xw = dw.av.some((ww => {
+       const Um = Hm.RD.some((mm => {
```

#### 18. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L110-L111)

```diff
-             Av: dw,
-             jv: xw
+             lD: Hm,
+             ND: Um
```

#### 19. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L137-L138` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L137-L138) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L137-L138)

```diff
-     })), (0, Ow.l)(ow.K, (ww => {
-       const dw = (0, vw.d)(ow.K, ww);
+     })), (0, Bm.h)(Am.P, (mm => {
+       const Hm = (0, Dm.i)(Am.P, mm);
```

#### 20. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L141-L143` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L141-L143) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L141-L143)

```diff
-             MK: ww,
-             nK: xw,
-             VK: sw
+             mx: mm,
+             Hx: Um,
+             Ux: dm
```

#### 21. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L154)

```diff
-     })), (0, Ow.h)((() => {
+     })), (0, Bm.e)((() => {
```

#### 22. `bundles/bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-cca97ed963d0595fea7e02e8c74d5cbed46ead4ac97a9c87445099dae3e6af9a) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/playerCountDebug.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/playerCountDebug.js#L159)

```diff
-     })), (0, Ow.j)((() => {
+     })), (0, Bm.g)((() => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (235 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 1. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L4)

```diff
-   8232: (ww, dw, xw) => {
+   8266: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L10-L11)

```diff
-       ow = xw(1688),
-       vw = xw(2482);
+       Am = Um(1592),
+       Dm = Um(2342);
```

#### 3. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === sw.c.get("gameState") && (0, ow.F)()
+       return "visible" === document.visibilityState && "inGame" === dm.d.get("gameState") && (0, Am.A)()
```

#### 4. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L20)

```diff
-       (0, vw.p)() || function(ww, dw, xw) {
+       (0, Dm.s)() || function(mm, Hm, Um) {
```

#### 5. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L27)

```diff
-           ww(`saved for the player after ${Ow/1e3} s of play`), (0, vw.B)(), Kw.m.Mb("chat", {
+           mm(`saved for the player after ${Bm/1e3} s of play`), (0, Dm.F)(), xm.l.Oh("chat", {
```

#### 6. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L39)

```diff
-   8227: (ww, dw, xw) => {
+   8259: (mm, Hm, Um) => {
```

#### 7. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L46-L48` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L46-L48) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L46-L48)

```diff
-     var sw = xw(2536),
-       Kw = xw(8232),
-       ow = xw(2482);
+     var dm = Um(2400),
+       xm = Um(8266),
+       Am = Um(2342);
```

#### 8. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L68-L69)

```diff
-         return dw + (1 === (22 >>> ww & 1) ? 4 - xw : xw) & 3
-       }(Kw, Ww(sw), dw), vw = Kw >>> 1, [mw, Dw] = Sw(xw), Yw = 1 === ow || 2 === ow ? mw : 0, tw = ow >= 2 ? Dw : 0, Mw = [63 & xw, xw >>> 6 & 63, xw >>> 12 & 63], nw = [...Mw];
+         return Hm + (1 === (22 >>> mm & 1) ? 4 - Um : Um) & 3
+       }(xm, Pm(dm), Hm), Dm = xm >>> 1, [am, km] = Lm(Um), Rm = 1 === Am || 2 === Am ? am : 0, lm = Am >= 2 ? km : 0, Im = [63 & Um, Um >>> 6 & 63, Um >>> 12 & 63], Nm = [...Im];
```

#### 9. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L83)

```diff
-             sw[Ww] = xw[Ww] + (sw[Ww] > xw[Ww] ? Ow : vw)
+             dm[Pm] = Um[Pm] + (dm[Pm] > Um[Pm] ? Bm : Dm)
```

#### 10. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L85)

```diff
-           if (ww >>> 22 & 1) sw[dw >>> 1] += 0 === (1 & dw) ? Cw : -Cw;
+           if (mm >>> 22 & 1) dm[Hm >>> 1] += 0 === (1 & Hm) ? Fm : -Fm;
```

#### 11. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L88)

```diff
-             sw[dw] = xw[dw] + (sw[dw] > xw[dw] ? bw : Hw)
+             dm[Hm] = Um[Hm] + (dm[Hm] > Um[Hm] ? bm : hm)
```

#### 12. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L112)

```diff
-         ow.push(vw === dw ? `[${xw}]` : xw)
+         Am.push(Dm === Hm ? `[${Um}]` : Um)
```

#### 13. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L116)

```diff
-     var nw = xw(8238);
+     var Nm = Um(8268);
```

#### 14. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L119)

```diff
-         this.print = ww, this.now = dw, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Vb = [], this.dropped = 0
+         this.print = mm, this.now = Hm, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.Gh = [], this.dropped = 0
```

#### 15. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/87f59d83af45d43aa5d962fa468c74a51b20b6f5...build/bloxd.io/sc9uua.5741bbec#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/renderDebug.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/87f59d83af45d43aa5d962fa468c74a51b20b6f5/bundles/bloxd.io/chunks/js/renderDebug.js#L124)

```diff
-         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ww} (the last line here: the rest go to bloxdDebug.save())` : ww)
+         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${mm} (the last line here: the rest go to bloxdDebug.save())` : mm)
```
