# Changed — Bundle Modifications Report (Part 019 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `19 / 83` (**270** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 24. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L791-L792` → after: `L181-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L181-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L181-L190) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L791-L792)

```diff
-         state: DD,
-         effect: JD
+         gameState: wI.d.get("gameState"),
+         playerChunkReady: EI,
+         pendingChunks: eI,
+         pendingByQueue: {
+           playerChunk: eI
+         },
+         sceneReady: uI,
+         notReady: iI,
+         playerPosition: pI,
+         playerSpeed: mI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L850-L858` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L205-L206) · [Before (L850-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L850-L858)

```diff
-           if (null === nD) return null;
-           const DD = (JD = qD.x, FD = qD.y, kD = nD.height, {
-             x: JD,
-             y: FD - zD - kD / 2
-           });
-           var JD, FD, kD;
-           nD.moveTo(DD.x, DD.y);
-           const sD = ID(DD.x, DD.y);
-           return ZD = "number" === typeof sD || "row" === sD, "row" === sD ? null : sD
+           const II = (0, gI.i)();
+           return null !== II && void 0 !== II && II.isCoreRunning ? II : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L860-L923` → after: `L208-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L208-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L208-L227) · [Before (L860-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L860-L923)

```diff
-         iD = (DD, JD) => {
-           qD = {
-             x: DD,
-             y: JD
-           }, UD().over(FD, TD())
-         },
-         mD = DD => {
-           const JD = DD - SD;
-           if (SD = DD, yD = requestAnimationFrame(mD), null === kD || !CD || ZD) return;
-           const FD = kD.getBoundingClientRect(),
-             sD = kD.scrollTop;
-           kD.scrollTop += function(DD, JD, FD, kD) {
-             const sD = Math.min(jD, (FD - JD) / 3);
-             if (sD <= 0) return 0;
-             const UD = DD < JD + sD ? -(JD + sD - DD) : DD > FD - sD ? DD - (FD - sD) : 0;
-             if (0 === UD) return 0;
- ... (48 more removed lines; see GitHub link above)
+         iI = [0, 0, 0];
+       return {
+         loadState: () => {
+           const iI = uI({
+               host: gI.i,
+               ...II
+             }),
+             pI = JI(),
+             [mI, EI, wI] = iI.playerPosition;
+           let MI = 0;
+           if (pI && Number.isFinite(mI) && Number.isFinite(EI) && Number.isFinite(wI))
+             for (const [II, JI, gI] of xI) pI.chunks.isLoaded(mI + II * rI.G, EI + JI * rI.G, wI + gI * rI.G) || MI++;
+           else MI = 1;
+           return {
+             ...iI,
+             pendingChunks: MI,
+ ... (4 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L931-L1002` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L231-L233) · [Before (L931-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L931-L1002)

```diff
-         YD = DD => {
-           const JD = function(DD, JD) {
-             switch (JD.type) {
-               case "press": {
-                 if ("idle" !== DD.phase) return GD(DD, rD);
-                 const {
-                   pointerId: FD,
-                   x: kD,
-                   y: sD
-                 } = JD;
-                 return GD({
-                   phase: "pending",
-                   pointerId: FD,
-                   startX: kD,
-                   startY: sD,
-                   x: kD,
- ... (56 more removed lines; see GitHub link above)
+         ticksRun: () => {
+           var JI, iI;
+           return null !== (JI = null === (iI = II.header()) || void 0 === iI ? void 0 : iI.tickIndex) && void 0 !== JI ? JI : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1004-L1107` → after: `L235-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L235-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L235-L242) · [Before (L1004-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L1004-L1107)

```diff
-         {
-           signal: MD
-         } = VD;
-       return window.addEventListener("pointerdown", (DD => {
-         YD({
-           type: "pointerDown",
-           pointerId: DD.pointerId
-         })
-       }), {
-         capture: !0,
-         signal: MD
-       }), window.addEventListener("pointermove", (DD => {
-         YD({
-           type: "move",
-           pointerId: DD.pointerId,
-           x: DD.clientX,
- ... (88 more removed lines; see GitHub link above)
+         pose: () => {
+           const II = JI();
+           if (null === II || void 0 === II || !II.api.readPosition(II.api.localId, iI)) return null;
+           const pI = II.api.apiView;
+           return {
+             p: [iI[0], iI[1], iI[2]],
+             h: rI.v.heading(pI, 0),
+             pi: rI.v.pitch(pI, 0)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1136-L1138` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L245-L249) · [Before (L1136-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L1136-L1138)

```diff
-         drop: (FD, kD) => {
-           const sD = null === kD ? null : dD(DD, FD, kD);
-           tD(), null !== sD && (null === JD || void 0 === JD || JD(sD))
+         eye: () => {
+           const II = JI();
+           if (!II) return null;
+           const iI = II.api.apiView;
+           return [rI.v.UJI(iI, 0, 0), rI.v.UJI(iI, 0, 1), rI.v.UJI(iI, 0, 2)]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1140-L1222` → after: `L251-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L251-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L251-L268) · [Before (L1140-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L1140-L1222)

```diff
-         cancel: tD
-       }), hD = DD.join("\n"), {
-         cancel: rD
-       } = eD;
-       (0, kD.useEffect)((() => {
-         rD(), clearTimeout(jD.current), UD(null), uD(null)
-       }), [hD, rD]);
-       const GD = JD => null === sD ? null : dD(DD, sD, JD),
-         BD = DD => ({
-           [yD]: SD(DD),
-           onDragOver: JD => {
-             JD.currentTarget.contains(JD.target) && (JD.stopPropagation(), null !== GD(DD) ? (JD.preventDefault(), JD.dataTransfer.dropEffect = "move", uD(DD)) : uD(null))
-           },
-           onDragLeave: JD => {
-             (function(DD) {
-               const {
- ... (67 more removed lines; see GitHub link above)
+         look: II => {
+           const iI = JI();
+           return !!iI && (iI.clientApi.turnCamera([II[0], II[1], II[2]], 0), !0)
+         },
+         move: II => {
+           var iI;
+           const pI = JI();
+           return null !== (iI = null === pI || void 0 === pI ? void 0 : pI.padMove(II.x, II.y, II.speed, II.headingOffset, II.padBits, 0)) && void 0 !== iI && iI
+         },
+         blockAt: (II, iI, pI) => {
+           const rI = JI();
+           return rI ? rI.chunks.XE(II, iI, pI) : null
+         },
+         roomPlayers: () => EI.e.ids().length,
+         otherPlayerNames: () => {
+           var II;
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1224` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/352.js#L270-L273) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/352.js#L1224)

```diff
-         off: () => null === JD ? {} : BD("off")
+         clientOption: II => pI.d.values[II],
+         onTicks: II => (0, mI.B)((JI => {
+           JI > 0 && II()
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L8)

```diff
-   44719: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD,
-       e: () => xD,
-       g: () => UD
+   44597: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       iconPackKib: () => kI,
+       loadIconPack: () => wI,
+       packedBlockTexture: () => uI,
+       packedItemSprite: () => xI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L10-L11` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/353.js#L11-L15) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/353.js#L10-L11)

```diff
-     const kD = 5e3;
-     let sD = null;
+     let pI = null,
+       rI = null,
+       mI = null;
+     const EI = new Map,
+       gI = new Set;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L13-L17` → after: `L17-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L17-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/353.js#L17-L63) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/353.js#L13-L17)

```diff
-     function UD(DD) {
-       sD = {
-         key: DD,
-         atMs: performance.now()
-       }
+     function wI() {
+       const II = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return mI ??= (async () => {
+         const JI = await fetch(`${iI.p}${II}`, {
+           priority: "low"
+         });
+         if (!JI.ok) throw new Error(`HTTP ${JI.status}`);
+         const mI = await JI.blob(),
+           EI = new DataView(await mI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           gI = JSON.parse(await mI.slice(4, 4 + EI).text());
+         let wI = 4 + EI;
+         const MI = II => {
+             const JI = new Map;
+             for (const [iI, pI] of II) JI.set(iI, {
+               start: wI,
+               end: wI + pI
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L21-L191` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/353.js#L67) · [Before (L21-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/353.js#L21-L191)

```diff
-       return sD && performance.now() - sD.atMs < kD ? sD.key : null
-     }
- 
-     function dD() {
-       sD = null
-     }
-   },
-   45788: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       LegacyAchievementsMenuBody: () => CD,
-       LegacyAchievementsTabLabel: () => SD,
-       LegacyAchievementsTabShown: () => ID,
-       default: () => nD
-     });
-     FD(41656);
-     var kD = FD(66),
- ... (155 more removed lines; see GitHub link above)
+       return null === pI ? 0 : Math.round(pI.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/354.js#L4)

```diff
-   44722: (DD, JD, FD) => {
+   44617: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/354.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/354.js#L6)

```diff
-       BloxdInformation: () => eD
+       default: () => pI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L151` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L63) · [Before (L8-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L151)

```diff
-     var kD = FD(1447),
-       sD = FD(66),
-       UD = FD(105),
-       xD = FD(1862),
-       dD = FD(791),
-       uD = FD(1788),
-       pD = FD(1349);
-     const zD = (0, sD.lazy)((() => Promise.all([FD.e(174), FD.e(722)]).then((() => FD(9391))))),
-       jD = (0, sD.lazy)((() => FD.e(177).then((() => FD(9406)))));
- 
-     function tD() {
-       return (0, pD.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, pD.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
- ... (128 more removed lines; see GitHub link above)
+     const pI = {
+       welcome: iI.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: iI.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: iI.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: iI.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: iI.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: iI.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: iI.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: iI.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: iI.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: iI.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: iI.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: iI.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: iI.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: iI.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: iI.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/355.js#L4)

```diff
-   44728: (DD, JD, FD) => {
+   44962: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L7)

```diff
-       blankPhotoCode: () => uD,
-       reportBlankPhoto: () => pD
+       AchievementsMenuBody: () => CI,
+       AchievementsTabLabel: () => hI,
+       AchievementsTabShown: () => cI,
+       default: () => KI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L9-L19` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/355.js#L11-L30) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/355.js#L9-L19)

```diff
-     var kD = FD(2522),
-       sD = FD(1578),
-       UD = FD(105),
-       xD = FD(938),
-       dD = FD(6632);
- 
-     function uD(DD, JD, FD, kD, sD) {
-       return `${DD}-${JD}-${null===FD?"noloss":FD>=kD?"loss_photo":`loss_${(0,dD.j)(kD-FD)}`}-${sD}`
-     }
- 
-     function pD(DD, JD, FD, dD) {
+     iI(42060);
+     var pI = iI(66),
+       rI = iI(453),
+       mI = iI(1429),
+       EI = iI(1566),
+       gI = iI(2048),
+       wI = iI(44965),
+       MI = iI(45008),
+       uI = iI(45012),
+       xI = iI(45036),
+       kI = iI(45104),
+       eI = iI(45051),
+       PI = iI(45111),
+       DI = iI(42082),
+       LI = iI(45132),
+       XI = iI(38624),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L21-L24` → after: `L32-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L32-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/355.js#L32-L201) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/355.js#L21-L24)

```diff
-       const jD = (0, UD.getOperatingSystem)(),
-         tD = "ios" === jD ? `ios_${(0,xD.c)()}` : jD,
-         eD = uD(null !== (pD = null === (zD = (0, sD.ab)().gameRender()) || void 0 === zD ? void 0 : zD.renderer) && void 0 !== pD ? pD : "unknown", tD, dD, FD, JD);
-       (0, kD.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${DD} times on ${(0,UD.getBrowserName)()}, then ${JD}`), eD)
+       let {
+         labelled: pI
+       } = II;
+       const {
+         t: rI,
+         selectedLanguage: mI
+       } = (0, EI.D)(), {
+         claimable: gI
+       } = (0, MI.f)(), wI = (0, MI.j)(), uI = (0, DI.g)(wI ? null : PI.e), xI = (0, PI.i)("loaded" === uI.status ? uI.response : null, null), kI = wI ? gI.length : null !== (JI = null === (iI = xI.snapshot) || void 0 === iI ? void 0 : iI.claimable.length) && void 0 !== JI ? JI :  … [truncated]
+       return (0, HI.jsxs)(HI.Fragment, {
+         children: [(0, HI.jsx)("span", {
+           className: pI ? "PauseMenuIconName" : "VisuallyHidden",
+           children: rI("achievements:tab")
+         }), kI > 0 && (0, HI.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+ ... (154 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   44781: (DD, JD, FD) => {
+   45012: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L6)

```diff
-       d: () => mD
+       c: () => BI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L9-L38` → after: `L9-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L9-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L9-L33) · [Before (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L9-L38)

```diff
-       sD = FD(6837),
-       UD = FD(1447),
-       xD = FD(2772),
-       dD = FD(2100),
-       uD = FD(1902),
-       pD = FD(5340),
-       zD = FD(1862),
-       jD = FD(1875),
-       tD = FD(2677),
-       eD = FD(42180),
-       yD = FD(42193),
-       hD = FD(42191),
-       rD = FD(42186),
-       GD = FD(3082),
-       BD = FD(42306),
-       LD = FD(5348),
- ... (14 more removed lines; see GitHub link above)
+       rI = iI(88),
+       mI = iI(1427),
+       EI = iI.n(mI),
+       gI = iI(4572),
+       wI = iI(42073),
+       MI = iI(1566),
+       uI = iI(4646),
+       xI = iI(38629),
+       kI = iI(7136),
+       eI = iI(45015),
+       PI = iI(45023),
+       DI = iI(2008),
+       LI = iI(1868),
+       XI = iI(1908),
+       HI = iI(45036),
+       qI = iI(45045),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L43-L49` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L37-L43) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L43-L49)

```diff
-         state: sD,
-         lobbyName: uD,
-         listed: zD,
-         isListed: jD,
-         nB: tD,
-         uZ: eD,
-         statusOf: yD
+         badge: JI,
+         snapshot: iI,
+         context: rI,
+         shownKey: mI,
+         onShowTier: gI,
+         onClose: wI,
+         nowMs: uI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L54-L171` → after: `L48-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L48-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L48-L66) · [Before (L54-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L54-L171)

```diff
-       } = (0, UD.I)(), BD = (0, dD.j)(), bD = (0, xD.l)("players"), TD = null === bD.localId ? null : null !== (JD = null === (FD = bD.byId[bD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, iD = (0, kD.useMemo)((() => (0, rD.k)(BD.friends, uD, sD.her … [truncated]
-         let {
-           refused: JD,
-           listed: FD,
-           here: kD,
-           friends: sD,
-           excluded: UD
-         } = DD;
-         const xD = ID(UD),
-           dD = DD => DD.filter((DD => {
-             const JD = DD.toLowerCase();
-             return !xD.has(JD) && (xD.add(JD), !0)
-           }));
-         return {
-           added: [],
-           refused: dD(JD),
- ... (102 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), LI = (0, PI.z)(JI, mI), yI = (0, PI.s)(JI, LI), cI = null === LI.unlockedAt, AI = (0, CI.l)(xI, LI), jI = cI ? LI : JI.next, oI = null === jI || null === jI.countsIn || jI.hidden ? null : (0, CI.j)(xI, jI.countsIn, jI.scope, jI.countsInMaxPerMinute), fI = r … [truncated]
+         after: dI
+       } = (0, kI.e)(SI, "y", LI.key), aI = (0, pI.useRef)(!0);
+       return (0, pI.useEffect)((() => {
+         var II;
+         null === mI || aI.current || (null === (II = TI.current) || void 0 === II || II.focus());
+         aI.current = !1
+       }), [mI]), (0, NI.jsxs)(FI.d, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         ref: SI,
+         className: EI()("AchievementCabinetDetail", (0, qI.h)(LI.difficulty), {
+           MoreBelow: dI
+         }),
+         children: [(0, NI.jsx)(DI.Q, {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L173` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L68) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L173)

```diff
-             status: FD
+             name: "xmark"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L182-L190` → after: `L71-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L71-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L71-L101) · [Before (L182-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L182-L190)

```diff
-           className: "LobbyManageRuleRow",
-           children: [(0, VD.jsx)("div", {
-             className: "SliderText",
-             children: kD("lobbyManage:description")
-           }), (0, VD.jsx)(CD.f, {
-             value: FD.description,
-             ariaLabel: kD("lobbyManage:description"),
-             wide: !0,
-             onSave: DD => sD("description", DD)
+           ref: TI,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, NI.jsx)(ZI.b, {
+             className: "AchievementCabinetDetailIcon",
+             scope: LI.scope,
+             id: LI.id,
+             locked: cI,
+             hidden: LI.hidden
+           }), (0, NI.jsxs)("div", {
+             className: "AchievementCabinetDetailHeading",
+             children: [(0, NI.jsx)("span", {
+               className: "AchievementCabinetDetailTitle",
+               children: (0, CI.G)(xI, LI)
+             }), (0, NI.jsxs)("span", {
+               className: "AchievementCabinetDetailSub",
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L192-L200` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L103-L106) · [Before (L192-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L192-L200)

```diff
-         }), xD("description"), (0, VD.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, VD.jsx)("div", {
-             className: "SliderText",
-             children: kD("lobbyManage:emojis")
-           }), (0, VD.jsx)(CD.f, {
-             value: FD.emojis,
-             ariaLabel: kD("lobbyManage:emojis"),
-             onSave: DD => sD("emojis", DD)
+         }), (AI || null !== oI) && (0, NI.jsxs)("p", {
+           className: "AchievementCabinetDetailDescription",
+           children: [AI, null !== oI && (0, NI.jsx)(WI, {
+             text: oI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L202-L212` → after: `L108-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L108-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L108-L117) · [Before (L202-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L202-L212)

```diff
-         }), xD("emojis"), (0, VD.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, VD.jsx)("div", {
-             className: "SliderText",
-             children: kD("lobbyManage:colour")
-           }), (0, VD.jsx)(iD, {
-             value: FD.colour,
-             ariaLabel: kD("lobbyManage:colour"),
-             onSave: DD => {
-               sD("colour", DD)
-             }
+         }), (0, NI.jsx)(VI, {
+           view: LI
+         }), fI && (0, NI.jsx)(nI.e, {
+           rarity: fI
+         }), null !== LI.companion && (0, NI.jsxs)("span", {
+           className: "AchievementCabinetDetailCompanion",
+           children: [(0, NI.jsx)(XI.d, {
+             name: "user-group"
+           }), xI("achievements:earnedWith", {
+             name: LI.companion
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L214-L277` → after: `L119-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L119-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L119-L148) · [Before (L214-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L214-L277)

```diff
-         }), xD("colour")]
-       })
-     }
- 
-     function iD(DD) {
-       let {
-         value: JD,
-         ariaLabel: FD,
-         onSave: sD
-       } = DD;
-       const UD = (0, kD.useRef)(null),
-         xD = (0, kD.useRef)({
-           value: JD,
-           onSave: sD
-         });
-       xD.current = {
- ... (48 more removed lines; see GitHub link above)
+         }), rI.friends && (0, NI.jsx)(hI.b, {
+           friends: rI.friends,
+           achievementKey: LI.key,
+           companion: LI.companion
+         }), (rI.claims || rI.saveShowcase) && (0, NI.jsxs)("div", {
+           className: EI()("AchievementCabinetDetailActions", {
+             Hidden: cI
+           }),
+           children: [rI.claims && (0, NI.jsx)(HI.d, {
+             badge: JI,
+             claims: rI.claims,
+             className: "AchievementCabinetDetailAction",
+             failedClassName: "AchievementCabinetDetailActionFailed"
+           }), null !== JI.face.unlockedAt && rI.saveShowcase && (0, NI.jsx)(GI, {
+             badge: JI,
+             snapshot: iI,
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L288-L290` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L154) · [Before (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L288-L290)

```diff
-         manage: FD,
-         lobbyName: xD,
-         worldCode: tD
+         view: JI
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L293-L321` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L157-L163) · [Before (L293-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L293-L321)

```diff
-         t: BD
-       } = (0, UD.I)(), {
-         settings: LD,
-         loading: SD,
-         change: fD,
-         retry: nD,
-         refresh: qD
-       } = (0, eD.i)(xD), ID = (0, dD.j)(), {
-         state: cD
-       } = FD, iD = (0, kD.useRef)(LD);
-       iD.current = LD;
-       const mD = KD(null !== (JD = cD.whitelist) && void 0 !== JD ? JD : []),
-         ED = null !== cD.whitelist;
-       (0, kD.useEffect)((() => {
-         const DD = iD.current;
-         null !== DD && (DD.visibility !== cD.visibility || ED && KD(DD.whitelist) !== mD) && qD()
- ... (13 more removed lines; see GitHub link above)
+         t: iI,
+         selectedLanguage: pI
+       } = (0, MI.D)();
+       return null !== JI.unlockedAt ? (0, NI.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: JI.undated ? iI("achievements:earned") : iI("achievements:unlockedOn", {
+           date: (0, CI.b)(pI.code, JI.unlockedAt)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L323-L423` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L165-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L165-L170) · [Before (L323-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L323-L423)

```diff
-       }, ND = async DD => {
-         if (null === LD || DD === LD.visibility) return;
-         (0, uD.reportAnalyticsClick)({
-           id: "lobby_manage.set_mode",
-           value: DD
-         });
-         const JD = "whitelist" === DD ? (0, rD.h)((0, rD.k)(ID.friends, xD, cD.here.map((DD => DD.name))), GD.e.getRecentlyInvited(xD), LD.whitelist) : [],
-           FD = await YD({
-             setVisibility: DD
-           }, (JD => ({
-             ...JD,
-             visibility: DD
-           })));
-         MD("mode", FD), null === FD || "error" in FD || await (async DD => {
-           for (const JD of (0, rD.n)(DD, sD.C))
-             if (!await fD({
- ... (85 more removed lines; see GitHub link above)
+       }) : JI.hidden ? (0, NI.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: iI("achievements:secretProgress")
+       }) : JI.progress && (0, NI.jsx)(cI.e, {
+         value: JI.progress.value,
+         target: JI.progress.target
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L430-L431` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L176-L178) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L430-L431)

```diff
-         manage: FD,
-         lobbyName: kD
+         view: JI,
+         next: iI,
+         onPick: pI
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L434-L446` → after: `L181-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L181-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L181-L220) · [Before (L434-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L434-L446)

```diff
-         t: sD
-       } = (0, UD.I)(), {
-         state: xD
-       } = FD, dD = (0, BD.f)(), zD = null !== (JD = xD.whitelist) && void 0 !== JD ? JD : [];
-       return (0, VD.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, VD.jsxs)(ZD.d, {
-           className: "LobbyManageBox",
-           children: [(0, VD.jsx)(pD.e, {
-             label: sD("worldSocial:whoCanJoin")
-           }), (0, VD.jsx)("div", {
-             className: "LobbyManageModeText",
-             children: sD(`worldSocial:${xD.visibility}`)
+         t: rI,
+         selectedLanguage: mI
+       } = (0, MI.D)(), gI = null === JI.unlockedAt, wI = gI ? (0, CI.M)(rI, mI.code, JI.xp) : JI.undated ? rI("achievements:earned") : (0, CI.b)(mI.code, JI.unlockedAt);
+       return (0, NI.jsxs)("button", {
+         type: "button",
+         className: EI()("AchievementCabinetTier", (0, qI.h)(JI.difficulty), {
+           Locked: gI,
+           Next: iI
+         }),
+         onClick: pI,
+         children: [(0, NI.jsx)(ZI.b, {
+           scope: JI.scope,
+           id: JI.id,
+           locked: gI,
+           hidden: JI.hidden,
+           lockBadge: !1
+ ... (24 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L516` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L228) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L516)

```diff
-         status: JD
+         text: JI
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L518-L520` → after: `L230-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L230-L236) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L518-L520)

```diff
-       return (0, jD.jsx)("span", {
-         className: UD()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !JD.ok
+       return (0, NI.jsx)(LI.g, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, NI.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: JI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L522-L523` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L238-L244) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L522-L523)

```diff
-         children: (0, jD.jsx)(dD.d, {
-           text: JD.text
+         children: (0, NI.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": JI,
+           children: (0, NI.jsx)(XI.d, {
+             name: "circle-question"
+           })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L530-L535` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L251-L253) · [Before (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L530-L535)

```diff
-         names: JD,
-         cap: FD,
-         filterFrom: sD,
-         moreLabel: UD,
-         reveal: dD = null,
-         renderRow: tD
+         badge: JI,
+         snapshot: iI,
+         save: rI
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L539-L559` → after: `L257-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L257-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L257-L265) · [Before (L539-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L539-L559)

```diff
-       } = (0, xD.I)(), [yD, hD] = (0, kD.useState)(!1), [rD, GD] = (0, kD.useState)(""), BD = yD || null !== dD && JD.indexOf(dD) >= FD, LD = (BD || JD.length <= FD) && null !== sD && JD.length > sD, SD = rD.trim().toLowerCase();
-       let fD = BD ? JD : JD.slice(0, FD);
-       return LD && "" !== SD && (fD = fD.filter((DD => DD.toLowerCase().includes(SD)))), (0, jD.jsxs)(jD.Fragment, {
-         children: [LD && (0, jD.jsx)(uD.b, {
-           className: "LobbyManageFilter",
-           placeholderText: eD("lobbyManage:findName"),
-           ariaLabel: eD("lobbyManage:findName"),
-           onValueChange: DD => {
-             GD(DD)
-           }
-         }), fD.length > 0 && (0, jD.jsx)("div", {
-           className: "PlayerRows",
-           children: fD.map(((DD, JD) => tD(DD, fD.length - JD)))
-         }), !BD && JD.length > FD && (0, jD.jsx)("div", {
-           className: "LobbyManageMore",
-           children: (0, jD.jsx)(pD.e, {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), [EI, gI] = (0, pI.useState)(!1), uI = (0, yI.g)(), [xI, kI] = (0, pI.useState)(null), eI = II => (0, PI.b)(JI, II), HI = iI.showcase.some(eI), qI = !HI && iI.showcase.length >= wI.e;
+       return (0, NI.jsxs)(NI.Fragment, {
+         children: [(0, NI.jsx)(LI.g, {
+           tooltipInner: mI("achievements:showcaseFull"),
+           hideTooltip: !qI,
+           children: (0, NI.jsxs)(DI.V, {
+             className: "AchievementCabinetDetailAction",
+             active: HI,
+             disabled: qI || EI || uI,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L561-L562` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L267-L276) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L561-L562)

```diff
-               hD(!0)
-             }
+               const II = JI.face.key;
+               gI(!0), kI(null), rI(HI ? iI.showcase.filter((II => !eI(II))) : [...iI.showcase, II]).catch((JI => {
+                 console.warn("Couldn't save the achievement showcase", JI), kI(II)
+               })).finally((() => {
+                 gI(!1)
+               }))
+             },
+             children: [(0, NI.jsx)(XI.d, {
+               name: "star"
+             }), mI(HI ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L567-L647` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L284-L285) · [Before (L567-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L567-L647)

```diff
- 
-     function yD(DD) {
-       let {
-         value: JD,
-         placeholder: FD,
-         ariaLabel: sD,
-         maxLength: xD,
-         wide: dD = !1,
-         onSave: pD
-       } = DD;
-       const zD = (0, kD.useRef)(null),
-         [tD, eD] = (0, kD.useState)(0),
-         yD = (0, kD.useRef)(!0),
-         hD = (0, kD.useRef)(null),
-         rD = (0, kD.useRef)({
-           value: JD,
- ... (65 more removed lines; see GitHub link above)
+     var jI = iI(468);
+     const oI = (0, pI.memo)((function(II) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L649-L655` → after: `L287-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L287-L293) · [Before (L649-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L649-L655)

```diff
-         name: xD,
-         place: fD,
-         openedIn: nD,
-         isYou: qD,
-         manage: ID,
-         hiddenNames: cD,
-         zIndex: CD
+         badge: JI,
+         rarities: iI,
+         picked: pI,
+         onPick: rI,
+         dragProps: mI,
+         endsIn: gI = null,
+         caption: wI = null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L660-L740` → after: `L298-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L298-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L298-L333) · [Before (L660-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L660-L740)

```diff
-       } = (0, sD.I)(), [bD, TD] = (0, kD.useState)(null), {
-         state: iD
-       } = ID, mD = `player:${xD}`, KD = (0, pD.h)(fD, null !== iD.gamemodes), ED = ID.statusOf(mD), YD = ID.isPending(mD), MD = (0, hD.f)(), ND = Date.now(), aD = DD => {
-         var JD, FD;
-         return null !== (JD = null === (FD = (DD => iD.roles.find((JD => JD.role === DD)))(DD)) || void 0 === FD ? void 0 : FD.label) && void 0 !== JD ? JD : DD
-       }, RD = DD => {
-         const JD = SD[DD];
-         return void 0 === JD ? void 0 : ZD(JD)
-       }, HD = "here" === fD.section || "away" === fD.section ? fD.player : null, oD = null !== (JD = MD.get("role")) && void 0 !== JD ? JD : null === HD || void 0 === HD ? void 0 : HD.role, gD = "here" === fD.section ? fD.player.id : null, {
-         playerSocialPreview: vD,
-         isFriend: PD
-       } = null === gD ? {
-         playerSocialPreview: (0, eD.e)(xD, null),
-         isFriend: !1
-       } : (0, tD.f)(gD, xD), lD = function() {
-         ID.send(...arguments)
- ... (65 more removed lines; see GitHub link above)
+       } = (0, MI.D)(), {
+         face: kI
+       } = JI, eI = JI.tiers.length > 1, DI = iI.get(kI.key), LI = (0, PI.i)(JI), XI = null !== LI, HI = [(0, CI.G)(uI, kI), ...DI ? [(0, CI.x)(uI, xI.code, DI)] : [], ...XI ? [uI("achievements:toClaimTag")] : [], ...gI ? [(0, CI.r)(uI, xI.code, gI)] : [], ...null !== wI ? [wI] :  … [truncated]
+       return (0, NI.jsxs)("button", {
+         ...mI,
+         type: "button",
+         className: EI()("AchievementCabinetBadge", {
+           Picked: pI,
+           ToClaim: XI
+         }),
+         "aria-pressed": pI,
+         title: HI,
+         onClick: II => {
+           rI(JI.key, II.currentTarget)
+         },
+         children: [(0, NI.jsxs)("span", {
+ ... (20 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L742-L851` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L335) · [Before (L742-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L742-L851)

```diff
-             }), (0, BD.jsx)(dD.l, {
-               className: "LobbyManageIconButton SmallTextLight",
-               onClick: () => {
-                 TD(null)
-               },
-               children: ZD("general:cancel")
-             })]
-           }), null === bD && (0, BD.jsxs)(BD.Fragment, {
-             children: [(0, BD.jsxs)("div", {
-               className: "LobbyManageChoices",
-               children: [KD.gamemode && null !== HD && (0, BD.jsx)(yD.e, {
-                 options: (null !== (FD = iD.gamemodes) && void 0 !== FD ? FD : []).map((DD => ({
-                   value: DD.value,
-                   label: (0, rD.b)(ZD, DD.label, cD)
-                 }))),
-                 value: null !== (UD = MD.get("gamemode")) && void 0 !== UD ? UD : HD.gamemode,
- ... (94 more removed lines; see GitHub link above)
+             }, II.key)))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L853` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L337-L340) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L853)

```diff
-         })
+         }), null !== wI && (0, NI.jsx)("span", {
+           className: "AchievementCabinetBadgeCaption",
+           children: wI
+         })]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L856-L859` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L354) · [Before (L856-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L856-L859)

```diff
-     var nD = FD(5439);
-     const qD = 5,
-       ID = 20,
-       cD = 20;
+     var sI = iI(45028);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L864-L866` → after: `L358-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L358-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L358-L368) · [Before (L864-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L864-L866)

```diff
-         manage: tD,
-         focusRequest: eD,
-         onFocused: yD
+         snapshot: JI,
+         set: iI,
+         badges: pI,
+         summary: rI,
+         retiresAtMs: mI,
+         nowMs: gI,
+         rarities: wI,
+         picked: uI,
+         onPick: xI,
+         dragProps: kI,
+         sectionRef: eI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L869-L892` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L371-L376) · [Before (L869-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L869-L892)

```diff
-         t: hD
-       } = (0, sD.I)(), rD = (0, UD.l)("players"), LD = (0, UD.l)("hiddenPlayerNames"), SD = (0, kD.useRef)(null), {
-         state: CD
-       } = tD, ZD = null === rD.localId ? null : null !== (JD = null === (FD = rD.byId[rD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, [VD] = (0, kD.useState)((() => (0, pD.r)(CD, ZD))), bD = (0, pD.n)(VD, CD, ZD), [TD, iD] = (0, kD.useState)(!1), m … [truncated]
-       (0, kD.useEffect)((() => {
-         var DD, JD;
-         if (null === eD) return;
-         const FD = null === (DD = SD.current) || void 0 === DD ? void 0 : DD.querySelector(`[data-lobby-manage-row="${CSS.escape(eD.name)}"]`);
-         null === FD || void 0 === FD || FD.scrollIntoView({
-           block: "center"
-         }), null === FD || void 0 === FD || null === (JD = FD.querySelector(".ProfilePreview")) || void 0 === JD || JD.focus({
-           preventScroll: !0
-         }), yD(eD.seq)
-       }), [null === eD || void 0 === eD ? void 0 : eD.seq]);
-       const ED = DD => (JD, FD) => (0, BD.jsx)(fD, {
-         name: JD,
- ... (8 more removed lines; see GitHub link above)
+         t: PI,
+         selectedLanguage: DI
+       } = (0, MI.D)(), LI = DI.code, HI = (0, sI.r)(JI, iI.scope), qI = null === mI || rI.mastered ? null : (0, KI.c)(mI, gI), hI = PI("achievements:toClaim", {
+         count: rI.toClaim.toLocaleString(LI)
+       });
+       return (0, NI.jsxs)("section", {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L894-L944` → after: `L378-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L378-L388) · [Before (L894-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L894-L944)

```diff
-         className: "LobbyManagePage LobbyManagePlayers",
-         children: [bD.here.length > 0 && (0, BD.jsxs)(nD.d, {
-           className: "LobbyManageBox",
-           children: [(0, BD.jsxs)("div", {
-             className: "LobbyManageBoxHeading",
-             children: [(0, BD.jsx)(xD.e, {
-               label: hD("lobbyManage:here"),
-               meta: CD.here.length
-             }), mD >= pD.o && !TD && (0, BD.jsxs)(dD.T, {
-               className: "LobbyManageTitleAction SmallTextLight",
-               padDestructive: !0,
-               disabled: tD.isPending("kickAll"),
-               onClick: () => {
-                 iD(!0)
-               },
-               children: [(0, BD.jsx)(uD.e, {
- ... (35 more removed lines; see GitHub link above)
+         className: "AchievementCabinetShelf",
+         children: [(0, NI.jsxs)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: [rI.mastered && (0, NI.jsx)(XI.d, {
+             name: "crown"
+           }), (0, NI.jsx)("span", {
+             children: (0, CI.A)(PI, iI.scope)
+           }), HI > 0 && (0, NI.jsx)("span", {
+             className: "AchievementCabinetShelfSecrets",
+             children: 1 === HI ? PI("achievements:secretsEarnedOne") : PI("achievements:secretsEarnedMany", {
+               count: HI.toLocaleString(LI)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L946-L963` → after: `L390-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L390-L395) · [Before (L946-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L946-L963)

```diff
-           }), (0, BD.jsx)(GD.c, {
-             names: bD.here,
-             cap: bD.here.length,
-             filterFrom: cD,
-             moreLabel: "",
-             renderRow: ED("here")
-           })]
-         }), bD.away.length > 0 && (0, BD.jsxs)(nD.d, {
-           className: "LobbyManageBox",
-           children: [(0, BD.jsx)(xD.e, {
-             label: hD("lobbyManage:notHere"),
-             meta: bD.away.length
-           }), (0, BD.jsx)(GD.c, {
-             names: bD.away,
-             cap: qD,
-             filterFrom: null,
- ... (2 more removed lines; see GitHub link above)
+           }), qI && (0, NI.jsx)("span", {
+             className: "AchievementCabinetShelfEndsIn",
+             children: (0, CI.r)(PI, LI, qI)
+           }), (0, NI.jsx)("span", {
+             className: EI()("AchievementCabinetShelfCount", {
+               Mastered: rI.mastered
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L965-L981` → after: `L397-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L397-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L397-L405) · [Before (L965-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L965-L981)

```diff
-             reveal: null !== (zD = null === eD || void 0 === eD ? void 0 : eD.name) && void 0 !== zD ? zD : null,
-             renderRow: ED("away")
-           })]
-         }), bD.banned.length > 0 && (0, BD.jsxs)(nD.d, {
-           className: "LobbyManageBox",
-           children: [(0, BD.jsx)(xD.e, {
-             label: hD("lobbyManage:banned"),
-             meta: bD.banned.length
-           }), (0, BD.jsx)(GD.c, {
-             names: bD.banned,
-             cap: qD,
-             filterFrom: ID,
-             moreLabel: hD("lobbyManage:allCount", {
-               count: bD.banned.length
-             }),
-             reveal: null !== (jD = null === eD || void 0 === eD ? void 0 : eD.name) && void 0 !== jD ? jD : null,
- ... (1 more removed lines; see GitHub link above)
+             children: PI("achievements:unlockedCount", {
+               unlocked: rI.unlocked,
+               total: rI.total
+             })
+           }), rI.toClaim > 0 && (0, NI.jsx)("span", {
+             className: "AchievementCabinetShelfClaim",
+             title: hI,
+             "aria-label": hI,
+             children: rI.toClaim.toLocaleString(LI)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L986-L1008` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L425-L426) · [Before (L986-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L986-L1008)

```diff
-   },
-   44790: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => nD
-     });
-     var kD = FD(66),
-       sD = FD(1447),
-       UD = FD(2772),
-       xD = FD(1902),
-       dD = FD(5340),
-       uD = FD(42306),
-       pD = FD(9546),
-       zD = FD(1761),
-       jD = FD(1862),
-       tD = FD(5051),
-       eD = FD(2204),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function SI(II) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1010-L1016` → after: `L428-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L428-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L428-L432) · [Before (L1010-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1010-L1016)

```diff
-         rule: FD,
-         value: kD,
-         status: UD,
-         pending: xD,
-         hiddenNames: dD,
-         PuD: uD,
-         onAction: eD
+         groups: JI,
+         rarities: iI,
+         picked: pI,
+         onPick: rI,
+         dragProps: mI
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1019-L1071` → after: `L435-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L435-L443) · [Before (L1019-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1019-L1071)

```diff
-         t: yD
-       } = (0, sD.I)(), LD = DD => uD(FD, DD), fD = (DD, JD) => {
-         eD(FD, DD, JD)
-       }, nD = (0, hD.b)(yD, FD.label, dD), qD = FD.info ? (0, hD.b)(yD, FD.info, dD) : void 0, ID = FD.placeholder ? (0, hD.b)(yD, FD.placeholder, dD) : void 0, cD = (null !== (JD = FD.options) && void 0 !== JD ? JD : []).map((DD => ({
-         value: DD.value,
-         label: (0, hD.b)(yD, DD.label, dD)
-       }))), CD = Math.max(0, ...cD.map((DD => function(DD) {
-         let JD = 0;
-         for (const FD of DD) JD += BD.test(FD) ? 2 : 1;
-         return JD
-       }(DD.label)))), ZD = UD && (0, GD.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, GD.jsx)(rD.d, {
-           status: UD
-         })
-       }), VD = (0, GD.jsxs)("div", {
- ... (37 more removed lines; see GitHub link above)
+         t: EI,
+         selectedLanguage: gI
+       } = (0, MI.D)();
+       return (0, NI.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, NI.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: (0, NI.jsx)("span", {
+             children: EI("achievements:limitedTime")
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1073-L1114` → after: `L445-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L445-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L445-L473) · [Before (L1073-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1073-L1114)

```diff
-         }), ("number" === FD.kind || "text" === FD.kind) && (0, GD.jsx)(rD.f, {
-           value: null === kD ? "" : String(kD),
-           placeholder: ID,
-           ariaLabel: nD,
-           onSave: DD => {
-             const JD = DD.trim(),
-               kD = Number(JD);
-             return LD("number" === FD.kind && "" !== JD && Number.isFinite(kD) ? kD : JD)
-           }
-         }), "action" === FD.kind && (0, GD.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [cD.length > 3 && (0, GD.jsx)(tD.e, {
-             options: cD,
-             value: {
-               value: "",
-               label: null !== ID && void 0 !== ID ? ID : nD
- ... (26 more removed lines; see GitHub link above)
+         }), JI.map((II => {
+           var JI;
+           let {
+             set: wI,
+             badges: MI
+           } = II;
+           return (0, NI.jsxs)("div", {
+             className: "AchievementCabinetLimitedTimeGroup",
+             children: [wI && (0, NI.jsx)("span", {
+               className: "AchievementCabinetLimitedTimeGame",
+               children: (0, CI.A)(EI, wI.scope)
+             }), (0, NI.jsx)(FI.d, {
+               level: 3,
+               surface: "panel",
+               className: "AchievementCabinetShelfItems",
+               children: MI.map((II => {
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1116` → after: `L475-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L475-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L475-L477) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1116)

```diff
-     }));
+     }
+     var TI = iI(45082),
+       dI = iI(38638);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1120-L1122` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L481-L482) · [Before (L1120-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1120-L1122)

```diff
-         names: JD,
-         pending: FD,
-         onAction: UD
+         tabs: JI,
+         onPick: iI
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1124-L1129` → after: `L484-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L484-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L484-L501) · [Before (L1124-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1124-L1129)

```diff
-       const {
-         t: xD
-       } = (0, sD.I)(), dD = (0, kD.useRef)(null), [uD, pD] = (0, kD.useState)(""), zD = () => {
-         const DD = uD.trim();
-         "" !== DD && (UD(DD, "add"), dD.current && (dD.current.value = ""), pD(""))
-       };
+       const rI = (0, pI.useRef)(null),
+         mI = JI.map((II => II.value)).join(),
+         {
+           before: gI,
+           after: wI
+         } = (0, kI.e)(rI, "x", mI),
+         MI = (II, JI) => {
+           const iI = rI.current,
+             pI = II * iI.clientWidth * .75,
+             mI = (0, kI.c)(iI, "x", iI.scrollLeft + pI),
+             EI = II < 0 ? iI.firstElementChild : iI.lastElementChild;
+           (II < 0 ? !mI.before : !mI.after) && EI instanceof HTMLElement && document.activeElement === JI && JI.matches(":focus-visible") && EI.focus({
+             preventScroll: !0
+           }), iI.scrollBy({
+             left: pI,
+             behavior: "smooth"
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1131-L1142` → after: `L503-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L503-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L503-L516) · [Before (L1131-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1131-L1142)

```diff
-         className: "LobbyManageNames",
-         children: [JD.map((DD => (0, GD.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, GD.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: DD
-           }), (0, GD.jsx)(jD.l, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: xD("lobbyManage:removeName", {
-               name: DD
-             }),
-             disabled: FD,
+         className: "AchievementSetPickerFrame",
+         children: [gI && (0, NI.jsx)(OI, {
+           direction: -1,
+           onClick: MI
+         }), (0, NI.jsx)("div", {
+           ref: rI,
+           className: EI()("AchievementSetPicker", {
+             FadeBefore: gI,
+             FadeAfter: wI
+           }),
+           children: JI.map((II => (0, NI.jsxs)("button", {
+             type: "button",
+             className: "AchievementSetPickerChip",
+             onMouseDown: DI.cb,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1144-L1158` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L518) · [Before (L1144-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1144-L1158)

```diff
-               UD(DD, "remove")
-             },
-             children: (0, GD.jsx)(yD.e, {
-               name: "xmark"
-             })
-           })]
-         }, DD))), (0, GD.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [(0, GD.jsx)(eD.b, {
-             domRef: dD,
-             placeholderText: xD("lobbyManage:namePlaceholder"),
-             ariaLabel: xD("lobbyManage:namePlaceholder"),
-             maxLength: 32,
-             onValueChange: DD => {
-               pD(DD)
+               iI(II.value)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1160-L1166` → after: `L520-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L520-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L520-L526) · [Before (L1160-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1160-L1166)

```diff
-             onEnter: zD
-           }), (0, GD.jsx)(jD.l, {
-             className: "SmallTextLight",
-             disabled: FD || "" === uD.trim(),
-             onClick: zD,
-             children: xD("lobbyManage:addHere")
-           })]
+             children: [(0, NI.jsx)(dI.b, {
+               icon: II.icon
+             }), II.label]
+           }, II.value)))
+         }), wI && (0, NI.jsx)(OI, {
+           direction: 1,
+           onClick: MI
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1174-L1175` → after: `L533-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L533-L534) · [Before (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1174-L1175)

```diff
-         manage: JD,
-         rowsShown: FD
+         direction: JI,
+         onClick: iI
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1179-L1251` → after: `L538-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L538-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L538-L549) · [Before (L1179-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1179-L1251)

```diff
-       } = (0, sD.I)(), zD = (0, UD.l)("hiddenPlayerNames"), {
-         rules: jD
-       } = JD.state, tD = (0, uD.f)(), eD = DD => {
-         const JD = tD.get(DD.key);
-         return void 0 === JD ? DD.value : JD
-       }, yD = (0, fD.d)(jD, eD), [hD] = (0, kD.useState)((() => (0, fD.b)(yD).map((DD => DD.key)))), rD = FD === 1 / 0 ? null : new Set(hD.slice(0, FD)), BD = DD => null === rD || rD.has(DD.key), {
-         hold: SD
-       } = tD, nD = (0, kD.useCallback)(((DD, FD) => {
-         (0, xD.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
-           value: DD.key
-         });
-         const kD = JD.send({
-           type: "setRule",
-           key: DD.key,
-           value: FD
- ... (57 more removed lines; see GitHub link above)
+       } = (0, MI.D)();
+       return (0, NI.jsx)("button", {
+         type: "button",
+         className: EI()("AchievementSetPickerArrow", JI < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": pI(JI < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: II => {
+           iI(JI, II.currentTarget)
+         },
+         children: (0, NI.jsx)(XI.d, {
+           name: JI < 0 ? "caret-left" : "caret-right"
+         })
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1254-L1261` → after: `L552-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L552-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L552-L557) · [Before (L1254-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1254-L1261)

```diff
-   },
-   44770: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => UD,
-       f: () => xD
-     });
-     var kD = FD(424),
-       sD = FD(1447);
+     var YI = iI(45091),
+       RI = iI(45099);
+     const QI = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
+       UI = .6,
+       lI = 120,
+       vI = "creatorGames";
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1263-L1274` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L559-L560) · [Before (L1263-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1263-L1274)

```diff
-     function UD(DD, JD, FD) {
-       return JD.map((JD => {
-         if ("string" === typeof JD) return JD;
-         const kD = "str" in JD ? JD.str : JD;
-         return "string" === typeof kD ? kD : "entityName" in kD ? kD.entityName : "translationKey" in kD ? DD(kD.translationKey, (0, sD.u)(kD.params, FD)) : ""
-       })).join("")
-     }
- 
-     function xD(DD, JD, FD, UD, xD) {
-       return xD - UD < 6e4 ? DD(`${FD}JustNow`) : DD(FD, {
-         time: (0, kD.hb)((0, sD.s)(JD, FD), UD, xD)
-       })
+     function zI(II, JI) {
+       return JI.offsetHeight + (parseFloat(getComputedStyle(II).rowGap) || 0)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1290-L1294` → after: `L563-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L563-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L563-L577) · [Before (L1290-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1290-L1294)

```diff
-     function sD(DD, JD) {
-       return kD.map((FD => {
-         let {
-           group: kD,
-           title: sD
+     function BI(II) {
+       let {
+         snapshot: JI,
+         context: iI,
+         openOnKey: mI = null,
+         tabsInMenuBar: DI
+       } = II;
+       const {
+         t: LI
+       } = (0, MI.D)(), [XI, HI] = (0, pI.useState)(null), qI = (0, pI.useRef)(null), hI = (0, pI.useRef)(null), cI = (0, pI.useRef)(null), nI = (0, pI.useRef)(null), FI = (0, pI.useRef)(null), VI = (0, pI.useRef)(null), bI = (0, KI.r)(JI.shown.sets), WI = (0, pI.useMemo)((() => ( … [truncated]
+         const [iI, rI] = (0, pI.useState)(null), mI = JI && !1 !== iI, {
+           cabinet: EI,
+           column: gI,
+           showcase: wI,
+           shelves: MI
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1296-L1300` → after: `L579-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L579-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L579-L606) · [Before (L1296-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1296-L1300)

```diff
-         const UD = DD.filter((DD => DD.group === kD && void 0 === DD.parent)).map((FD => {
-           const kD = !0 === JD(FD) ? DD.filter((DD => DD.parent === FD.key)) : [];
-           return {
-             rule: FD,
-             children: kD
+         (0, pI.useLayoutEffect)((() => {
+           const II = EI.current,
+             JI = gI.current,
+             iI = wI.current;
+           if (null === II || null === JI || null === iI) return;
+           const pI = () => {
+             const pI = window.matchMedia(QI).matches ? II.clientHeight * UI : 0;
+             rI(JI.clientHeight - pI - zI(JI, iI) >= lI)
+           };
+           pI();
+           const mI = new ResizeObserver(pI);
+           return mI.observe(JI), mI.observe(iI), () => {
+             mI.disconnect()
+           }
+         }), [EI, gI, wI, mI]);
+         const uI = (0, pI.useRef)(null);
+ ... (12 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1303-L1306` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L649-L650) · [Before (L1303-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1303-L1306)

```diff
-         return {
-           group: kD,
-           title: sD,
-           items: UD
+         return () => {
+           cancelAnimationFrame(II)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1308-L1316` → after: `L652-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L652-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L652-L674) · [Before (L1308-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1308-L1316)

```diff
-       }))
-     }
- 
-     function UD(DD) {
-       return DD.flatMap((DD => {
-         let {
-           items: JD
-         } = DD;
-         return JD.flatMap((DD => {
+       }), []);
+       const uJ = null !== XI && void 0 !== XI ? XI : wJ.key,
+         xJ = null === uJ ? null : (0, PI.h)(iJ, uJ),
+         kJ = (0, pI.useCallback)(((II, JI) => {
+           HI(II), mJ(null), gJ(!0), null !== JI && window.matchMedia(QI).matches && requestAnimationFrame((() => {
+             var II;
+             !0 === (null === (II = (0, uI.r)()) || void 0 === II ? void 0 : II.badgePickScrollsOnlyUnderSheet) ? function(II, JI) {
+               const iI = null === JI || void 0 === JI ? void 0 : JI.querySelector(".AchievementCabinetDetail");
+               if (!JI || !iI) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
+               const pI = JI.getBoundingClientRect().bottom - iI.offsetHeight,
+                 rI = II.getBoundingClientRect().bottom + 8 - pI;
+               var mI;
+               rI > 0 && (null === (mI = II.closest(".AchievementCabinetShelves")) || void 0 === mI || mI.scrollBy({
+                 top: rI,
+                 behavior: "smooth"
+               }))
+ ... (7 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1318-L1319` → after: `L676-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L676-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L676-L677) · [Before (L1318-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1318-L1319)

```diff
-             rule: JD,
-             children: FD
+             set: JI,
+             summary: iI
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1321-L1323` → after: `L679-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L679-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L679-L827) · [Before (L1321-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1321-L1323)

```diff
-           return [JD, ...FD]
-         }))
-       }))
+           return {
+             value: JI.scope,
+             icon: iI.mastered ? "crown" : JI.scope === gI.mb ? "user" : "gamepad",
+             label: (0, CI.A)(LI, JI.scope)
+           }
+         }));
+       (0, YI.c)(JI).length > 0 && eJ.push({
+         value: vI,
+         icon: "hammer",
+         label: LI("achievements:creatorGames")
+       });
+       const PJ = (0, eI.c)({
+           pages: eJ.map((II => II.value)),
+           bodyRef: qI,
+           innerRef: hI,
+           tabsRef: VI,
+ ... (133 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1326` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L830) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1326)

```diff
-   44760: (DD, JD, FD) => {
+   45015: (II, JI, iI) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1328` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L832) · [Before (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1328)

```diff
-       e: () => UD
+       c: () => rI
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1330-L1331` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L834) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1330-L1331)

```diff
-     var kD = FD(66),
-       sD = FD(6184);
+     var pI = iI(66);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1333-L1341` → after: `L836-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L836-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L836-L922) · [Before (L1333-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1333-L1341)

```diff
-     function UD(DD, JD) {
-       const [FD, UD] = (0, kD.useState)(DD), xD = FD >= JD;
-       return xD && FD !== 1 / 0 && UD(1 / 0), (0, kD.useLayoutEffect)((() => {
-         if (xD) return;
-         let DD = !0;
-         return (0, sD.g)().then((() => {
-           DD && UD((DD => DD + 1))
-         })), () => {
-           DD = !1
+     function rI(II) {
+       let {
+         pages: JI,
+         bodyRef: iI,
+         innerRef: rI,
+         tabsRef: mI,
+         mountedCount: EI,
+         lastMounted: gI,
+         placeFocused: wI
+       } = II;
+       const MI = (0, pI.useRef)(new Map),
+         [uI, xI] = (0, pI.useState)(null),
+         kI = (0, pI.useRef)(uI),
+         eI = (0, pI.useRef)(0),
+         [PI, DI] = (0, pI.useState)(JI[0]),
+         LI = null !== uI && void 0 !== uI ? uI : JI.includes(PI) ? PI : JI[0],
+ ... (71 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L1343` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/356.js#L924) · [Before (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/356.js#L1343)

```diff
-       }), [FD, xD]), xD ? 1 / 0 : FD
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L233) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/357.js#L4)

```diff
-   45589: (DD, JD, FD) => {
+   45178: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LobbyManageView: () => WI
+     });
+     var pI = iI(66),
+       rI = iI(2048),
+       mI = iI(42792),
+       EI = iI(4398),
+       gI = iI(4405),
+       wI = iI(42649),
+       MI = iI(1427),
+       uI = iI.n(MI),
+       xI = iI(1566),
+       kI = iI(39137),
+       eI = iI(1908),
+       PI = iI(2021),
+ ... (214 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L187-L278` → after: `L237-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/357.js#L237-L239) · [Before (L187-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/357.js#L187-L278)

```diff
-     var kD = FD(12684),
-       sD = FD(12723);
-     const UD = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0],
-       [0, -1, 0]
-     ];
-     var xD = FD(12730),
-       dD = FD(45434),
-       uD = FD(12728);
-     const pD = {
-       1: [0, -1],
-       2: [-1, 0],
- ... (76 more removed lines; see GitHub link above)
+     var pI = iI(66);
+ 
+     function rI(II) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L280-L281` → after: `L241-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L241-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/357.js#L241-L247) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/357.js#L280-L281)

```diff
-         rot: UD,
-         half: xD
+         pages: JI,
+         bodyRef: iI,
+         innerRef: rI,
+         tabsRef: mI,
+         mountedCount: EI,
+         lastMounted: gI,
+         placeFocused: wI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L283-L340` → after: `L249-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L249-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/357.js#L249-L325) · [Before (L283-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/357.js#L283-L340)

```diff
-       const [dD, uD] = (0, cD.j)(UD, xD), pD = VD(DD, JD + dD, FD, kD + uD);
-       return null !== pD && pD.rot === UD && pD.half === cD.n[xD]
-     }
-     var iD = FD(12793);
-     var mD = FD(45623),
-       KD = FD(12740);
- 
-     function ED(DD) {
-       const JD = kD.h[DD];
-       if (void 0 === JD || 0 === DD) return null;
-       const {
-         rootName: FD,
-         rot: sD,
-         open: UD,
-         metaStr: xD
-       } = JD.meta;
- ... (42 more removed lines; see GitHub link above)
+       const MI = (0, pI.useRef)(new Map),
+         [uI, xI] = (0, pI.useState)(null),
+         kI = (0, pI.useRef)(uI),
+         eI = (0, pI.useRef)(0),
+         [PI, DI] = (0, pI.useState)(JI[0]),
+         LI = null !== uI && void 0 !== uI ? uI : JI.includes(PI) ? PI : JI[0],
+         XI = (0, pI.useRef)(wI);
+       XI.current = wI;
+       const HI = II => {
+           kI.current = II, xI(II)
+         },
+         qI = II => {
+           var JI;
+           const pI = iI.current,
+             rI = MI.current.get(II);
+           void 0 !== rI && (!0 !== (null === (JI = XI.current) || void 0 === JI ? void 0 : JI.call(XI, rI)) && (null === rI.previousElementSibling ? pI.scrollTop = 0 : rI.scrollIntoView({
+ ... (61 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L4)

```diff
-   45406: (DD, JD, FD) => {
+   45036: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L8-L12)

```diff
-       h: () => jD,
-       l: () => dD,
-       n: () => LD,
-       q: () => uD,
-       r: () => tD
+       h: () => MI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14-L29` → after: `L10-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L10-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L10-L59) · [Before (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L14-L29)

```diff
-     var kD = FD(12773),
-       sD = FD(12684);
-     const UD = kD.m.map((DD => {
-         const JD = (0, kD.h)(DD.source, DD.reach).map((DD => sD.h[DD].id)),
-           FD = "water" === DD.family;
-         return Object.freeze({
-           name: DD.kind,
-           family: DD.family,
-           reach: DD.reach,
-           stepTicks: FD ? 5 : 10,
-           slopeDistance: FD ? 4 : 2,
-           sourceId: sD.h[DD.source].id,
-           fallingId: sD.h[(0, kD.d)(DD.source)].id,
-           flowingIds: Object.freeze(JD),
-           makesSources: "placedWater" === DD.kind,
-           stillId: sD.h[DD.still].id
+     var pI = iI(66),
+       rI = iI(1566),
+       mI = iI(2008),
+       EI = iI(45023),
+       gI = iI(42071),
+       wI = iI(1453);
+ 
+     function MI(II) {
+       const [JI, iI] = (0, pI.useState)(null), [rI, mI] = (0, pI.useState)(null);
+       return {
+         claiming: JI === II,
+         failed: rI === II,
+         send: JI => {
+           iI(II), mI(null), JI().catch((JI => {
+             console.warn("Couldn't claim achievements", JI), mI(II)
+           })).finally((() => {
+ ... (34 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L31-L46` → after: `L61-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L61-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L61-L176) · [Before (L31-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L31-L46)

```diff
-       })),
-       xD = new Map;
-     for (const fD of UD) xD.set(fD.sourceId, Object.freeze({
-       kind: fD,
-       state: "source",
-       distance: 0
-     })), xD.set(fD.fallingId, Object.freeze({
-       kind: fD,
-       state: "falling",
-       distance: 0
-     })), fD.flowingIds.forEach(((DD, JD) => {
-       xD.set(DD, Object.freeze({
-         kind: fD,
-         state: "flowing",
-         distance: JD + 1
-       }))
+       }) : null
+     }
+ 
+     function xI(II) {
+       let {
+         snapshot: JI,
+         claims: iI,
+         className: pI,
+         failedClassName: EI
+       } = II;
+       const {
+         t: gI,
+         selectedLanguage: uI
+       } = (0, rI.D)(), xI = MI("all"), kI = JI.claimable.length;
+       return 0 === kI ? null : (0, wI.jsxs)(wI.Fragment, {
+         children: [(0, wI.jsx)(mI.p, {
+ ... (100 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L50-L75` → after: `L180-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L180-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L180-L232) · [Before (L50-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L50-L75)

```diff
-       return UD.find((JD => JD.name === DD))
-     }
- 
-     function uD(DD) {
-       return null === DD ? void 0 : xD.get(DD)
-     }
-     const pD = new Uint8Array(65536);
-     for (const [fD, nD] of xD) pD[fD] = "source" === nD.state ? 1 : 2;
-     const zD = new Map;
-     for (const fD of UD) zD.set(fD.stillId, fD.family);
- 
-     function jD(DD) {
-       var JD, FD;
-       return null !== (JD = null === (FD = uD(DD)) || void 0 === FD ? void 0 : FD.kind.family) && void 0 !== JD ? JD : tD(DD)
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       let {
+         view: JI
+       } = II;
+       const {
+         t: iI,
+         selectedLanguage: pI
+       } = (0, EI.D)(), rI = null === JI.unlockedAt;
+       return (0, kI.jsxs)(gI.d, {
+         level: 2,
+         surface: rI ? "panel" : "card",
+         className: mI()("AchievementRow", {
+           Locked: rI
+         }),
+         children: [(0, kI.jsx)(wI.b, {
+           className: "AchievementRowIcon",
+           scope: JI.scope,
+ ... (37 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L78-L82` → after: `L235-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L235-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L235-L480) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L78-L82)

```diff
-       return JD && "water" === DD ? yD : 0
-     }
-     const rD = 64,
-       GD = 15,
-       BD = 128;
+       return null !== JI && II.achName.toLowerCase() === JI.toLowerCase()
+     }
+     var kI = iI(5608),
+       eI = iI(5038),
+       PI = iI(1481),
+       DI = iI(2253),
+       LI = iI(45051),
+       XI = iI(1453);
+ 
+     function HI(II) {
+       let {
+         friends: JI,
+         achievementKey: iI,
+         companion: pI
+       } = II;
+       const {
+ ... (230 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L85-L94` → after: `L483-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L483-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L483-L504) · [Before (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L85-L94)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SD() + 1,
-         JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.c,
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.b;
-       const sD = new Uint8Array(DD);
-       for (const kD of UD) {
-         const UD = ("water" === kD.family ? 1 : 2) << 4,
-           uD = JD && "water" === kD.family ? BD : 0,
-           pD = UD | uD | hD(kD.family, JD);
-         for (const JD of [kD.stillId, kD.sourceId]) JD < DD && (sD[JD] = pD);
-         for (const JD of [kD.fallingId, ...kD.flowingIds]) JD < DD && (sD[JD] = FD ? UD | uD | rD | ("flowing" !== (dD = xD.get(JD)).state ? 0 : 2 + Math.round(12 * dD.distance / dD.kind.reach)) : pD)
+       const [II, JI] = (0, pI.useState)(gI > 0);
+       return (0, pI.useEffect)((() => {
+         const II = () => {
+           JI(gI > 0)
+         };
+         return II(), wI.add(II), () => {
+           wI.delete(II)
+         }
+       }), []), II
+     }
+     async function xI(II) {
+       MI(gI + 1);
+       try {
+         const JI = {
+             achKeys: [...II]
+           },
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L96` → after: `L506-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L506-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L506-L520) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L96)

```diff
-       var dD;
+     }
+   },
+   45091: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => EI,
+       c: () => mI
+     });
+     var pI = iI(4566);
+ 
+     function rI(II, JI) {
+       let iI = 0;
+       for (const mI in II.unlocks) {
+         var rI;
+         (null === (rI = (0, pI.j)(mI)) || void 0 === rI ? void 0 : rI.scope) === JI && iI++
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L101-L103` → after: `L591-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L591-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/358.js#L591-L1243) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/358.js#L101-L103)

```diff
-       let DD = 0;
-       for (const JD of UD) DD = Math.max(DD, JD.stillId, JD.sourceId, JD.fallingId, ...JD.flowingIds);
-       return DD
+       const {
+         userContext: II,
+         isUserContextUpdating: JI
+       } = (0, mI.b)(), [iI, wI] = (0, pI.useState)(null);
+       return (0, pI.useEffect)((() => {
+         if (JI) return;
+         let iI = !0;
+         return wI(null),
+           function(II, JI) {
+             var iI;
+             if ((null === (iI = gI) || void 0 === iI ? void 0 : iI.userContext) === II && JI - gI.requestedAtMs < EI) return gI.response;
+             const pI = rI.e.makeSocialApiRequest("/social/get-friends-achievements", II, {}),
+               mI = {
+                 userContext: II,
+                 response: pI,
+                 requestedAtMs: JI
+ ... (637 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L4)

```diff
-   45703: (DD, JD, FD) => {
+   45132: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L6-L7)

```diff
-       e: () => fD,
-       g: () => LD
+       d: () => gI,
+       g: () => EI,
+       i: () => mI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L9-L19` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L10-L11) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L9-L19)

```diff
-     var kD = FD(43307),
-       sD = FD(43310),
-       UD = FD(43112),
-       xD = FD(43276),
-       dD = FD(43305),
-       uD = FD(43300),
-       pD = FD(43163),
-       zD = FD(43177),
-       jD = FD(43403),
-       tD = FD(43494),
-       eD = FD(43360);
+     const pI = 5e3;
+     let rI = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L21-L32` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L13-L16) · [Before (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L21-L32)

```diff
-     function yD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const kD = JD.width,
-         sD = JD.height;
-       if (DD instanceof Float32Array) {
-         let JD = DD.byteLength / DD.BYTES_PER_ELEMENT;
-         const FD = new Uint8Array(JD);
-         for (; --JD >= 0;) {
-           let kD = DD[JD];
-           kD < 0 ? kD = 0 : kD > 1 && (kD = 1), FD[JD] = 255 * kD
-         }
-         DD = FD
+     function mI(II) {
+       rI = {
+         key: II,
+         atMs: performance.now()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L34-L43` → after: `L18-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L18-L80) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L34-L43)

```diff
-       const UD = document.createElement("canvas");
-       UD.width = kD, UD.height = sD;
-       const xD = UD.getContext("2d");
-       if (!xD) return null;
-       const dD = xD.createImageData(kD, sD);
-       if (dD.data.set(DD), xD.putImageData(dD, 0, 0), FD) {
-         const DD = document.createElement("canvas");
-         DD.width = kD, DD.height = sD;
-         const JD = DD.getContext("2d");
-         return JD ? (JD.translate(0, sD), JD.scale(1, -1), JD.drawImage(UD, 0, 0), DD.toDataURL("image/png")) : null
+     }
+ 
+     function EI() {
+       return rI && performance.now() - rI.atMs < pI ? rI.key : null
+     }
+ 
+     function gI() {
+       rI = null
+     }
+   },
+   46256: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LegacyAchievementsMenuBody: () => CI,
+       LegacyAchievementsTabLabel: () => hI,
+       LegacyAchievementsTabShown: () => cI,
+       default: () => KI
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L45` → after: `L82-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L82-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L82-L105) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L45)

```diff
-       return UD.toDataURL("image/png")
+     };
+ 
+     function KI() {
+       const II = (0, uI.f)(),
+         JI = (0, uI.j)(),
+         iI = (0, PI.i)(),
+         [rI] = (0, pI.useState)(XI.g);
+       (0, pI.useEffect)((() => {
+         (0, wI.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, XI.d)()
+       }), []);
+       const mI = (0, LI.g)(JI ? null : DI.e),
+         EI = (0, DI.i)("loaded" === mI.status ? mI.response : null, DI.d);
+       return JI || null !== EI.snapshot ? (0, HI.jsx)(CI, {
+         snapshot: JI ? II : EI.snapshot,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L49-L54` → after: `L109-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L109-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L109-L141) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L49-L54)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const kD = DD.getInternalTexture();
-       if (!kD) return null;
-       const sD = DD._readPixelsSync(JD, FD);
-       return sD ? yD(sD, DD.getSize(), kD.invertY) : null
+       let {
+         failed: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, gI.D)();
+       return (0, HI.jsx)("div", {
+         className: "AchievementsMenu",
+         children: (0, HI.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, HI.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: JI && (0, HI.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: iI("achievements:loadFailed")
+             })
+ ... (17 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L57-L62` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L144) · [Before (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L57-L62)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const kD = DD.getInternalTexture();
-       if (!kD) return null;
-       const sD = await DD.readPixels(JD, FD);
-       return sD ? yD(sD, DD.getSize(), kD.invertY) : null
+       if (!MI.achievementClientState.setShowcase(II)) throw new Error("The showcase request wasn't sent")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L538-L539` → after: `L147-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L147-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/359.js#L147-L191) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/359.js#L538-L539)

```diff
-     function fD() {
-       SD || (SD = !0, (0, uD.c)("BABYLON.Texture", LD), BD.b._TextureParser = LD.Parse)
+     function CI(II) {
+       let {
+         snapshot: JI,
+         canChange: iI,
+         saveShowcase: pI = (iI ? nI : null),
+         claims: rI = (iI ? ZI : null),
+         friends: mI,
+         openOnKey: EI = null
+       } = II;
+       const {
+         t: wI
+       } = (0, gI.D)(), MI = {
+         claims: rI,
+         saveShowcase: pI,
+         rarities: (0, uI.b)(),
+         friends: mI
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L6)

```diff
-   45791: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => PD
+   45134: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       BloxdInformation: () => eI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L77` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L16) · [Before (L8-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L77)

```diff
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(41676),
-       dD = FD(1447),
-       uD = FD(1788),
-       pD = FD(6797),
-       zD = FD(44616),
-       jD = FD(424),
-       tD = FD(12636),
-       eD = FD(41669),
-       yD = FD(1349);
-     const hD = (0, kD.memo)((function(DD) {
-       let {
-         badge: JD,
-         rarities: FD,
- ... (54 more removed lines; see GitHub link above)
+     var pI = iI(1566),
+       rI = iI(66),
+       mI = iI(114),
+       EI = iI(2008),
+       gI = iI(870),
+       wI = iI(1908),
+       MI = iI(1453);
+     const uI = (0, rI.lazy)((() => Promise.all([iI.e(179), iI.e(728)]).then((() => iI(9778))))),
+       xI = (0, rI.lazy)((() => iI.e(182).then((() => iI(9797)))));
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L79-L133` → after: `L18-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L18-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L18-L39) · [Before (L79-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L79-L133)

```diff
-     function rD(DD, JD) {
-       let {
-         endsIn: FD = null,
-         ...kD
-       } = DD, {
-         endsIn: sD = null,
-         ...UD
-       } = JD;
-       return (0, jD.Ed)(kD, UD) && (0, jD.Ed)(FD, sD)
-     }
-     var GD = FD(1862),
-       BD = FD(1761),
-       LD = FD(44632),
-       SD = FD(44634),
-       fD = FD(44637),
-       nD = FD(44647),
- ... (39 more removed lines; see GitHub link above)
+     function kI() {
+       return (0, MI.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, MI.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, MI.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, MI.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, MI.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, MI.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L135-L165` → after: `L41-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L41-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L41-L70) · [Before (L135-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L135-L165)

```diff
-         }), (0, yD.jsxs)("div", {
-           ref: HD,
-           className: "AchievementCabinetDetailHead",
-           tabIndex: -1,
-           children: [(0, yD.jsx)(tD.d, {
-             className: "AchievementCabinetDetailIcon",
-             scope: ID.scope,
-             id: ID.id,
-             locked: mD,
-             hidden: ID.hidden
-           }), (0, yD.jsxs)("div", {
-             className: "AchievementCabinetDetailHeading",
-             children: [(0, yD.jsx)("span", {
-               className: "AchievementCabinetDetailTitle",
-               children: (0, eD.E)(BD, ID)
-             }), (0, yD.jsxs)("span", {
- ... (15 more removed lines; see GitHub link above)
+         }), (0, MI.jsx)("p", {
+           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
+         }), (0, MI.jsx)("p", {
+           children: (0, MI.jsx)("b", {
+             children: "Q: Can I remain anonymous?"
+           })
+         }), (0, MI.jsx)("p", {
+           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
+         }), (0, MI.jsx)("p", {
+           children: (0, MI.jsx)("b", {
+             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
+           })
+         }), (0, MI.jsx)("p", {
+           children: "A: Typically, only the first reporter will receive the reward."
+         }), (0, MI.jsx)("p", {
+           children: (0, MI.jsx)("b", {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L168-L212` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L73-L78) · [Before (L168-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L168-L212)

```diff
-         }), (KD || null !== YD) && (0, yD.jsxs)("p", {
-           className: "AchievementCabinetDetailDescription",
-           children: [KD, null !== YD && (0, yD.jsx)(TD, {
-             text: YD
-           })]
-         }), (0, yD.jsx)(VD, {
-           view: ID
-         }), MD && (0, yD.jsx)(cD.b, {
-           rarity: MD
-         }), null !== ID.companion && (0, yD.jsxs)("span", {
-           className: "AchievementCabinetDetailCompanion",
-           children: [(0, yD.jsx)(uD.e, {
-             name: "user-group"
-           }), BD("achievements:earnedWith", {
-             name: ID.companion
-           })]
- ... (29 more removed lines; see GitHub link above)
+         }), (0, MI.jsx)("p", {
+           children: (0, MI.jsx)("b", {
+             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
+           })
+         }), (0, MI.jsx)("p", {
+           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L217-L319` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L83) · [Before (L217-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L217-L319)

```diff
-     function VD(DD) {
-       let {
-         view: JD
-       } = DD;
-       const {
-         t: FD,
-         selectedLanguage: kD
-       } = (0, dD.I)();
-       return null !== JD.unlockedAt ? (0, yD.jsx)("span", {
-         className: "AchievementCabinetDetailDate",
-         children: JD.undated ? FD("achievements:earned") : FD("achievements:unlockedOn", {
-           date: (0, eD.c)(kD.code, JD.unlockedAt)
-         })
-       }) : JD.hidden ? (0, yD.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: FD("achievements:secretProgress")
- ... (87 more removed lines; see GitHub link above)
+     function eI() {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L322-L341` → after: `L86-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L86-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L86-L93) · [Before (L322-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L322-L341)

```diff
-       } = (0, dD.I)(), [pD, jD] = (0, kD.useState)(!1), tD = (0, qD.f)(), [eD, hD] = (0, kD.useState)(null), rD = DD => (0, zD.c)(JD, DD), LD = FD.showcase.some(rD), SD = !LD && FD.showcase.length >= xD.h;
-       return (0, yD.jsxs)(yD.Fragment, {
-         children: [(0, yD.jsx)(BD.f, {
-           tooltipInner: UD("achievements:showcaseFull"),
-           hideTooltip: !SD,
-           children: (0, yD.jsxs)(GD.X, {
-             className: "AchievementCabinetDetailAction",
-             active: LD,
-             disabled: SD || pD || tD,
-             onClick: () => {
-               const DD = JD.face.key;
-               jD(!0), hD(null), sD(LD ? FD.showcase.filter((DD => !rD(DD))) : [...FD.showcase, DD]).catch((JD => {
-                 console.warn("Couldn't save the achievement showcase", JD), hD(DD)
-               })).finally((() => {
-                 jD(!1)
-               }))
- ... (4 more removed lines; see GitHub link above)
+       } = (0, pI.D)(), [JI, iI] = (0, rI.useState)("partnersAndCredits"), eI = {
+         partnersAndCredits: {
+           title: mI.featureFlags.usePartnerLinks ? II("homePage:partnersAndCredits") : II("homePage:credits"),
+           content: (0, MI.jsxs)(MI.Fragment, {
+             children: [(0, MI.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: mI.featureFlags.usePartnerLinks ? II("homePage:partnersAndCredits") : II("homePage:credits")
+             }), mI.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L343-L367` → after: `L95-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L95-L102) · [Before (L343-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L343-L367)

```diff
-         }), eD === JD.face.key && (0, yD.jsx)("span", {
-           className: "AchievementCabinetDetailActionFailed",
-           children: UD("achievements:showcaseFailed")
-         })]
-       })
-     }
- 
-     function mD(DD) {
-       let {
-         groups: JD,
-         rarities: FD,
-         picked: kD,
-         onPick: sD,
-         dragProps: UD
-       } = DD;
-       const {
- ... (9 more removed lines; see GitHub link above)
+         },
+         bloxdIngameRules: {
+           title: II("homePage:bloxdIngameRules"),
+           content: (0, MI.jsxs)(MI.Fragment, {
+             children: [(0, MI.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: II("homePage:bloxdIngameRules")
+             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L369-L425` → after: `L104-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L104-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L104-L122) · [Before (L369-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L369-L425)

```diff
-         }), JD.map((DD => {
-           var JD;
-           let {
-             set: dD,
-             badges: pD
-           } = DD;
-           return (0, yD.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [dD && (0, yD.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, eD.u)(xD, dD.scope)
-             }), (0, yD.jsx)(CD.e, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: pD.map((DD => {
- ... (41 more removed lines; see GitHub link above)
+         },
+         privacyPolicy: {
+           title: II("homePage:privacyPolicy"),
+           content: (0, MI.jsx)(rI.Suspense, {
+             fallback: null,
+             children: (0, MI.jsx)(uI, {})
+           })
+         },
+         termsOfService: {
+           title: II("homePage:termsOfService"),
+           content: (0, MI.jsx)(rI.Suspense, {
+             fallback: null,
+             children: (0, MI.jsx)(xI, {})
+           })
+         },
+         securityExploitBounties: {
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L428-L431` → after: `L125-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L125-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L125-L146) · [Before (L428-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L428-L431)

```diff
-         className: "AchievementSetPickerFrame",
-         children: [hD && (0, yD.jsx)(ND, {
-           direction: -1,
-           onClick: GD
+         className: "BloxdInformation",
+         children: [(0, MI.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(eI).map((pI => (0, MI.jsx)(EI.V, {
+             active: JI === pI,
+             onClick: () => {
+               iI(pI)
+             },
+             children: II(eI[pI].title)
+           }, pI))), mI.featureFlags.usePartnerLinks && (0, MI.jsx)(MI.Fragment, {
+             children: (0, MI.jsxs)(EI.V, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, MI.jsx)(wI.d, {
+                 name: "arrow-up-right-from-square"
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L433-L783` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/360.js#L148-L149) · [Before (L433-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/360.js#L433-L783)

```diff
-           ref: jD,
-           className: UD()("AchievementSetPicker", {
-             FadeBefore: hD,
-             FadeAfter: rD
-           }),
-           children: [FD.map((DD => {
-             const FD = (0, ED.x)(JD, DD);
-             return (0, yD.jsx)(aD, {
-               name: (0, eD.u)(uD, DD.scope),
-               count: uD("achievements:unlockedCount", {
-                 unlocked: FD.unlocked,
-                 total: FD.total
-               }),
-               toClaim: FD.toClaim,
-               mastered: FD.mastered,
-               onClick: () => {
- ... (335 more removed lines; see GitHub link above)
+           className: "BloxdInformationText",
+           children: ["SiteUsed: ", gI.siteUsed, " | SubSiteUsed: ", gI.subsiteUsed]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/361.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/361.js#L4)

```diff
-   45796: (DD, JD, FD) => {
+   45140: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/361.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/361.js#L6)

```diff
-       LegacyShaderPackCategory: () => bD
+       blankPhotoCode: () => wI,
+       reportBlankPhoto: () => MI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L38` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/361.js#L9-L13) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L38)

```diff
-     var kD = FD(66),
-       sD = FD(1862),
-       UD = FD(1447),
-       xD = FD(105),
-       dD = FD(9478),
-       uD = FD(987),
-       pD = FD(5576),
-       zD = FD(9517),
-       jD = FD(9502),
-       tD = FD(5597),
-       eD = FD(9509),
-       yD = FD(5601),
-       hD = FD(7630),
-       rD = FD(9546),
-       GD = FD(44740),
-       BD = FD(9471),
- ... (15 more removed lines; see GitHub link above)
+     var pI = iI(2462),
+       rI = iI(1689),
+       mI = iI(114),
+       EI = iI(998),
+       gI = iI(6920);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L40-L41` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/361.js#L15-L16) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/361.js#L40-L41)

```diff
-     function VD(DD) {
-       return null !== DD && void 0 === DD.preset ? DD : null
+     function wI(II, JI, iI, pI, rI) {
+       return `${II}-${JI}-${null===iI?"noloss":iI>=pI?"loss_photo":`loss_${(0,gI.m)(pI-iI)}`}-${rI}`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L44-L204` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/361.js#L19-L24) · [Before (L44-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/361.js#L44-L204)

```diff
-     function bD(DD) {
-       var JD;
-       let {
-         setApplySettingsCallback: FD
-       } = DD;
-       const {
-         t: bD
-       } = (0, UD.I)(), TD = (0, LD.e)(), [iD, mD] = (0, kD.useState)(null), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(null), [RD] = (0, kD.useState)(uD.l), [HD, oD] = (0, kD.useState)(!1), [gD, vD] = (0, kD.useState)(!0), [P … [truncated]
-         loading: wD,
-         error: WD,
-         setError: AD,
-         onFiles: DJ
-       } = (0, BD.e)((async DD => {
-         const JD = await (0, dD.loadPageShaderPackCompiler)();
-         if (!JD) return void AD(bD("shaderPack:compilerUnavailable"));
-         MD(JD);
- ... (145 more removed lines; see GitHub link above)
+     function MI(II, JI, iI, gI) {
+       var MI, uI;
+       const xI = (0, mI.getOperatingSystem)(),
+         kI = "ios" === xI ? `ios_${(0,EI.e)()}` : xI,
+         eI = wI(null !== (MI = null === (uI = (0, rI.$)().gameRender()) || void 0 === uI ? void 0 : uI.renderer) && void 0 !== MI ? MI : "unknown", kI, gI, iI, JI);
+       (0, pI.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${II} times on ${(0,mI.getBrowserName)()}, then ${JI}`), eI)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L6)

```diff
-   45800: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       LegacyLobbyManageView: () => VD
+   45207: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => WI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L9-L46` → after: `L9-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L9-L54) · [Before (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L9-L46)

```diff
-       sD = FD(1902),
-       UD = FD(42447),
-       xD = FD(4173),
-       dD = FD(4177),
-       uD = FD(42306),
-       pD = FD(1319),
-       zD = FD.n(pD),
-       jD = FD(1447),
-       tD = FD(1788),
-       eD = FD(1875),
-       yD = FD(5340),
-       hD = FD(4850),
-       rD = FD(44760);
-     var GD = FD(44768),
-       BD = FD(44781),
-       LD = FD(44790),
- ... (22 more removed lines; see GitHub link above)
+       rI = iI(7172),
+       mI = iI(1566),
+       EI = iI(2734),
+       gI = iI(2243),
+       wI = iI(2048),
+       MI = iI(5605),
+       uI = iI(2008),
+       xI = iI(2021),
+       kI = iI(2640),
+       eI = iI(42526),
+       PI = iI(42542),
+       DI = iI(42538),
+       LI = iI(42530),
+       XI = iI(3112),
+       HI = iI(42649),
+       qI = iI(5608),
+ ... (30 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L48-L53` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L56-L60) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L48-L53)

```diff
-           page: JD,
-           manage: FD,
-           leaderboard: sD,
-           focusRequest: UD,
-           onFocused: xD,
-           ruleRowsShown: dD
+           refused: JI,
+           listed: iI,
+           here: pI,
+           friends: rI,
+           excluded: mI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L55-L58` → after: `L62-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L62-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L62-L139) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L55-L58)

```diff
-         return "leaderboard" === JD ? (0, fD.jsx)(kD.Suspense, {
-           fallback: (0, fD.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, fD.jsx)(eD.c, {})
+         const EI = cI(mI),
+           gI = II => II.filter((II => {
+             const JI = II.toLowerCase();
+             return !EI.has(JI) && (EI.add(JI), !0)
+           }));
+         return {
+           added: [],
+           refused: gI(JI),
+           listed: gI(iI),
+           suggested: gI([...pI, ...rI])
+         }
+       }({
+         refused: rI.refused.map((II => II.name)),
+         listed: uI,
+         here: rI.here.map((II => II.name)),
+         friends: bI.flatMap((II => "here" === II.place ? [] : [II.friend.name])),
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L60-L71` → after: `L141-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L141-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L141-L152) · [Before (L60-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L60-L71)

```diff
-           children: sD
-         }) : "joining" === JD ? (0, fD.jsx)(BD.d, {
-           manage: FD
-         }) : "rules" === JD ? (0, fD.jsx)(LD.d, {
-           manage: FD,
-           rowsShown: dD
-         }) : (0, fD.jsx)(GD.e, {
-           manage: FD,
-           focusRequest: UD,
-           onFocused: xD
-         })
-       }));
+           renderRow: tI
+         }), (0, NI.jsx)(CI.c, {
+           names: sI.suggested,
+           cap: yI,
+           filterFrom: null,
+           moreLabel: DI("lobbyManage:allCount", {
+             count: sI.suggested.length
+           }),
+           renderRow: tI
+         })]
+       })
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L75` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L156-L157) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L75)

```diff
-         page: JD
+         manage: JI,
+         listing: iI
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L79-L80` → after: `L161-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L161-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L161-L178) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L79-L80)

```diff
-       } = (0, jD.I)(), kD = nD[JD];
-       return (0, fD.jsxs)(fD.Fragment, {
+       } = (0, mI.D)(), rI = (II, iI) => ((0, wI.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: II
+       }), JI.send({
+         type: "setListing",
+         field: II,
+         value: iI
+       }, `listing:${II}`)), EI = II => {
+         const iI = JI.statusOf(`listing:${II}`);
+         return iI && !iI.ok && (0, NI.jsx)("div", {
+           className: "LobbyManageFieldError",
+           children: (0, NI.jsx)(CI.f, {
+             status: iI
+           })
+         })
+       };
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L82-L85` → after: `L180-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L180-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L180-L422) · [Before (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L82-L85)

```diff
-           name: kD.icon
-         }), " ", (0, fD.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: FD(kD.title)
+           label: pI("lobbyManage:inWorldsList")
+         }), (0, NI.jsxs)("div", {
+           className: "LobbyManageRuleRow",
+           children: [(0, NI.jsx)("div", {
+             className: "SliderText",
+             children: pI("lobbyManage:description")
+           }), (0, NI.jsx)(CI.i, {
+             value: iI.description,
+             ariaLabel: pI("lobbyManage:description"),
+             wide: !0,
+             onSave: II => rI("description", II)
+           })]
+         }), EI("description"), (0, NI.jsxs)("div", {
+           className: "LobbyManageRuleRow",
+           children: [(0, NI.jsx)("div", {
+             className: "SliderText",
+ ... (227 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L94-L150` → after: `L435-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L435-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L435-L536) · [Before (L94-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L94-L150)

```diff
-       } = (0, jD.I)(), {
-         pages: UD,
-         landing: xD
-       } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), tD = (0, kD.useRef)(new Map), [eD, GD] = (0, kD.useState)(null), BD = (0, kD.useRef)(eD), LD = (0, kD.useRef)(0), [CD, ZD] = (0, kD.useState)(UD[0]), VD = null !== eD && void 0 !== eD ? … [truncated]
-         const JD = (0, SD.b)((0, SD.d)(DD.manage.state.rules, (DD => DD.value)));
-         return Math.max(1, Math.ceil(JD.length / qD))
-       })), mD = TD.flatMap((DD => "rules" === DD ? Array(iD).fill(DD) : [DD])), KD = (0, rD.e)(1, mD.length), ED = mD.slice(0, KD), YD = new Set(ED), MD = KD < mD.length, ND = MD ? ED.filter((DD => "rules" === DD)).length * qD : 1 / 0, aD = (0, kD.useRef)(DD.focusRequest);
-       aD.current = DD.focusRequest;
-       const RD = DD => {
-           BD.current = DD, GD(DD)
-         },
-         HD = () => {
-           var DD, JD;
-           dD.current.style.scrollPaddingTop = `${null!==(DD=null===(JD=pD.current)||void 0===JD?void 0:JD.offsetHeight)&&void 0!==DD?DD:0}px`
-         },
-         oD = DD => {
- ... (41 more removed lines; see GitHub link above)
+       } = (0, mI.D)(), {
+         state: EI
+       } = iI, gI = (0, HI.d)(), uI = null !== (JI = EI.whitelist) && void 0 !== JI ? JI : [];
+       return (0, NI.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, NI.jsxs)(FI.c, {
+           className: "LobbyManageBox",
+           children: [(0, NI.jsx)(MI.e, {
+             label: rI("worldSocial:whoCanJoin")
+           }), (0, NI.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: rI(`worldSocial:${EI.visibility}`)
+           })]
+         }), "whitelist" === EI.visibility && EI.you.canEditWhitelist && (0, NI.jsx)(AI, {
+           state: EI,
+           lobbyName: pI,
+ ... (86 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L152-L156` → after: `L538-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L538-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L538-L589) · [Before (L152-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L152-L156)

```diff
-         onFocused: lD
-       } = DD, OD = (0, kD.useCallback)((DD => {
-         null !== BD.current && oD(BD.current), lD(DD)
-       }), [lD]);
-       (0, kD.useLayoutEffect)((() => {
+         t: eI
+       } = (0, EI.D)(), [PI, DI] = (0, pI.useState)(!1), [LI, XI] = (0, pI.useState)(""), HI = PI || null !== gI && JI.indexOf(gI) >= iI, qI = (HI || JI.length <= iI) && null !== rI && JI.length > rI, hI = LI.trim().toLowerCase();
+       let ZI = HI ? JI : JI.slice(0, iI);
+       return qI && "" !== hI && (ZI = ZI.filter((II => II.toLowerCase().includes(hI)))), (0, xI.jsxs)(xI.Fragment, {
+         children: [qI && (0, xI.jsx)(wI.e, {
+           className: "LobbyManageFilter",
+           placeholderText: eI("lobbyManage:findName"),
+           ariaLabel: eI("lobbyManage:findName"),
+           onValueChange: II => {
+             XI(II)
+           }
+         }), ZI.length > 0 && (0, xI.jsx)("div", {
+           className: "PlayerRows",
+           children: ZI.map(((II, JI) => kI(II, ZI.length - JI)))
+         }), !HI && JI.length > iI && (0, xI.jsx)("div", {
+           className: "LobbyManageMore",
+ ... (36 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L158-L164` → after: `L591-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L591-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L591-L694) · [Before (L158-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L158-L164)

```diff
-         null !== DD && (!MD || UD.indexOf(mD[KD - 1]) < UD.indexOf(DD)) && oD(DD)
-       }), [KD]), (0, kD.useEffect)((() => {
-         const DD = new ResizeObserver((() => {
-           null !== BD.current ? oD(BD.current) : HD()
-         }));
-         return DD.observe(dD.current), DD.observe(uD.current), () => {
-           DD.disconnect()
+         DI.current = null, null !== II && II !== LI.current.value && LI.current.onSave(II).then((() => {
+           PI.current && eI((II => II + 1))
+         }))
+       };
+       return (0, pI.useEffect)((() => {
+         null === DI.current && uI.current && (uI.current.value = JI)
+       }), [JI, kI]), (0, pI.useEffect)((() => () => {
+         PI.current = !1, XI()
+       }), []), (0, xI.jsx)("div", {
+         className: mI()("LobbyManageRuleInput", {
+           LobbyManageRuleInputWide: gI
+         }),
+         onBlur: XI,
+         children: (0, xI.jsx)(wI.e, {
+           domRef: uI,
+           defaultValue: JI,
+ ... (88 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L166-L170` → after: `L696-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L696-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L696-L890) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L166-L170)

```diff
-       }), []), (0, kD.useLayoutEffect)((() => {
-         const DD = pD.current,
-           JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SegmentedToggleOptionSelected");
-         JD && (DD.scrollLeft = Math.min(JD.offsetLeft, Math.max(DD.scrollLeft, JD.offsetLeft + JD.offsetWidth - DD.clientWidth)))
-       }), [VD]);
+       } else "banned" === cI.section ? null !== cI.bannedAt && (zI = (0, HI.f)(VI, bI.code, "lobbyManage:bannedAgo", cI.bannedAt, TI)) : "banned" === nI && (zI = VI("lobbyManageEntry:unbanned"));
+       return (0, hI.jsx)("div", {
+         className: "LobbyManagePlayerRow",
+         "data-lobby-manage-row": yI,
+         children: (0, hI.jsxs)(xI.f, {
+           playerSocialPreview: UI,
+           isFriend: QI,
+           onFriendRemoved: II => {
+             DI.d.removeFriendFromState(II)
+           },
+           status: zI,
+           opensProfileCard: !CI && (0, kI.l)(!0, yI, NI),
+           zIndex: AI,
+           children: [null !== WI && (0, hI.jsxs)("div", {
+             className: "LobbyManageButtons",
+             children: ["ban" === WI.kind && (0, hI.jsxs)(gI.Q, {
+ ... (179 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L173-L212` → after: `L893-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L893-L906) · [Before (L173-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L173-L212)

```diff
-         className: "MenuBody LobbyManageBody",
-         onScroll: () => {
-           null === BD.current ? vD() : Math.abs(dD.current.scrollTop - LD.current) > 1 && PD()
-         },
-         onClick: DD => {
-           var JD;
-           null !== (JD = pD.current) && void 0 !== JD && JD.contains(DD.target) || PD()
-         },
-         onFocus: DD => {
-           var JD;
-           const FD = null === BD.current ? null : tD.current.get(BD.current);
-           !FD || FD.contains(DD.target) || null !== (JD = pD.current) && void 0 !== JD && JD.contains(DD.target) || PD()
-         },
-         children: [UD.length > 1 && (0, fD.jsx)("div", {
-           ref: pD,
-           className: "LobbyManageChips",
- ... (24 more removed lines; see GitHub link above)
+         className: "LobbyManagePage LobbyManagePlayers",
+         children: [AI.here.length > 0 && (0, hI.jsxs)(cI.c, {
+           className: "LobbyManageBox",
+           children: [(0, hI.jsxs)("div", {
+             className: "LobbyManageBoxHeading",
+             children: [(0, hI.jsx)(EI.e, {
+               label: DI("lobbyManage:here"),
+               meta: ZI.here.length
+             }), WI >= MI.q && !VI && (0, hI.jsxs)(gI.S, {
+               className: "LobbyManageTitleAction SmallTextLight",
+               padDestructive: !0,
+               disabled: kI.isPending("kickAll"),
+               onClick: () => {
+                 bI(!0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L214-L231` → after: `L908-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L908-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L908-L937) · [Before (L214-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L214-L231)

```diff
-               className: "LobbyManageSection",
-               "data-pad-initial-area": FD || void 0,
-               children: [UD.length > 1 && (0, fD.jsx)("div", {
-                 className: "LobbyManageSectionHeading",
-                 "data-pad-focusable": FD || void 0,
-                 "data-pad-unavailable": FD || void 0,
-                 children: (0, fD.jsx)(yD.e, {
-                   label: (0, fD.jsx)(cD, {
-                     page: JD
-                   })
-                 })
-               }), (0, fD.jsx)(ID, {
-                 page: JD,
-                 manage: DD.manage,
-                 leaderboard: DD.leaderboard,
-                 focusRequest: DD.focusRequest,
- ... (2 more removed lines; see GitHub link above)
+               children: [(0, hI.jsx)(wI.d, {
+                 name: "person-falling-burst"
+               }), " ", DI("lobbyManage:kickAll")]
+             })]
+           }), VI && WI >= MI.q && (0, hI.jsxs)("div", {
+             className: "LobbyManageConfirm",
+             children: [(0, hI.jsx)("span", {
+               className: "LobbyManageConfirmText",
+               children: DI("lobbyManage:kickAllConfirm", {
+                 count: WI
+               })
+             }), (0, hI.jsxs)("div", {
+               className: "LobbyManageButtons",
+               children: [(0, hI.jsx)(gI.Q, {
+                 className: "LobbyManageIconButton SmallTextLight",
+                 analyticsClick: {
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L233-L234` → after: `L939-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L939-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L939-L981) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L233-L234)

```diff
-             }, JD)
-           }))
+             })]
+           }), GI && (0, hI.jsx)("div", {
+             className: "LobbyManageBoxStatus",
+             children: (0, hI.jsx)(qI.f, {
+               status: GI
+             })
+           }), (0, hI.jsx)(qI.c, {
+             names: AI.here,
+             cap: AI.here.length,
+             filterFrom: FI,
+             moreLabel: "",
+             renderRow: jI("here")
+           })]
+         }), AI.away.length > 0 && (0, hI.jsxs)(cI.c, {
+           className: "LobbyManageBox",
+           children: [(0, hI.jsx)(EI.e, {
+ ... (27 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L240-L243` → after: `L1118-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1118-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L1118-L1167) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L240-L243)

```diff
-       return void 0 === (null === DD || void 0 === DD ? void 0 : DD.page) ? null : {
-         page: DD.page,
-         seq: DD.seq
-       }
+       let {
+         names: JI,
+         pending: iI,
+         onAction: mI
+       } = II;
+       const {
+         t: EI
+       } = (0, rI.D)(), gI = (0, pI.useRef)(null), [wI, MI] = (0, pI.useState)(""), uI = () => {
+         const II = wI.trim();
+         "" !== II && (mI(II, "add"), gI.current && (gI.current.value = ""), MI(""))
+       };
+       return (0, XI.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [JI.map((II => (0, XI.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, XI.jsx)("span", {
+ ... (34 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L248` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L1173-L1174) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L248)

```diff
-         leaderboard: JD
+         manage: JI,
+         rowsShown: iI
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L250-L274` → after: `L1176-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1176-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/362.js#L1176-L1272) · [Before (L250-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/362.js#L250-L274)

```diff
-       const FD = (0, uD.e)(),
-         pD = (0, dD.f)((0, UD.c)()),
-         zD = (0, xD.l)(),
-         [jD, tD] = (0, kD.useState)((() => ZD(zD))),
-         [eD, yD] = (0, kD.useState)(null);
-       return (0, kD.useEffect)((() => {
-         null === zD && (0, sD.reportAnalyticsClick)({
-           id: "lobby_manage.open",
-           value: "menu_tab"
-         })
-       }), []), (0, kD.useEffect)((() => {
-         null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : ZD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
-           name: zD.focusName,
-           seq: zD.seq
-         }) : (0, xD.i)(zD.seq))
-       }), [null === zD || void 0 === zD ? void 0 : zD.seq]), null === FD ? null : (0, fD.jsx)("div", {
- ... (9 more removed lines; see GitHub link above)
+       const {
+         t: MI
+       } = (0, rI.D)(), uI = (0, mI.n)("hiddenPlayerNames"), {
+         rules: xI
+       } = JI.state, kI = (0, wI.d)(), eI = II => {
+         const JI = kI.get(II.key);
+         return void 0 === JI ? II.value : JI
+       }, PI = (0, ZI.c)(xI, eI), [DI] = (0, pI.useState)((() => (0, ZI.b)(PI).map((II => II.key)))), LI = iI === 1 / 0 ? null : new Set(DI.slice(0, iI)), HI = II => null === LI || LI.has(II.key), {
+         hold: hI
+       } = kI, KI = (0, pI.useCallback)(((II, iI) => {
+         (0, EI.reportAnalyticsClick)({
+           id: "lobby_manage.set_rule",
+           value: II.key
+         });
+         const pI = JI.send({
+           type: "setRule",
+ ... (81 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L6)

```diff
-   55414: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => kk
+   46072: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => xI,
+       g: () => pI,
+       k: () => MI,
+       m: () => rI,
+       p: () => EI,
+       s: () => gI,
+       w: () => wI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8-L72` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L14-L21) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L8-L72)

```diff
-     var kD = FD(55423),
-       sD = FD(55479),
-       UD = FD(55487),
-       xD = FD(66),
-       dD = FD(84),
-       uD = FD(55508),
-       pD = FD(55517),
-       zD = FD(7511),
-       jD = FD(55524),
-       tD = FD(2677),
-       eD = FD(55527),
-       yD = FD(55543),
-       hD = FD.n(yD),
-       rD = FD(55494),
-       GD = FD(55502),
-       BD = FD(1875),
- ... (49 more removed lines; see GitHub link above)
+     const pI = 1.001,
+       rI = .501,
+       mI = .025,
+       EI = .75,
+       gI = .375,
+       wI = 1 - (1 - EI) / (1 - gI);
+     const MI = .08,
+       uI = 4;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L74-L100` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L23-L27) · [Before (L74-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L74-L100)

```diff
-     function lD(DD, JD) {
-       const FD = [],
-         kD = [];
-       for (const [, xD] of DD) {
-         const DD = JD - xD.lastMoved < HD;
-         if (FD.push({
-             pos: xD.head,
-             decoration: VD.d.widget({
-               widget: new PD(xD.colour, xD.playerName, DD),
-               side: 1
-             })
-           }), xD.anchor !== xD.head) {
-           const DD = Math.min(xD.anchor, xD.head),
-             JD = Math.max(xD.anchor, xD.head);
-           kD.push({
-             from: DD,
- ... (11 more removed lines; see GitHub link above)
+     function xI() {
+       const II = rI,
+         JI = mI,
+         iI = II - JI / 2,
+         pI = (2 * II - 2 * JI) / (2 * uI - 1),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L102-L154` → after: `L29-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L29-L58) · [Before (L102-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L102-L154)

```diff
-       for (const xD of FD) UD.push({
-         bias: 1,
-         deco: xD.decoration,
-         from: xD.pos,
-         to: xD.pos
-       });
-       for (const xD of kD) UD.push({
-         bias: 0,
-         deco: xD.decoration,
-         from: xD.from,
-         to: xD.to
-       });
-       UD.sort(((DD, JD) => DD.from - JD.from || DD.deco.startSide - JD.deco.startSide || DD.bias - JD.bias));
-       for (const xD of UD) sD.add(xD.from, xD.to, xD.deco);
-       return sD.finish()
-     }
- ... (37 more removed lines; see GitHub link above)
+       for (const rI of [-iI, iI])
+         for (const mI of [-iI, iI])
+           for (let iI = 0; iI < uI; iI++) {
+             const gI = -II + JI + pI * (2 * iI + .5);
+             EI.push([pI, JI, JI, gI, rI, mI]), EI.push([JI, pI, JI, rI, gI, mI]), EI.push([JI, JI, pI, rI, mI, gI])
+           }
+       for (const rI of [-iI, iI])
+         for (const II of [-iI, iI])
+           for (const pI of [-iI, iI]) EI.push([JI, JI, JI, rI, II, pI]);
+       return EI
+     }
+   },
+   46114: (II, JI, iI) => {
+     iI.d(JI, {
+       D: () => KI,
+       F: () => yI,
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L156-L359` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L60) · [Before (L156-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L156-L359)

```diff
-     const QD = ZD.C.define(),
-       XD = VD.d.mark({
-         class: "CodeInsertFlash"
-       }),
-       wD = ZD.G.define({
-         create: () => VD.d.none,
-         update(DD, JD) {
-           let FD = DD.map(JD.changes);
-           for (const kD of JD.effects) kD.is(QD) && (FD = kD.value ? VD.d.set(XD.range(kD.value.from, kD.value.to)) : VD.d.none);
-           return FD
-         },
-         provide: DD => VD.h.wD.from(DD)
-       }),
-       WD = ZD.G.define({
-         create: () => !1,
-         update: (DD, JD) => DD || void 0 !== JD.annotation(ZD.J.userEvent) && !JD.annotation(ZD.J.remote)
- ... (188 more removed lines; see GitHub link above)
+     var pI = iI(13077);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L362` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L63) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L362)

```diff
-       return DD >= 10 ? 5 * Math.round(DD / 5) : Math.max(1, Math.round(DD))
+       return Math.floor(II).toLocaleString("en-US")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L366-L367` → after: `L74-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L74-L85) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L366-L367)

```diff
-       return DD < 10 ? Math.round(10 * DD) / 10 : DD < 1e3 ? Math.round(DD) : 100 * Math.round(DD / 100)
-     }
+       const JI = II.split("|")[0];
+       return (0, pI.m)(JI) ? JI === pI.c ? "cryo" : "water" : null
+     }
+     const eI = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       PI = 63;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L370-L373` → after: `L88-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L88-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L88-L101) · [Before (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L370-L373)

```diff
-       const JD = Math.floor(DD / 1e3);
-       return JD < 60 ? {
-         unit: "s",
-         count: JD
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const iI = JI ? function(II, JI, iI) {
+         const pI = eI.findIndex((pI => {
+           let [rI, mI, EI] = pI;
+           return rI === II && mI === JI && EI === iI
+         }));
+         return pI < 0 ? 0 : 1 << pI
+       }(JI[0], JI[1], JI[2]) : 0;
+       return "maker" === II ? {
+         kind: II,
+         faces: iI
+       } : "user" === II ? {
+         kind: II,
+         faces: PI & ~iI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L375-L376` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L103-L104) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L375-L376)

```diff
-         unit: "min",
-         count: Math.floor(JD / 60)
+         kind: II,
+         faces: PI
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L382-L383` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L108-L109) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L382-L383)

```diff
-     function BJ(DD, JD) {
-       return (0, dJ.B)(GJ.g.get().getCurrentLanguageCode(), DD, JD)
+     function LI(II) {
+       return "pipe" === II || "tank" === II || "maker" === II
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L386-L387` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L112-L113) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L386-L387)

```diff
-     function LJ() {
-       return GJ.g.get().getCurrentLanguageCode() === GJ.e.ENGLISH ? rJ.p : new Map
+     function XI(II, JI, iI) {
+       return 0 !== (II.faces & 1 << iI) && 0 !== (JI.faces & 1 << (1 ^ iI)) && (LI(II.kind) || LI(JI.kind))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L391-L401` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L171) · [Before (L391-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L391-L401)

```diff
-       let {
-         agoMs: FD
-       } = DD;
-       if (null === FD || FD < 1e3) return JD("codeEditorWhatRan:justNow");
-       const {
-         unit: kD,
-         count: sD
-       } = hJ(FD);
-       return JD("s" === kD ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
-         count: String(sD)
-       })
+       return 1e3 * (null !== JI && void 0 !== JI ? JI : 0) / II.opMs
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L404-L411` → after: `L174-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L174-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L174-L205) · [Before (L404-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L404-L411)

```diff
-     function fJ(DD, JD) {
-       let {
-         errors: FD
-       } = DD;
-       return 1 === FD ? JD("codeEditorConsole:activityErrorsOne") : JD("codeEditorConsole:activityErrors", {
-         count: String(FD)
-       })
-     }
+     function ZI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const iI = hI(qI["Coolant Mixer"], xI) * JI;
+       return II <= 0 ? 0 : Math.ceil(II / iI - 1e-9)
+     }
+     const KI = "baf2Water",
+       yI = "baf2WaterRequest"
+   },
+   46103: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => sI,
+       h: () => tI
+     });
+     var pI = iI(12989),
+       rI = iI(13020);
+     const mI = [
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L413-L422` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L207-L209) · [Before (L413-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L413-L422)

```diff
-     function nJ(DD, JD) {
-       let {
-         ms: FD
-       } = DD;
-       const kD = yJ(FD);
-       return kD < 1e3 ? JD("codeEditorWhatRan:msTotal", {
-         ms: String(kD)
-       }) : JD("codeEditorWhatRan:secondsTotal", {
-         seconds: (kD / 1e3).toFixed(1)
-       })
+     function uI(II) {
+       let [JI, iI] = II;
+       return [-iI, JI]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L426-L440` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L213) · [Before (L426-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L426-L440)

```diff
-       let FD;
-       return "waiting" === DD.state ? JD("codeEditorWhatRan:notYet") : (FD = "running" === DD.state ? JD("codeEditorWhatRan:running", {
-         count: String(eJ(DD.perSecond))
-       }) : 1 === DD.runs ? JD("codeEditorWhatRan:ranOnce", {
-         ago: SJ(DD, JD)
-       }) : JD("codeEditorWhatRan:ranTimes", {
-         count: String(DD.runs),
-         ago: SJ(DD, JD)
-       }), FD = JD("codeEditorWhatRan:withTotal", {
-         label: FD,
-         total: nJ(DD, JD)
-       }), DD.errors > 0 ? JD("codeEditorWhatRan:withErrors", {
-         label: FD,
-         errors: fJ(DD, JD)
-       }) : FD)
+       return II[0] === JI[0] && II[1] === JI[1]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L443-L458` → after: `L216-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L216-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L216-L242) · [Before (L443-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L443-L458)

```diff
-     function IJ(DD, JD, FD) {
-       const kD = FD.get(DD);
-       return void 0 === kD ? JD("codeEditorWhatRan:waitsForUnknown") : JD("codeEditorWhatRan:waitsFor", {
-         when: kD
-       })
-     }
-     const cJ = 1e3,
-       CJ = 3e3,
-       ZJ = ZD.C.define(),
-       VJ = ZD.G.define({
-         create: () => null,
-         update(DD, JD) {
-           for (const FD of JD.effects) FD.is(ZJ) && (DD = FD.value);
-           return DD
-         }
-       });
+     function kI(II, JI) {
+       return II[0] * JI[0] + II[1] * JI[1] === 0
+     }
+     const eI = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var PI = iI(13065);
+ 
+     function DI(II, JI, iI, pI, rI) {
+       return JI < PI.m || JI >= PI.m + PI.p || Math.floor(II / PI.s) === Math.floor(pI / PI.s) && Math.floor(iI / PI.s) === Math.floor(rI / PI.s)
+     }
+     const LI = "Splitter",
+       XI = "Sorting Gate",
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L461-L474` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L245-L246) · [Before (L461-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L461-L474)

```diff
-       var JD;
-       return JSON.stringify(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.map((DD => {
-         let {
-           callback: JD,
-           state: FD,
-           runs: kD,
-           errors: sD,
-           ms: UD,
-           fresh: xD,
-           perSecond: dD,
-           agoMs: uD
-         } = DD;
-         return [JD, FD, kD, sD, yJ(UD), xD, eJ(dD), null === uD ? null : hJ(uD)]
-       }))) && void 0 !== JD ? JD : null)
+       var JI, iI;
+       return null !== (JI = null === (iI = pI.e[II]) || void 0 === iI ? void 0 : iI.meta.rootName) && void 0 !== JI ? JI : ""
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L478-L517` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L250) · [Before (L478-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L478-L517)

```diff
-       var JD;
-       let {
-         source: FD,
-         now: kD
-       } = DD;
-       const {
-         activity: sD,
-         runs: UD
-       } = FD.getState();
-       return null === sD || "notStarted" === (null === (JD = (0, pJ.l)(UD)) || void 0 === JD ? void 0 : JD.verdict) ? null : function(DD, JD) {
-         const FD = Math.max(1, DD.windowMs / 1e3);
-         return DD.callbacks.filter((DD => {
-           let {
-             callback: JD
-           } = DD;
-           return JD !== jJ.i
- ... (24 more removed lines; see GitHub link above)
+       return KI(II) === PI.f && (0, PI.P)(pI.e[II].name)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L521-L566` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L262-L266) · [Before (L521-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L521-L566)

```diff
-       return VD.m.fromClass(class {
-         constructor(JD) {
-           this.view = JD, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = bJ(JD.state.field(VJ)), this.unsubscribe = DD.source.subscribe((() => {
-             this.refresh()
-           })), this.clock = window.setInterval((() => {
-             this.refresh()
-           }), cJ)
-         }
-         refresh() {
-           let JD = TJ(DD);
-           const FD = this.view.state.field(VJ);
-           null === JD && null !== FD ? (this.clearedAt ??= DD.now(), DD.now() - this.clearedAt < CJ && (JD = FD)) : this.clearedAt = null;
-           const kD = bJ(JD);
-           kD !== this.shown && (this.shown = kD, this.view.dispatch({
-             effects: ZJ.of(JD)
-           }))
- ... (30 more removed lines; see GitHub link above)
+       var JI, iI;
+       const rI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
+       return (null === rI || void 0 === rI ? void 0 : rI.rootName) !== nI.k ? null : {
+         rot: null !== (iI = rI.rot) && void 0 !== iI ? iI : 1,
+         half: (0, nI.c)(rI.rootName, rI.metaStr)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L570-L576` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L270-L271) · [Before (L570-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L570-L576)

```diff
-     function EJ(DD) {
-       let {
-         state: JD,
-         fresh: FD,
-         errors: kD
-       } = DD;
-       return `WhatRan-${JD}${FD?" WhatRanFresh":""}${kD>0?" WhatRanErrors":""}`
+     function NI(II, JI, iI, pI) {
+       return FI(II(JI, iI, pI))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L581-L582` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L280-L281) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L581-L582)

```diff
-         translate: FD,
-         plainWords: kD
+         rot: mI,
+         half: EI
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L584-L630` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L283-L284) · [Before (L584-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L584-L630)

```diff
-       const sD = DD.field(VJ);
-       if (null === sD) return VD.d.none;
-       const UD = new Map(sD.map((DD => [DD.callback, DD]))),
-         xD = (JD, FD) => DD.sliceDoc(JD, FD),
-         dD = kD(),
-         uD = [];
-       for (const {
-           callback: pD,
-           from: zD,
-           to: jD
-         }
-         of
-         function(DD, JD, FD) {
-           const kD = new Map;
-           for (let sD = DD.topNode.firstChild; null !== sD; sD = sD.nextSibling)
-             for (const DD of zJ(sD, JD)) {
- ... (31 more removed lines; see GitHub link above)
+       const [gI, wI] = (0, nI.h)(mI, EI), MI = NI(II, JI + gI, iI, pI + wI);
+       return null !== MI && MI.rot === mI && MI.half === nI.l[EI]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L634-L877` → after: `L291-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L291-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L291-L303) · [Before (L634-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L634-L877)

```diff
-       return ZD.G.define({
-         create: JD => YJ(JD, DD),
-         update: (JD, FD) => FD.state.field(VJ) !== FD.startState.field(VJ, !1) || FD.docChanged || (0, ND.tb)(FD.state) !== (0, ND.tb)(FD.startState) ? YJ(FD.state, DD) : JD,
-         provide: DD => VD.h.wD.from(DD)
-       })
-     }
-     var NJ = FD(55474);
-     const aJ = "#e45649",
-       RJ = "#383a42",
-       HJ = "#696c77",
-       oJ = "#986801",
-       gJ = "#e5e5e6",
-       vJ = "#fafafa",
-       PJ = "#eaeaeb",
-       lJ = "#526fff",
-       OJ = VD.h.theme({
- ... (228 more removed lines; see GitHub link above)
+       const JI = pI.e[II];
+       if (void 0 === JI || 0 === II) return null;
+       const {
+         rootName: iI,
+         rot: rI,
+         open: mI,
+         metaStr: EI
+       } = JI.meta;
+       return "door" !== pI.e[iI].model || iI.startsWith("_") || null === rI || null === mI ? null : {
+         root: iI,
+         rot: rI,
+         open: mI,
+         hingeRight: (0, GI.i)(EI)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L882-L919` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L308-L318) · [Before (L882-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L882-L919)

```diff
-       const JD = [],
-         FD = new Map,
-         kD = [];
-       let sD = 1,
-         UD = 0;
-       for (; UD < DD.length;) {
-         const dD = DD[UD];
-         if ("\n" === dD) sD++, UD++;
-         else if ("/" === dD && "/" === DD[UD + 1]) UD = DD.indexOf("\n", UD), UD = -1 === UD ? DD.length : UD;
-         else if ("/" === dD && "*" === DD[UD + 1]) {
-           const JD = DD.indexOf("*/", UD + 2),
-             FD = -1 === JD ? DD.length : JD + 2;
-           sD += DD.slice(UD, FD).split("\n").length - 1, UD = FD
-         } else if ("'" === dD || '"' === dD || "`" === dD) {
-           const {
-             end: JD
- ... (22 more removed lines; see GitHub link above)
+       let {
+         root: JI,
+         rot: iI,
+         open: rI,
+         hingeRight: mI
+       } = II;
+       return mI ? (0, pI.g)((0, GI.p)(JI, iI, rI)) : 1 !== iI || rI ? (0, pI.g)(`${JI}|meta|rot${iI}|${rI?"open":"closed"}`) : (0, pI.g)(JI)
+     }
+     const fI = [new class {
+       constructor() {
+         this.reshapeOffsets = eI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L921-L924` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L320-L322) · [Before (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L921-L924)

```diff
-       return {
-         code: DD,
-         logCalls: JD,
-         closingBrace: FD
+       handles(II) {
+         var JI;
+         return "Stairs" === (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.model)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L926-L939` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L324-L325) · [Before (L926-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L926-L939)

```diff
-     }
- 
-     function uF(DD, JD) {
-       const FD = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${kD=JD,kD.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
-       var kD;
-       const sD = [...DD.matchAll(FD)];
-       if (1 !== sD.length) return;
-       const {
-         index: UD
-       } = sD[0];
-       return {
-         line: DD.slice(0, UD).split("\n").length,
-         index: UD,
-         end: UD + sD[0][0].length
+       affects(II) {
+         return this.handles(II)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L941-L956` → after: `L327-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L327-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L327-L340) · [Before (L941-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L941-L956)

```diff
-     }
- 
-     function pF(DD, JD) {
-       var FD;
-       return null === (FD = uF(DD, JD)) || void 0 === FD ? void 0 : FD.line
-     }
- 
-     function zF(DD, JD) {
-       const FD = uF(DD.code, JD);
-       if (!FD) return;
-       const kD = DD.code.indexOf("\n", DD.code.indexOf("\n", FD.end) + 1),
-         sD = -1 === kD ? DD.code.length : kD;
-       for (const [UD, xD] of DD.closingBrace)
-         if (UD >= FD.end && UD < sD) return {
-           from: UD,
-           to: xD
+       shape(II, JI, iI, rI, mI) {
+         const EI = this.stairsOf(mI),
+           gI = this.cornerAt(II, JI, iI, rI, EI),
+           MI = EI.half === wI.e.top ? "top" : "bot";
+         return (0, pI.g)(`${pI.e[mI].meta.rootName}|meta|rot${EI.rot}|${MI}${null===gI?"":`|${gI}`}`)
+       }
+       stairsOf(II) {
+         const {
+           rot: JI,
+           halfblockPlacement: iI
+         } = pI.e[II].meta;
+         return {
+           rot: JI,
+           half: iI
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L966-L1000` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L343-L345) · [Before (L966-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L966-L1000)

```diff
-       if (FD !== jJ.i && !sD.has(FD)) return;
-       const UD = DD.logCalls.filter((DD => {
-         if (null !== DD.literal && !JD.startsWith(`"${DD.literal}`)) return !1;
-         for (const [JD, kD] of sD)
-           if (JD !== FD && DD.pos > kD.from && DD.pos < kD.to) return !1;
-         return !0
-       }));
-       return 1 === UD.length ? UD[0].line : void 0
-     }
- 
-     function tF(DD) {
-       var JD;
-       const FD = DD.runs.at(-1);
-       return "pending" === (null === FD || void 0 === FD ? void 0 : FD.verdict) ? null : null !== (JD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : 0
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       stairsAt(II, JI, iI, pI) {
+         const rI = II(JI, iI, pI);
+         return this.handles(rI) ? this.stairsOf(rI) : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1002-L1033` → after: `L347-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L347-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L347-L361) · [Before (L1002-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1002-L1033)

```diff
-     }
- 
-     function hF(DD) {
-       return ("error" === DD.kind ? 2 : 0) + ("line" === DD.anchor ? 1 : 0)
-     }
- 
-     function rF(DD, JD, FD, kD) {
-       var sD;
-       const UD = DD.runs.at(-1),
-         xD = null !== (sD = null === UD || void 0 === UD ? void 0 : UD.callbacks) && void 0 !== sD ? sD : [],
-         dD = new Map,
-         uD = DD => {
-           const JD = dD.get(DD.line);
-           dD.set(DD.line, JD ? function(DD, JD) {
-             const [FD, kD] = hF(JD) > hF(DD) || hF(JD) === hF(DD) && JD.lastAt >= DD.lastAt ? [JD, DD] : [DD, JD];
-             return {
- ... (16 more removed lines; see GitHub link above)
+       cornerAt(II, JI, iI, pI, rI) {
+         let {
+           rot: mI,
+           half: EI
+         } = rI;
+         const gI = MI[mI],
+           wI = rI => {
+             let [gI, wI] = rI;
+             const MI = this.stairsAt(II, JI + gI, iI, pI + wI);
+             return null !== MI && MI.rot === mI && MI.half === EI
+           },
+           eI = this.stairsAt(II, JI + gI[0], iI, pI + gI[1]);
+         if (null !== eI && eI.half === EI) {
+           const II = MI[eI.rot];
+           if (kI(gI, II) && !wI([-II[0], -II[1]])) return xI(II, uI(gI)) ? "outerLeft" : "outerRight"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1035-L1041` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L363-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L363-L366) · [Before (L1035-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1035-L1041)

```diff
-         const DD = zD.codeBlock && JD === wJ.c ? jJ.i : zD.callback;
-         if (void 0 === DD) continue;
-         if ("log" === zD.kind) {
-           pD ??= dF(FD);
-           const JD = jF(pD, zD.text, DD, xD);
-           void 0 !== JD && uD(yF(zD, JD, "line"));
-           continue
+         const PI = this.stairsAt(II, JI - gI[0], iI, pI - gI[1]);
+         if (null !== PI && PI.half === EI) {
+           const II = MI[PI.rot];
+           if (kI(gI, II) && !wI(II)) return xI(II, uI(gI)) ? "innerLeft" : "innerRight"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1043-L1044` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L368) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1043-L1044)

```diff
-         const sD = DD === jJ.i ? void 0 : pF(FD, DD);
-         void 0 !== sD && uD(yF(zD, sD, "callback"))
+         return null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1046-L1065` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L370-L372) · [Before (L1046-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1046-L1065)

```diff
-       return [...dD.values()].sort(((DD, JD) => DD.line - JD.line))
-     }
- 
-     function GF(DD, JD) {
-       return (0, dJ.B)(GJ.g.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${DD}`, JD)
-     }
- 
-     function BF(DD, JD, FD) {
-       const kD = document.createElement(DD);
-       return kD.className = JD, FD.appendChild(kD), kD
-     }
-     class LF {
-       constructor(DD) {
-         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
-         const JD = BF("div", "cm-codeNotePopoverHeader", this.dom);
-         this.title = BF("strong", "cm-codeNotePopoverTitle", JD);
- ... (4 more removed lines; see GitHub link above)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = mI, this.rootIds = new Set(rI.i.map((II => (0, pI.g)(II))))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1067` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L374) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1067)

```diff
-       show(DD) {
+       handles(II) {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1069-L1076` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L376-L377) · [Before (L1069-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1069-L1076)

```diff
-         const FD = "error" === DD.kind;
-         this.dom.classList.toggle("cm-codeNotePopoverError", FD), this.title.textContent = FD ? DD.text : GF("logTitle"), this.value.hidden = FD, this.value.textContent = FD ? "" : DD.text, this.count.hidden = DD.count < 2, this.count.textContent = GF(FD ? "happened" : "printed", … [truncated]
-           count: String(DD.count)
-         }), this.where.textContent = GF(function(DD) {
-           return "log" === DD.kind ? "whereLog" : "callback" === DD.anchor ? "whereCallback" : DD.emptyValue ? "whereEmpty" : "whereLine"
-         }(DD), {
-           callback: null !== (JD = DD.callback) && void 0 !== JD ? JD : ""
-         }), this.stale.hidden = !DD.stale, this.raw.hidden = !FD || DD.raw === DD.text, this.rawText.textContent = DD.raw
+         const iI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
+         return void 0 !== iI && this.rootIds.has(iI.rootId)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1078-L1121` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L379-L380) · [Before (L1078-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1078-L1121)

```diff
-     }
-     const SF = 3,
-       fF = 250,
-       nF = new WeakMap,
-       qF = ZD.C.define(),
-       IF = ZD.C.define();
- 
-     function cF(DD, JD, FD) {
-       return JD.notes.flatMap((kD => {
-         const sD = function(DD, JD, FD) {
-           if (FD < 1 || FD > DD.lines) return null;
-           const {
-             from: kD,
-             to: sD
-           } = DD.line(FD);
-           return {
- ... (28 more removed lines; see GitHub link above)
+       affects(II) {
+         return this.handles(II)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1123-L1125` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L382-L383) · [Before (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1123-L1125)

```diff
-       eq(DD) {
-         const [JD, FD] = [this.note, DD.note];
-         return JD.line === FD.line && JD.kind === FD.kind && JD.anchor === FD.anchor && JD.text === FD.text && JD.count === FD.count && JD.stale === FD.stale
+       placedBy(II) {
+         return pI.e[II].meta.rootName === rI.o ? null : rI.o
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1127` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L385) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1127)

```diff
-       toDOM() {
+       shape(II, JI, iI, mI, EI) {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1129-L1143` → after: `L387-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L387-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L387-L397) · [Before (L1129-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1129-L1143)

```diff
-           note: DD
-         } = this, JD = document.createElement("span");
-         JD.className = `cm-codeNoteChip cm-codeNote-${DD.kind}`, JD.classList.toggle("cm-codeNoteSomewhere", "callback" === DD.anchor), JD.classList.toggle("cm-codeNoteStale", DD.stale), JD.setAttribute("role", "button"), JD.title = DD.text;
-         const FD = document.createElement("span");
-         if (FD.className = "cm-codeNoteChipText", FD.textContent = function(DD) {
-             return "log" === DD.kind ? DD.text : (0, kF.d)(DD.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
-           }(DD), JD.appendChild(FD), DD.count > 1) {
-           const FD = document.createElement("span");
-           FD.className = "cm-codeNoteChipCount", FD.textContent = `\xd7${DD.count}`, JD.appendChild(FD)
-         }
-         return JD.addEventListener("mousedown", (DD => {
-           DD.preventDefault()
-         })), JD.addEventListener("click", (() => {
-           this.toggle(DD.line)
-         })), JD
+           rootId: gI,
+           rootName: wI,
+           rot: MI
+         } = pI.e[EI].meta;
+         let uI = 0;
+         return rI.w[MI].forEach(((rI, EI) => {
+           var wI;
+           let [xI, kI, eI] = rI;
+           const PI = null === (wI = pI.e[II(JI + xI, iI + kI, mI + eI)]) || void 0 === wI ? void 0 : wI.meta;
+           (null === PI || void 0 === PI ? void 0 : PI.rootId) === gI && PI.rot === MI && (uI |= 1 << EI)
+         })), (0, pI.g)((0, rI.e)(wI, MI, uI))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1145-L1148` → after: `L399-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L399-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L399-L401) · [Before (L1145-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1145-L1148)

```diff
-     }
-     class VF extends VD.j {
-       constructor(DD) {
-         super(), this.note = DD
+     }, ...EI.b.map((II => new gI.e(II))), new class {
+       constructor() {
+         this.reshapeOffsets = ZI
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1150-L1152` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L403-L405) · [Before (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1150-L1152)

```diff
-       eq(DD) {
-         var JD, FD, kD, sD, UD, xD;
-         return (null === (JD = this.note) || void 0 === JD ? void 0 : JD.kind) === (null === (FD = DD.note) || void 0 === FD ? void 0 : FD.kind) && (null === (kD = this.note) || void 0 === kD ? void 0 : kD.anchor) === (null === (sD = DD.note) || void 0 === sD ? void 0 : sD.anchor … [truncated]
+       handles(II) {
+         const JI = KI(II);
+         return HI.has(JI) || JI === PI.f
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1154-L1159` → after: `L407-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L407-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L407-L409) · [Before (L1154-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1154-L1159)

```diff
-       toDOM() {
-         const DD = document.createElement("span"),
-           {
-             note: JD
-           } = this;
-         return DD.className = JD ? `cm-codeNoteDot cm-codeNote-${JD.kind}` : "cm-codeNoteDot", DD.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === JD || void 0 === JD ? void 0 : JD.anchor)), DD.classList.toggle("cm-codeNoteStale", !0 === (null === JD || void 0 == … [truncated]
+       affects(II) {
+         const JI = KI(II);
+         return qI.has(JI) || hI.has(JI) || JI === LI || JI === PI.f || void 0 !== PI.b[JI]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1161-L1259` → after: `L411-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L411-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L411-L420) · [Before (L1161-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1161-L1259)

```diff
-     }
- 
-     function bF(DD, JD, FD) {
-       var kD;
-       if (!JD.errors && !JD.logs) return [];
-       const sD = null !== (kD = nF.get(FD)) && void 0 !== kD ? kD : new Map;
-       nF.set(FD, sD);
-       const UD = ZD.G.define({
-           create(kD) {
-             const UD = FD.getState(),
-               xD = tF(UD),
-               dD = sD.get(DD),
-               uD = {
-                 ran: kD.doc,
-                 changes: ZD.ChangeSet.empty(kD.doc.length),
-                 lostEdits: !1
- ... (83 more removed lines; see GitHub link above)
+       shape(II, JI, iI, rI, mI, EI) {
+         const {
+           rootName: gI,
+           rot: wI
+         } = pI.e[mI].meta;
+         return gI === PI.f ? EI ? mI : function(II, JI, iI, rI, mI) {
+           const [EI, gI] = PI.e[mI - 1];
+           for (let wI = 1; wI <= PI.D; wI++) {
+             const [MI, uI] = [JI - EI * wI, rI - gI * wI], xI = II(MI, iI, uI);
+             if (KI(xI) === PI.f && pI.e[xI].meta.rot === mI && DI(JI, iI, rI, MI, uI)) return (0, pI.g)((0, PI._)(mI, !yI(xI)))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1261` → after: `L422-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L422-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L422-L449) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1261)

```diff
-         }, xD.set(DD, JD)), JD
+           return (0, pI.g)((0, PI._)(mI, !1))
+         }(II, JI, iI, rI, wI) : (0, pI.g)((0, PI.J)(gI, wI, function(II, JI, iI, rI, mI) {
+           const [EI, gI] = PI.e[mI - 1], wI = (mI, EI) => function(II, JI, iI) {
+             var rI;
+             const mI = null === (rI = pI.e[II]) || void 0 === rI ? void 0 : rI.meta;
+             if (!mI) return !1;
+             const EI = mI.rootName,
+               gI = qI.has(EI) || yI(II);
+             if (!gI && !hI.has(EI) && EI !== LI) return !1;
+             const [wI, MI] = PI.e[mI.rot - 1];
+             if (gI && wI === -JI && MI === -iI) return !0;
+             if (hI.has(EI)) return wI === JI && MI === iI;
+             const uI = pI.e[II].name;
+             return (EI === LI ? (0, PI.W)(uI, wI, MI) : EI === XI ? [(0, PI.K)(uI, wI, MI)] : []).some((II => {
+               let [pI, rI] = II;
+               return pI === -JI && rI === -iI
+ ... (12 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1263-L1412` → after: `L451-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L451-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L451-L471) · [Before (L1263-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1263-L1412)

```diff
-       const uD = VD.m.fromClass(class {
-         constructor(DD) {
-           this.view = DD, this.wD = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = DD => {
-             const JD = this.view.state.field(UD).openLine;
-             this.view.dispatch({
-               effects: IF.of(JD === DD ? null : DD)
-             })
-           }, this.wD = this.chips(), this.unsubscribe = FD.subscribe((() => {
-             this.schedule()
-           }))
-         }
-         update(JD) {
-           const FD = JD.state.field(UD);
-           (JD.docChanged || JD.viewportChanged || JD.startState.field(UD) !== FD) && (this.wD = this.chips()), JD.docChanged && this.schedule(), sD.set(DD, FD)
-         }
-         destroy() {
- ... (134 more removed lines; see GitHub link above)
+       handles(II) {
+         var JI;
+         return (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta.rootId) === this.rootId
+       }
+       affects(II) {
+         return this.handles(II)
+       }
+       shape(II, JI, iI, rI, mI, EI, gI) {
+         const wI = FI(mI);
+         return EI ? (0, pI.g)(AI(wI.rot, this.reshapedHalf(II, JI, iI, rI, wI))) : (0, pI.g)(AI(wI.rot, gI ? null : this.placedHalf(II, JI, iI, rI, wI.rot)))
+       }
+       placedHalf(II, JI, iI, pI, rI) {
+         const [mI, EI] = cI.c[rI];
+         for (const [gI, wI] of [
+             ["right", 1],
+             ["left", -1]
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1415-L1428` → after: `L475-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L475-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L475-L481) · [Before (L1415-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1415-L1428)

```diff
-     }
-     const EF = {
-       position: 80,
-       render(DD) {
-         const JD = mF.get(DD);
-         if (!JD) return null;
-         const FD = document.createElement("span");
-         return FD.className = "cm-completionDetail", FD.textContent = JD.knownType.get(JD.typeKey) || "\xa0", JD.whenVisible(FD, (() => {
-           const DD = JD.details();
-           if (DD) {
-             const kD = hD().displayPartsToString(DD.displayParts);
-             JD.knownType.set(JD.typeKey, kD), FD.textContent = kD || "\xa0"
-           }
-         })), FD
+       reshapedHalf(II, JI, iI, pI, rI) {
+         if (null !== rI.half && VI(II, JI, iI, pI, rI)) return rI.half;
+         for (const mI of ["right", "left"]) {
+           const [EI, gI] = (0, nI.h)(rI.rot, mI), wI = NI(II, JI + EI, iI, pI + gI);
+           if (null !== wI && wI.rot === rI.rot && wI.half === nI.l[mI]) return mI
+         }
+         return null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1430-L1431` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L483) · [Before (L1430-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1430-L1431)

```diff
-     };
-     class YF {
+     }, new class {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1433-L1440` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L485) · [Before (L1433-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1433-L1440)

```diff
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((DD => {
-           for (const kD of DD) {
-             var JD, FD;
-             if (kD.isIntersecting) null === (JD = this.observer) || void 0 === JD || JD.unobserve(kD.target), null === (FD = this.callbacks.get(kD.target)) || void 0 === FD || FD()
-           }
-         })), this.whenVisible = (DD, JD) => {
-           this.observer ? (this.callbacks.set(DD, JD), this.observer.observe(DD)) : JD()
-         }
+         this.reshapeOffsets = []
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1442` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L487) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1442)

```diff
-       disconnect() {
+       handles(II) {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1444` → after: `L489-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L489-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L489-L511) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1444)

```diff
-         null === (DD = this.observer) || void 0 === DD || DD.disconnect()
+         const iI = null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta;
+         return void 0 !== iI && (0, bI.g)(iI.rootName, pI.e)
+       }
+       affects() {
+         return !1
+       }
+       shape(II, JI, iI, rI, mI, EI, gI) {
+         if (EI) return mI;
+         const {
+           rootId: wI,
+           rootName: MI
+         } = pI.e[mI].meta;
+         return gI ? (0, pI.g)((0, bI.k)(MI)) : wI
+       }
+     }, new WI.c, new class {
+       constructor() {
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1459-L1474` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L533-L535) · [Before (L1459-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1459-L1474)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
- 
-       function FD(DD, JD) {
-         let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const kD = [];
-         for (const sD of DD) {
-           let DD;
-           DD = "punctuation" === sD.kind ? RF.text : "parameterName" === sD.kind ? RF.parameterName : JD, kD.push({
-             str: sD.text,
-             style: {
-               color: DD,
-               opacity: FD ? .5 : void 0
-             }
-           })
-         }
-         return kD
+       for (const pI of fI) {
+         var JI, iI;
+         if (pI.handles(II)) return null !== (JI = null === (iI = pI.placedBy) || void 0 === iI ? void 0 : iI.call(pI, II)) && void 0 !== JI ? JI : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1476-L1482` → after: `L537-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L537-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L537-L560) · [Before (L1476-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1476-L1482)

```diff
-       const kD = [];
-       if (kD.push(...FD(DD.prefixDisplayParts, RF.text)), DD.parameters.length > 0) {
-         kD.push("\n");
-         for (let sD = 0; sD < DD.parameters.length; sD++) {
-           const UD = DD.parameters[sD];
-           kD.push("\t"), kD.push(...FD(UD.displayParts, RF.parameter, null !== JD && sD !== JD)), kD.push("\n")
-         }
+       return null
+     }
+   },
+   46110: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => nI,
+       e: () => hI,
+       i: () => qI
+     });
+     var pI = iI(12989),
+       rI = iI(13011),
+       mI = iI(13077),
+       EI = iI(46114),
+       gI = iI(13065);
+     const wI = (0, EI.Q)("pipe"),
+       MI = (0, EI.Q)("tank"),
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1486-L1492` → after: `L563-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L563-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L563-L583) · [Before (L1486-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1486-L1492)

```diff
-     var oF = function(DD) {
-       return DD[DD.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", DD[DD.DuplicateIdentifier = 2300] = "DuplicateIdentifier", DD
-     }(oF || {});
-     const gF = new Set([oF.DuplicateIdentifier]),
-       vF = new Set([oF.VariableDefinedElsewhere]),
-       PF = new Set([]),
-       lF = "/index.js";
+     const eI = {
+         water: kI(!0, ["Condenser"], ["Centrifuge", "Synthesizer", EI.d]),
+         cryo: kI(!1, [EI.d], [])
+       },
+       PI = new Set([...eI.water.roots, ...eI.cryo.roots]),
+       DI = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+       },
+       LI = rI.h.map((II => DI[II])),
+       XI = LI.map((II => {
+         let [JI, iI, pI] = II;
+ ... (5 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1495` → after: `L586-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L586-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L586-L595) · [Before (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1495)

```diff
-       return "/" + DD
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const iI = pI.e[II],
+         rI = null === iI || void 0 === iI ? void 0 : iI.meta.rootName,
+         kI = eI[JI];
+       if (!rI || !kI.roots.has(rI)) return null;
+       if ((0, mI.m)(rI)) return (0, EI.M)(iI.name) === JI ? wI : null;
+       if (rI === EI.p) return MI;
+       if (rI === xI) return iI.name.endsWith("|Water") ? uI : null;
+       const [PI, DI] = gI.e[(iI.meta.rot || 1) - 1];
+       return (0, EI.Q)(kI.makers.has(rI) ? "maker" : "user", [-PI, 0, -DI])
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1498-L1499` → after: `L598-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L598-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L598-L609) · [Before (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1498-L1499)

```diff
-     function QF(DD) {
-       return !!DD && ((0, fD.n)(DD) || (0, fD.l)(DD))
+     function qI(II, JI, iI, rI) {
+       let mI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: gI
+       } = eI[mI];
+       return LI.some(((MI, uI) => {
+         var xI, kI;
+         let [eI, PI, DI] = MI;
+         const LI = II(JI + eI, iI + PI, rI + DI),
+           qI = HI(LI, mI);
+         return null !== qI && gI.has(null !== (xI = null === (kI = pI.e[LI]) || void 0 === kI ? void 0 : kI.meta.rootName) && void 0 !== xI ? xI : "") && !(0, EI.T)(wI, qI, XI[uI])
+       }))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1502-L1511` → after: `L612-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L612-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L612-L614) · [Before (L1502-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1502-L1511)

```diff
-     function XF(DD, JD, FD) {
-       return () => {
-         let kD = [...JD.languageService.getSemanticDiagnostics(FD), ...JD.languageService.getSyntacticDiagnostics(FD)];
-         return kD = kD.filter((DD => !(0, ID.B)(DD.start) && !(0, ID.B)(DD.length) && !gF.has(DD.code))), DD || (kD = kD.filter((DD => !vF.has(DD.code)))), kD.map((DD => ({
-           from: DD.start,
-           to: DD.start + DD.length,
-           message: "string" === typeof DD.messageText ? DD.messageText : DD.messageText.messageText,
-           severity: PF.has(DD.code) ? "warning" : "error"
-         })))
-       }
+     function hI(II) {
+       const JI = pI.e[II];
+       return JI ? (0, EI.M)(JI.name) : null
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1515-L1530` → after: `L619-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L619-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L619-L627) · [Before (L1515-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1515-L1530)

```diff
-       return JD => {
-         const FD = document.createElement("div");
-         FD.className = "CodeEditorTooltip";
-         let kD = !1;
-         return queueMicrotask((() => {
-           kD || (dD.render((0, MF.jsx)(tD.d, {
-             text: DD
-           }), FD), JD.requestMeasure())
-         })), {
-           dom: FD,
-           destroy() {
-             kD = !0, queueMicrotask((() => {
-               dD.unmountComponentAtNode(FD)
-             }))
-           }
-         }
+       if (!ZI) {
+         ZI = new Map;
+         for (const II of ["water", "cryo"])
+           for (let JI = 0; JI < 64; JI++)
+             for (const iI of [!1, !0]) ZI.set((0, mI.n)(II, JI, iI), {
+               Pk: II,
+               mask: JI,
+               full: iI
+             })
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1534-L1535` → after: `L635-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L635-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L635-L659) · [Before (L1534-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1534-L1535)

```diff
-     function WF(DD, JD, FD) {
-       return kD => {
+     function cI(II, JI, iI, rI, mI, EI) {
+       return LI.some(((gI, wI) => {
+         var MI, uI, xI;
+         let [kI, eI, PI] = gI;
+         if (0 === (EI >> wI & 1)) return !1;
+         const DI = null !== (MI = null === (uI = pI.e[II(JI + kI, iI + eI, rI + PI)]) || void 0 === uI ? void 0 : uI.name) && void 0 !== MI ? MI : "",
+           LI = KI(DI);
+         return LI ? LI.Pk === mI && LI.full : (null !== (xI = function(II) {
+           var JI;
+           return null !== (JI = yI.get(II)) && void 0 !== JI ? JI : null
+         }(DI)) && void 0 !== xI ? xI : 0) > 0
+       }))
+     }
+     class nI {
+       constructor() {
+         this.reshapeOffsets = LI
+ ... (9 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1537-L1553` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L661) · [Before (L1537-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1537-L1553)

```diff
-         if (!JD) return [];
-         const UD = null === (sD = kD.selection.xt[0]) || void 0 === sD ? void 0 : sD.head;
-         if (void 0 === UD) return [];
-         const xD = DD.languageService.getSignatureHelpItems(FD, UD, {});
-         if (!xD || !xD.items.length) return [];
-         const dD = xD.applicableSpan.start - xD.items[0].prefixDisplayParts.map((DD => DD.text)).join("").length,
-           uD = xD.applicableSpan.start,
-           pD = kD.doc.lineAt(UD),
-           zD = pD.from,
-           jD = Math.min(pD.to, UD);
-         let tD, eD;
-         return dD < zD ? (tD = zD, eD = jD) : (tD = dD, eD = uD), [{
-           pos: tD,
-           end: eD,
-           above: !1,
-           create: wF(HF(xD.items[0], xD.argumentIndex))
- ... (1 more removed lines; see GitHub link above)
+         return (null === (JI = pI.e[II]) || void 0 === JI ? void 0 : JI.meta.rootName) === mI.c ? mI.f : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1555-L1618` → after: `L663-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L663-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L663-L686) · [Before (L1555-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1555-L1618)

```diff
-     }
- 
-     function AF(DD, JD) {
-       return (FD, kD, sD) => {
-         const UD = DD.languageService.getQuickInfoAtPosition(JD, kD);
-         if (!UD) return [];
-         const xD = UD.textSpan.start,
-           dD = UD.textSpan.start + UD.textSpan.length;
-         if (kD < xD || kD >= dD) return [];
-         if (UD.kind === hD().ScriptElementKind.memberFunctionElement || UD.kind === hD().ScriptElementKind.variableElement && "declare" === UD.kindModifiers) {
-           const DD = UD.displayParts.findIndex((DD => "space" === DD.kind)); - 1 !== DD && (UD.displayParts = UD.displayParts.slice(DD));
-           const JD = {
-               prefixDisplayParts: [],
-               parameters: [],
-               suffixDisplayParts: [],
-               documentation: []
- ... (48 more removed lines; see GitHub link above)
+       shape(II, JI, iI, rI, gI, MI) {
+         var uI, xI, kI;
+         const eI = null !== (uI = null === (xI = pI.e[gI]) || void 0 === xI ? void 0 : xI.name) && void 0 !== uI ? uI : "",
+           PI = MI || eI !== mI.f ? null !== (kI = (0, EI.M)(eI)) && void 0 !== kI ? kI : "water" : function(II, JI, iI, pI) {
+             return LI.some(((rI, mI) => {
+               let [gI, MI, uI] = rI;
+               const xI = HI(II(JI + gI, iI + MI, pI + uI), "cryo");
+               return null !== xI && "port" !== xI.kind && (0, EI.T)(wI, xI, XI[mI])
+             })) ? "cryo" : "water"
+           }(II, JI, iI, rI),
+           DI = function(II, JI, iI, pI) {
+             let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+               mI = 0;
+             return LI.forEach(((gI, MI) => {
+               let [uI, xI, kI] = gI;
+               const eI = HI(II(JI + uI, iI + xI, pI + kI), rI);
+ ... (8 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1621-L1646` → after: `L689-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L689-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L689-L714) · [Before (L1621-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1621-L1646)

```diff
-     const Dk = {
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
-       insertSpaceAfterSemicolonInForStatements: !0,
-       insertSpaceBeforeAndAfterBinaryOperators: !0,
-       insertSpaceAfterKeywordsInControlFlowStatements: !0,
-       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
-       insertSpaceBeforeFunctionParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
-       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
-       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
- ... (10 more removed lines; see GitHub link above)
+   },
+   45910: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => pI,
+       g: () => mI
+     });
+     const pI = ["Chest", "Loot Chest", "Moonstone Chest"],
+       rI = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L1649-L2088` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/363.js#L717) · [Before (L1649-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/363.js#L1649-L2088)

```diff
-       let {
-         isLobbyCode: JD,
-         code: FD,
-         onChange: dD,
-         canEditCode: tD,
-         setTemporaryMessage: yD,
-         onEscape: ID,
-         showTooltips: PD,
-         lightMode: lD,
-         collabState: QD,
-         onRemoteDocChange: XD,
-         files: wD,
-         activePath: WD,
-         pluginName: DJ,
-         pluginFile: JJ,
-         pluginSource: FJ,
- ... (424 more removed lines; see GitHub link above)
+       return rI.find((JI => JI.exactMatch ? II === JI.name : II.includes(JI.name)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L4)

```diff
-   55423: (DD, JD, FD) => {
+   45935: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L6-L8)

```diff
-       b: () => mJ,
-       d: () => IJ,
-       h: () => BJ,
+       c: () => XI,
+       e: () => eI,
+       g: () => xI,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L10)

```diff
-       n: () => KJ,
+       m: () => qI,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L12-L505` → after: `L12-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L12-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L12-L47) · [Before (L12-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L12-L505)

```diff
-       t: () => tJ
-     });
-     var kD = FD(55429),
-       sD = FD(55436),
-       UD = FD(55459);
-     class xD {
-       constructor(DD, JD, FD, kD) {
-         this.state = DD, this.pos = JD, this.explicit = FD, this.view = kD, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(DD) {
-         let JD = (0, UD.tb)(this.state).resolveInner(this.pos, -1);
-         for (; JD && DD.indexOf(JD.name) < 0;) JD = JD.parent;
-         return JD ? {
-           from: JD.from,
-           to: this.pos,
-           text: this.state.sliceDoc(JD.from, this.pos),
- ... (478 more removed lines; see GitHub link above)
+       q: () => kI
+     });
+     var pI = iI(13081),
+       rI = iI(12989);
+     const mI = pI.r.map((II => {
+         const JI = (0, pI.m)(II.source, II.reach).map((II => rI.e[II].id)),
+           iI = "water" === II.family;
+         return Object.freeze({
+           name: II.kind,
+           family: II.family,
+           reach: II.reach,
+           stepTicks: iI ? 5 : 10,
+           slopeDistance: iI ? 4 : 2,
+           sourceId: rI.e[II.source].id,
+           fallingId: rI.e[(0, pI.k)(II.source)].id,
+           flowingIds: Object.freeze(JI),
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L508-L723` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L50) · [Before (L508-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L508-L723)

```diff
-       return 100 * (DD.boost || 0) + (DD.apply ? 10 : 0) + (DD.info ? 5 : 0) + (DD.type ? 1 : 0)
-     }
-     class bD {
-       constructor(DD, JD, FD, kD, sD, UD) {
-         this.options = DD, this.attrs = JD, this.tooltip = FD, this.timestamp = kD, this.selected = sD, this.disabled = UD
-       }
-       setSelected(DD, JD) {
-         return DD == this.selected || DD >= this.options.length ? this : new bD(this.options, KD(JD, DD), this.tooltip, this.timestamp, DD, this.disabled)
-       }
-       static build(DD, JD, FD, kD, sD, UD) {
-         if (kD && !UD && DD.some((DD => DD.isPending))) return kD.setDisabled();
-         let xD = function(DD, JD) {
-           let FD = [],
-             kD = null,
-             sD = null,
-             UD = DD => {
- ... (200 more removed lines; see GitHub link above)
+       return mI.find((JI => JI.name === II))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L745-L1161` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L54) · [Before (L745-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L745-L1161)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
-       return FD => {
-         let kD = FD.state.field(RD, !1);
-         if (!kD || !kD.open || kD.open.disabled || Date.now() - kD.open.timestamp < FD.state.facet(fD).interactionDelay) return !1;
-         let UD, xD = 1;
-         "page" == JD && (UD = (0, sD.C)(FD, kD.open.tooltip)) && (xD = Math.max(2, Math.floor(UD.dom.offsetHeight / UD.dom.querySelector("li").offsetHeight) - 1));
-         let {
-           length: dD
-         } = kD.open.options, uD = kD.open.selected > -1 ? kD.open.selected + xD * (DD ? 1 : -1) : DD ? 0 : dD - 1;
-         return uD < 0 ? uD = "page" == JD ? 0 : dD - 1 : uD >= dD && (uD = "page" == JD ? dD - 1 : 0), FD.dispatch({
-           effects: ID.of(uD)
-         }), !0
-       }
-     }
-     const vD = DD => !!DD.state.field(RD, !1) && (DD.dispatch({
-       effects: GD.of(!0)
- ... (401 more removed lines; see GitHub link above)
+       return null === II ? void 0 : EI.get(II)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1165-L1187` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L62-L63) · [Before (L1165-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L1165-L1187)

```diff
-       let JD = AD.parse(DD);
-       return (DD, FD, sD, UD) => {
-         let {
-           text: xD,
-           xt: dD
-         } = JD.instantiate(DD.state, sD), {
-           main: uD
-         } = DD.state.selection, pD = {
-           changes: {
-             from: sD,
-             to: UD == uD.from ? uD.to : UD,
-             insert: kD.I.of(xD)
-           },
-           scrollIntoView: !0,
-           annotations: FD ? [eD.of(FD), kD.J.userEvent.of("input.complete")] : void 0
-         };
- ... (7 more removed lines; see GitHub link above)
+       var JI, iI;
+       return null !== (JI = null === (iI = wI(II)) || void 0 === iI ? void 0 : iI.kind.family) && void 0 !== JI ? JI : kI(II)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1191-L1278` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L67-L68) · [Before (L1191-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L1191-L1278)

```diff
-       return JD => {
-         let {
-           state: FD,
-           dispatch: kD
-         } = JD, sD = FD.field(UJ, !1);
-         if (!sD || DD < 0 && 0 == sD.active) return !1;
-         let UD = sD.active + DD,
-           xD = DD > 0 && !sD.xt.some((JD => JD.field == UD + DD));
-         return kD(FD.update({
-           selection: xJ(sD.xt, UD),
-           effects: kJ.of(xD ? null : new FJ(sD.xt, UD)),
-           scrollIntoView: !0
-         })), !0
-       }
-     }
-     const pJ = [{
- ... (72 more removed lines; see GitHub link above)
+       var JI;
+       return null === II ? null : null !== (JI = uI.get(II)) && void 0 !== JI ? JI : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1280` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L70) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L1280)

```diff
-     const LJ = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+     rI.e.Obsidian.id, rI.e["Messy Stone"].id;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1283-L1487` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L73) · [Before (L1283-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L1283-L1487)

```diff
-       for (let JD = 0; JD < 16; JD += 2)
-         if (LJ.charCodeAt(JD) == DD) return LJ.charAt(JD + 1);
-       return (0, kD._)(DD < 128 ? DD : DD + 1)
-     }
- 
-     function fJ(DD, JD) {
-       return DD.languageDataAt("closeBrackets", JD)[0] || yJ
-     }
-     const nJ = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
-       qJ = sD.h.inputHandler.of(((DD, JD, FD, sD) => {
-         if ((nJ ? DD.composing : DD.compositionStarted) || DD.state.readOnly) return !1;
-         let UD = DD.state.selection.main;
-         if (sD.length > 2 || 2 == sD.length && 1 == (0, kD.O)((0, kD.M)(sD, 0)) || JD != UD.from || FD != UD.to) return !1;
-         let xD = function(DD, JD) {
-           let FD = fJ(DD, DD.selection.main.head),
-             sD = FD.brackets || yJ.brackets;
- ... (189 more removed lines; see GitHub link above)
+       return mI.filter((JI => JI.family === II)).flatMap((II => [II.stillId, II.sourceId, II.fallingId, ...II.flowingIds]))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1491-L1502` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L78) · [Before (L1491-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L1491-L1502)

```diff
-       let FD = (0, UD.tb)(DD).resolveInner(JD + 1);
-       return FD.parent && FD.from == JD
-     }
- 
-     function iJ(DD, JD, FD) {
-       let sD = DD.charCategorizer(JD);
-       if (sD(DD.sliceDoc(JD - 1, JD)) != kD.i.Word) return JD;
-       for (let UD of FD) {
-         let FD = JD - UD.length;
-         if (DD.sliceDoc(FD, JD) == UD && sD(DD.sliceDoc(FD - 1, FD)) != kD.i.Word) return FD
-       }
-       return -1
+       return JI && "water" === II ? PI : 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1506-L1562` → after: `L85-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L85-L94) · [Before (L1506-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L1506-L1562)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       return [QD, RD, fD.of(DD), lD, EJ, XD]
-     }
-     const KJ = [{
-         key: "Ctrl-Space",
-         run: vD
-       }, {
-         mac: "Alt-`",
-         run: vD
-       }, {
-         mac: "Alt-i",
-         run: vD
-       }, {
-         key: "Escape",
-         run: DD => {
-           let JD = DD.state.field(RD, !1);
- ... (41 more removed lines; see GitHub link above)
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hI() + 1,
+         JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.g,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
+       const rI = new Uint8Array(II);
+       for (const pI of mI) {
+         const mI = ("water" === pI.family ? 1 : 2) << 4,
+           wI = JI && "water" === pI.family ? HI : 0,
+           MI = mI | wI | DI(pI.family, JI);
+         for (const JI of [pI.stillId, pI.sourceId]) JI < II && (rI[JI] = MI);
+         for (const JI of [pI.fallingId, ...pI.flowingIds]) JI < II && (rI[JI] = iI ? mI | wI | LI | ("flowing" !== (gI = EI.get(JI)).state ? 0 : 2 + Math.round(12 * gI.distance / gI.kind.reach)) : MI)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1592-L1943` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/364.js#L101-L102) · [Before (L1592-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/364.js#L1592-L1943)

```diff
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       return [uD, xD.of(Object.assign({
-         generatedID: Math.floor(1e9 * Math.random()).toString(36)
-       }, DD))]
-     }
- 
-     function zD(DD, JD) {
-       let {
-         version: FD,
-         unconfirmed: pD
-       } = DD.field(uD), {
-         clientID: zD
-       } = DD.facet(xD);
-       FD += JD.length;
-       let jD = [],
-         tD = null,
- ... (336 more removed lines; see GitHub link above)
+       let II = 0;
+       for (const JI of mI) II = Math.max(II, JI.stillId, JI.sourceId, JI.fallingId, ...JI.flowingIds);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L4)

```diff
-   55429: (DD, JD, FD) => {
+   46174: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L7-L28` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L7) · [Before (L7-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L7-L28)

```diff
-       g: () => iD,
-       ChangeSet: () => mD,
-       i: () => bJ,
-       j: () => HD,
-       l: () => KJ,
-       o: () => vD,
-       r: () => TD,
-       s: () => sJ,
-       w: () => HJ,
-       u: () => oJ,
-       z: () => YJ,
-       C: () => fJ,
-       G: () => WD,
-       I: () => hD,
-       J: () => nJ,
-       M: () => CD,
- ... (6 more removed lines; see GitHub link above)
+       h: () => qI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L30-L52` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L9-L19) · [Before (L30-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L30-L52)

```diff
-     let kD = [],
-       sD = [];
- 
-     function UD(DD) {
-       if (DD < 768) return !1;
-       for (let JD = 0, FD = kD.length;;) {
-         let UD = JD + FD >> 1;
-         if (DD < kD[UD]) FD = UD;
-         else {
-           if (!(DD >= sD[UD])) return !0;
-           JD = UD + 1
-         }
-         if (JD == FD) return !1
-       }
-     }
- 
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(43640),
+       rI = iI(43642),
+       mI = iI(43440),
+       EI = iI(43596),
+       gI = iI(43635),
+       wI = iI(43627),
+       MI = iI(43498),
+       uI = iI(43515),
+       xI = iI(43744),
+       kI = iI(43845),
+       eI = iI(43693);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L55-L73` → after: `L22-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L22-L30) · [Before (L55-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L55-L73)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? pD : zD)(DD, JD, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- 
-     function pD(DD, JD, FD) {
-       if (JD == DD.length) return JD;
-       JD && tD(DD.charCodeAt(JD)) && eD(DD.charCodeAt(JD - 1)) && JD--;
-       let kD = jD(DD, JD);
-       for (JD += yD(kD); JD < DD.length;) {
-         let sD = jD(DD, JD);
-         if (kD == dD || sD == dD || FD && UD(sD)) JD += yD(sD), kD = sD;
-         else {
-           if (!xD(sD)) break;
-           {
-             let FD = 0,
-               kD = JD - 2;
-             for (; kD >= 0 && xD(jD(DD, kD));) FD++, kD -= 2;
- ... (3 more removed lines; see GitHub link above)
+       let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const pI = JI.width,
+         rI = JI.height;
+       if (II instanceof Float32Array) {
+         let JI = II.byteLength / II.BYTES_PER_ELEMENT;
+         const iI = new Uint8Array(JI);
+         for (; --JI >= 0;) {
+           let pI = II[JI];
+           pI < 0 ? pI = 0 : pI > 1 && (pI = 1), iI[JI] = 255 * pI
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L76-L83` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L34-L43) · [Before (L76-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L76-L83)

```diff
-       return JD
-     }
- 
-     function zD(DD, JD, FD) {
-       for (; JD > 0;) {
-         let kD = pD(DD, JD - 2, FD);
-         if (kD < JD) return kD;
-         JD--
+       const mI = document.createElement("canvas");
+       mI.width = pI, mI.height = rI;
+       const EI = mI.getContext("2d");
+       if (!EI) return null;
+       const gI = EI.createImageData(pI, rI);
+       if (gI.data.set(II), EI.putImageData(gI, 0, 0), iI) {
+         const II = document.createElement("canvas");
+         II.width = pI, II.height = rI;
+         const JI = II.getContext("2d");
+         return JI ? (JI.translate(0, rI), JI.scale(1, -1), JI.drawImage(mI, 0, 0), II.toDataURL("image/png")) : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L85-L92` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L45) · [Before (L85-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L85-L92)

```diff
-       return 0
-     }
- 
-     function jD(DD, JD) {
-       let FD = DD.charCodeAt(JD);
-       if (!eD(FD) || JD + 1 == DD.length) return FD;
-       let kD = DD.charCodeAt(JD + 1);
-       return tD(kD) ? kD - 56320 + (FD - 55296 << 10) + 65536 : FD
+       return mI.toDataURL("image/png")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L96-L319` → after: `L49-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L49-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L49-L91) · [Before (L96-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L96-L319)

```diff
-       return DD >= 56320 && DD < 57344
-     }
- 
-     function eD(DD) {
-       return DD >= 55296 && DD < 56320
-     }
- 
-     function yD(DD) {
-       return DD < 65536 ? 1 : 2
-     }
-     class hD {
-       lineAt(DD) {
-         if (DD < 0 || DD > this.length) throw new RangeError(`Invalid position ${DD} in document of length ${this.length}`);
-         return this.lineInner(DD, !1, 1, 0)
-       }
-       line(DD) {
- ... (208 more removed lines; see GitHub link above)
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const pI = II.getInternalTexture();
+       if (!pI) return null;
+       const rI = II._readPixelsSync(JI, iI);
+       return rI ? PI(rI, II.getSize(), pI.invertY) : null
+     }
+     async function LI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const pI = II.getInternalTexture();
+       if (!pI) return null;
+       const rI = await II.readPixels(JI, iI);
+       return rI ? PI(rI, II.getSize(), pI.invertY) : null
+     }
+     var XI = iI(44053),
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L324-L379` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L94-L97) · [Before (L324-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L324-L379)

```diff
- 
-         function zD(DD) {
-           let JD;
-           if (DD.lines > sD && DD instanceof GD)
-             for (let FD of DD.children) zD(FD);
-           else DD.lines > UD && (dD > UD || !dD) ? (jD(), xD.push(DD)) : DD instanceof rD && dD && (JD = pD[pD.length - 1]) instanceof rD && DD.lines + JD.lines <= 32 ? (dD += DD.lines, uD += DD.length + 1, pD[pD.length - 1] = new rD(JD.text.concat(DD.text), JD.length + 1 + DD.le … [truncated]
-         }
- 
-         function jD() {
-           0 != dD && (xD.push(1 == pD.length ? pD[0] : GD.from(pD, uD)), uD = -1, dD = pD.length = 0)
-         }
-         for (let tD of DD) zD(tD);
-         return jD(), 1 == xD.length ? xD[0] : new GD(xD, JD)
-       }
-     }
- 
- ... (40 more removed lines; see GitHub link above)
+         return II = class extends AI {
+           static _CreateVideoTexture(JI, iI, pI) {
+             arguments.length > 5 && void 0 !== arguments[5] || II.TRILINEAR_SAMPLINGMODE;
+             throw (0, MI.j)("VideoTexture")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L381-L531` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L99-L100) · [Before (L381-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L381-L531)

```diff
-         }
-       }
-       next() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return DD < 0 && (this.nextInner(-DD, -this.dir), DD = this.value.length), this.nextInner(DD, this.dir)
-       }
-     }
-     class fD {
-       constructor(DD, JD, FD) {
-         this.value = "", this.done = !1, this.cursor = new SD(DD, JD > FD ? -1 : 1), this.pos = JD > FD ? DD.length : 0, this.from = Math.min(JD, FD), this.to = Math.max(JD, FD)
-       }
-       nextInner(DD, JD) {
-         if (JD < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         DD += Math.max(0, JD < 0 ? this.pos - this.to : this.from - this.pos);
-         let FD = JD < 0 ? this.pos - this.from : this.to - this.pos;
-         DD > FD && (DD = FD), FD -= DD;
- ... (135 more removed lines; see GitHub link above)
+           get noMipmap() {
+             return this._noMipmap
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L533-L588` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L102-L103) · [Before (L533-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L533-L588)

```diff
-           kD = uD
-         }
-         if (DD > kD) throw new RangeError(`Position ${DD} is out of range for changeset of length ${kD}`);
-         return sD
-       }
-       touchesRange(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD;
-         for (let FD = 0, kD = 0; FD < this.sections.length && kD <= JD;) {
-           let sD = kD + this.sections[FD++];
-           if (this.sections[FD++] >= 0 && kD <= JD && sD >= DD) return !(kD < DD && sD > JD) || "cover";
-           kD = sD
-         }
-         return !1
-       }
-       toString() {
-         let DD = "";
- ... (40 more removed lines; see GitHub link above)
+           get mimeType() {
+             return this._mimeType
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L590-L619` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L105-L106) · [Before (L590-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L590-L619)

```diff
-           sD += UD
-         }
-         return new mD(JD, FD)
-       }
-       compose(DD) {
-         return this.empty ? DD : DD.empty ? this : ND(this, DD, !0)
-       }
-       map(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return DD.empty ? this : MD(this, DD, JD, !0)
-       }
-       iterChanges(DD) {
-         YD(this, DD, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
-       }
-       get desc() {
-         return iD.create(this.sections)
- ... (14 more removed lines; see GitHub link above)
+           set isBlocking(II) {
+             this._isBlocking = II
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L621-L625` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L108-L109) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L621-L625)

```diff
-           let uD = DD[UD++];
-           for (; xD < uD;) {
-             if (sD.done) break DD;
-             let DD = Math.min(sD.len, uD - xD);
-             KD(JD, DD, -1), KD(kD, DD, -1 == sD.ins ? -1 : 0 == sD.off ? sD.ins : 0), sD.forward(DD), xD += DD
+           get isBlocking() {
+             return this._isBlocking
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L627-L670` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L111-L112) · [Before (L627-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L627-L670)

```diff
-         }
-         return {
-           changes: new mD(JD, FD),
-           filtered: iD.create(kD)
-         }
-       }
-       toJSON() {
-         let DD = [];
-         for (let JD = 0; JD < this.sections.length; JD += 2) {
-           let FD = this.sections[JD],
-             kD = this.sections[JD + 1];
-           kD < 0 ? DD.push(FD) : 0 == kD ? DD.push([FD]) : DD.push([FD].concat(this.inserted[JD >> 1].toJSON()))
-         }
-         return DD
-       }
-       static of (DD, JD, FD) {
- ... (28 more removed lines; see GitHub link above)
+           get invertY() {
+             return this._invertY
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L672-L686` → after: `L114-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L114-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L114-L152) · [Before (L672-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L672-L686)

```diff
-         }(DD), dD(!xD), xD
-       }
-       static empty(DD) {
-         return new mD(DD ? [DD, -1] : [], [])
-       }
-       static fromJSON(DD) {
-         if (!Array.isArray(DD)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let JD = [],
-           FD = [];
-         for (let kD = 0; kD < DD.length; kD++) {
-           let sD = DD[kD];
-           if ("number" == typeof sD) JD.push(sD, -1);
-           else {
-             if (!Array.isArray(sD) || "number" != typeof sD[0] || sD.some(((DD, JD) => JD && "string" != typeof DD))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == sD.length) JD.push(sD[0], 0);
+           constructor(JI, iI, rI, EI) {
+             let gI, wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.TRILINEAR_SAMPLINGMODE,
+               MI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               xI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               kI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               eI = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               PI = arguments.length > 9 ? arguments[9] : void 0,
+               DI = arguments.length > 10 ? arguments[10] : void 0,
+               LI = arguments.length > 11 ? arguments[11] : void 0,
+               HI = arguments.length > 12 ? arguments[12] : void 0,
+               qI = arguments.length > 13 ? arguments[13] : void 0;
+             super(iI), this.url = ((0, pI.i)(this, VI), (0, pI.i)(this, bI, null)), this.uOffset = ((0, pI.i)(this, WI), (0, pI.i)(this, GI, 0)), this.vOffset = ((0, pI.i)(this, jI), (0, pI.i)(this, oI, 0)), this.uScale = ((0, pI.i)(this, fI), (0, pI.i)(this, sI, 1)), this.vScale … [truncated]
+             let hI = !1,
+               ZI = null,
+               KI = !0;
+             "object" === typeof rI && null !== rI ? (gI = rI.noMipmap ?? !1, EI = rI.invertY ?? !XI.d, wI = rI.samplingMode ?? II.TRILINEAR_SAMPLINGMODE, MI = rI.onLoad ?? null, xI = rI.onError ?? null, kI = rI.buffer ?? null, eI = rI.deleteBuffer ?? !1, PI = rI.format, DI = rI.m … [truncated]
+ ... (23 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L688-L689` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L154-L159) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L688-L689)

```diff
-               for (; FD.length < kD;) FD.push(hD.empty);
-               FD[kD] = hD.of(sD.slice(1)), JD.push(sD[0], FD[kD].length)
+               try {
+                 this._texture = cI.createTexture(this.url, gI, this._invertY, yI, wI, nI, CI, this._buffer, void 0, this._format, this._forcedExtension, DI, LI, HI, hI)
+               } catch (FI) {
+                 throw CI("error loading", FI), FI
+               }
+               eI && (this._buffer = null)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L692-L750` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L162-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L162-L170) · [Before (L692-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L692-L750)

```diff
-         }
-         return new mD(JD, FD)
-       }
-       static createSet(DD, JD) {
-         return new mD(DD, JD)
-       }
-     }
- 
-     function KD(DD, JD, FD) {
-       let kD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == JD && FD <= 0) return;
-       let sD = DD.length - 2;
-       sD >= 0 && FD <= 0 && FD == DD[sD + 1] ? DD[sD] += JD : sD >= 0 && 0 == JD && 0 == DD[sD] ? DD[sD + 1] += FD : kD ? (DD[sD] += JD, DD[sD + 1] += FD) : DD.push(JD, FD)
-     }
- 
-     function ED(DD, JD, FD) {
- ... (43 more removed lines; see GitHub link above)
+           updateURL(II) {
+             let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               iI = arguments.length > 2 ? arguments[2] : void 0,
+               pI = arguments.length > 3 ? arguments[3] : void 0;
+             this.url && (this.releaseInternalTexture(), this.k_().markAllMaterialsAsDirty(1, (II => II.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = II), this.url = II, this._buffer = JI, this._forcedExtension = pI, this.delayLoadState = 4;
+             const rI = this._delayedOnLoad;
+             this._delayedOnLoad = () => {
+               rI ? rI() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), iI && iI()
+             }, this.delayLoad()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L752-L767` → after: `L172-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L172-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L172-L208) · [Before (L752-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L752-L767)

```diff
-           xD.next()
-         } else {
-           if (!(UD.ins >= 0)) {
-             if (UD.done && xD.done) return sD ? mD.createSet(kD, sD) : iD.create(kD);
-             throw new Error("Mismatched change set lengths")
-           } {
-             let DD = 0,
-               JD = UD.len;
-             for (; JD;) {
-               if (++dD > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-a");
-               if (-1 == xD.ins) {
-                 let FD = Math.min(JD, xD.len);
-                 DD += FD, JD -= FD, xD.forward(FD)
-               } else {
-                 if (!(0 == xD.ins && xD.len < JD)) break;
-                 JD -= xD.len, xD.next()
+           delayLoad() {
+             if (4 !== this.delayLoadState) return;
+             const II = this.k_();
+             if (!II) return;
+             let JI = this.url;
+             !JI && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (JI = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(JI, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
+           }
+           _prepareRowForTextureGeneration(II, JI, iI, pI) {
+             II *= this._cachedUScale, JI *= this._cachedVScale, II -= this.uRotationCenter * this._cachedUScale, JI -= this.vRotationCenter * this._cachedVScale, iI -= this.wRotationCenter, EI.v.TransformCoordinatesFromFloatsToRef(II, JI, iI, this._rowGenerationMatrix, pI), pI.x  … [truncated]
+           }
+           getTextureMatrix() {
+             let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+             if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * II === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && t … [truncated]
+             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * II, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
+             const JI = this.k_();
+             if (!JI) return this._cachedTextureMatrix;
+ ... (21 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L770` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L213) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L770)

```diff
-             KD(kD, DD, uD < UD.i ? UD.ins : 0), sD && uD < UD.i && ED(sD, kD, UD.text), uD = UD.i, UD.forward(UD.len - JD)
+             return iI && JI.markAllMaterialsAsDirty(1, (II => II.hasTexture(this))), this._cachedReflectionTextureMatrix
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L772-L795` → after: `L215-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L215-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L215-L230) · [Before (L772-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L772-L795)

```diff
-         }
-       }
-     }
- 
-     function ND(DD, JD) {
-       let FD = [],
-         kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         sD = new aD(DD),
-         UD = new aD(JD),
-         xD = 0;
-       for (let dD = !1;;) {
-         if (++xD > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (sD.done && UD.done) return kD ? mD.createSet(FD, kD) : iD.create(FD);
-         if (0 == sD.ins) KD(FD, sD.len, 0, dD), sD.next();
-         else if (0 != UD.len || UD.done) {
-           if (sD.done || UD.done) throw new Error("Mismatched change set lengths");
- ... (8 more removed lines; see GitHub link above)
+           clone() {
+             const JI = {
+               noMipmap: this._noMipmap,
+               invertY: this._invertY,
+               samplingMode: this.samplingMode,
+               onLoad: void 0,
+               onError: void 0,
+               buffer: this._texture ? this._texture._buffer : void 0,
+               deleteBuffer: this._deleteBuffer,
+               format: this.textureFormat,
+               mimeType: this.mimeType,
+               loaderOptions: this._loaderOptions,
+               creationFlags: this._creationFlags,
+               useSRGBBuffer: this._useSRGBBuffer
+             };
+             return HI.c.Clone((() => new II(this._texture ? this._texture.url : null, this.k_(), JI)), this)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L797-L962` → after: `L232-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L232-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L232-L243) · [Before (L797-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L797-L962)

```diff
-         } else KD(FD, 0, UD.ins, dD), kD && ED(kD, FD, UD.text), UD.next()
-       }
-     }
-     class aD {
-       constructor(DD) {
-         this.set = DD, this.i = 0, this.next()
-       }
-       next() {
-         let {
-           sections: DD
-         } = this.set;
-         this.i < DD.length ? (this.len = DD[this.i++], this.ins = DD[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
-       }
-       get done() {
-         return -2 == this.ins
-       }
- ... (150 more removed lines; see GitHub link above)
+           serialize() {
+             const JI = this.name;
+             II.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+             const iI = super.serialize(II._SerializeInternalTextureUniqueId);
+             if (!iI) return null;
+             if (II.SerializeBuffers || II.ForceSerializeBuffers)
+               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) iI.base64String = this._buffer, iI.name = iI.name.replace("data:", "");
+               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+               const II = this.mimeType || "image/png";
+               iI.base64String = `data:${II};base64,${(0,eI.h)(this._buffer)}`
+             } else(II.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (iI.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? DI(this) : LI(this));
+             return iI.invertY = this._invertY, iI.samplingMode = this.samplingMode, iI._creationFlags = this._creationFlags, iI._useSRGBBuffer = this._useSRGBBuffer, II._SerializeInternalTextureUniqueId && (iI.internalTextureUniqueId = this._texture?.uniqueId), iI.internalTexture … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L964-L1034` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L245-L246) · [Before (L964-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L964-L1034)

```diff
-         }
-         return new HD(DD, JD)
-       }
-     }
- 
-     function oD(DD, JD) {
-       for (let FD of DD.xt)
-         if (FD.to > JD) throw new RangeError("Selection points outside of document")
-     }
-     let gD = 0;
-     class vD {
-       constructor(DD, JD, FD, kD, sD) {
-         this.combine = DD, this.compareInput = JD, this.compare = FD, this.isStatic = kD, this.id = gD++, this.default = DD([]), this.extensions = "function" == typeof sD ? sD(this) : sD
-       }
-       get reader() {
-         return this
- ... (55 more removed lines; see GitHub link above)
+           getClassName() {
+             return "Texture"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L1036-L1116` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L248-L249) · [Before (L1036-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L1036-L1116)

```diff
-         }
-       }
-     }
- 
-     function OD(DD, JD, FD) {
-       if (DD.length != JD.length) return !1;
-       for (let kD = 0; kD < DD.length; kD++)
-         if (!FD(DD[kD], JD[kD])) return !1;
-       return !0
-     }
- 
-     function QD(DD, JD) {
-       let FD = !1;
-       for (let kD of JD) 1 & pJ(DD, kD) && (FD = !0);
-       return FD
-     }
- ... (65 more removed lines; see GitHub link above)
+           dispose() {
+             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L1118-L1228` → after: `L251-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L251-L254) · [Before (L1118-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L1118-L1228)

```diff
-         }
-       }
-       init(DD) {
-         return [this, wD.of({
-           field: this,
-           create: DD
-         })]
-       }
-       get extension() {
-         return this
-       }
-     }
-     const AD = 4,
-       DJ = 3,
-       JJ = 2,
-       FJ = 1;
- ... (95 more removed lines; see GitHub link above)
+           static Parse(JI, iI, pI) {
+             if (JI.customType) {
+               const II = xI.b.Instantiate(JI.customType).Parse(JI, iI, pI);
+               return JI.samplingMode && II.updateSamplingMode && II._samplingMode && II._samplingMode !== JI.samplingMode && II.updateSamplingMode(JI.samplingMode), II
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L1230-L1451` → after: `L256-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L256-L266) · [Before (L1230-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L1230-L1451)

```diff
-           else {
-             for (let JD of DD) 0 == JD.type ? (xD[JD.id] = dD.length << 1 | 1, dD.push(JD.value)) : (xD[JD.id] = uD.length << 1, uD.push((DD => JD.dynamicSlot(DD))));
-             xD[JD.id] = uD.length << 1, uD.push((FD => XD(FD, JD, DD)))
-           }
-         }
-         let zD = uD.map((DD => DD(xD)));
-         return new uJ(DD, UD, zD, xD, dD, sD)
-       }
-     }
- 
-     function pJ(DD, JD) {
-       if (1 & JD) return 2;
-       let FD = JD >> 1,
-         kD = DD.status[FD];
-       if (4 == kD) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & kD) return kD;
- ... (206 more removed lines; see GitHub link above)
+             if (JI.isCube && !JI.isRenderTarget) return II._CubeTextureParser(JI, iI, pI);
+             const rI = void 0 !== JI.internalTextureUniqueId;
+             if (!JI.name && !JI.isRenderTarget && !rI) return null;
+             let mI;
+             if (rI) {
+               const II = iI.DH().getLoadedTexturesCache();
+               for (const iI of II)
+                 if (iI.uniqueId === JI.internalTextureUniqueId) {
+                   mI = iI;
+                   break
+                 }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L1453-L1635` → after: `L268-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L268-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L268-L336) · [Before (L1453-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L1453-L1635)

```diff
-             return !1
-           }(JD)) return bJ.Word;
-         for (let FD = 0; FD < DD.length; FD++)
-           if (JD.indexOf(DD[FD]) > -1) return bJ.Word;
-         return bJ.Other
-       }
-     }
-     class KJ {
-       constructor(DD, JD, FD, kD, sD, UD) {
-         this.config = DD, this.doc = JD, this.selection = FD, this.values = kD, this.status = DD.statusTemplate.slice(), this.computeSlot = sD, UD && (UD._state = this);
-         for (let xD = 0; xD < this.config.dynamicSlots.length; xD++) pJ(this, xD << 1);
-         this.computeSlot = null
-       }
-       field(DD) {
-         let JD = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           FD = this.config.address[DD.id];
- ... (167 more removed lines; see GitHub link above)
+             const EI = II => {
+               if (II && II._texture && (II._texture._cachedWrapU = null, II._texture._cachedWrapV = null, II._texture._cachedWrapR = null), JI.samplingMode) {
+                 const iI = JI.samplingMode;
+                 II && II.samplingMode !== iI && II.updateSamplingMode(iI)
+               }
+               if (II && JI.animations)
+                 for (let iI = 0; iI < JI.animations.length; iI++) {
+                   const pI = JI.animations[iI],
+                     rI = (0, wI.e)("BABYLON.Animation");
+                   rI && II.animations.push(rI.Parse(pI))
+                 }
+               II && II._texture && (rI && !mI && II._texture._setUniqueId(JI.internalTextureUniqueId), II._texture.label = JI.internalTextureLabel)
+             };
+             return HI.c.Parse((() => {
+               let rI = !0;
+               if (JI.noMipmap && (rI = !1), JI.mirrorPlane) {
+ ... (53 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L1637-L1781` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L338-L340) · [Before (L1637-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L1637-L1781)

```diff
-         }
-       for (let sD in JD) void 0 === kD[sD] && (kD[sD] = JD[sD]);
-       return kD
-     }
-     KJ.allowMultipleSelections = tJ, KJ.tabSize = vD.define({
-       combine: DD => DD.length ? DD[0] : 4
-     }), KJ.lineSeparator = eJ, KJ.readOnly = GJ, KJ.phrases = vD.define({
-       compare(DD, JD) {
-         let FD = Object.keys(DD),
-           kD = Object.keys(JD);
-         return FD.length == kD.length && FD.every((FD => DD[FD] == JD[FD]))
-       }
-     }), KJ.languageData = jJ, KJ.changeFilter = yJ, KJ.transactionFilter = hJ, KJ.transactionExtender = rJ, xJ.reconfigure = fJ.define();
-     class YJ {
-       eq(DD) {
-         return this == DD
- ... (129 more removed lines; see GitHub link above)
+           static CreateFromBase64String(JI, iI, pI, rI, mI) {
+             let EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II.TRILINEAR_SAMPLINGMODE;
+             return new II("data:" + iI, pI, rI, mI, EI, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, JI, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L1783-L1792` → after: `L342-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L342-L352) · [Before (L1783-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L1783-L1792)

```diff
-         }
-         let sD = this.nextLayer.map(DD);
-         return 0 == JD.length ? sD : new HJ(FD, JD, sD || HJ.empty, kD)
-       }
-       between(DD, JD, FD) {
-         if (!this.isEmpty) {
-           for (let kD = 0; kD < this.chunk.length; kD++) {
-             let sD = this.chunkPos[kD],
-               UD = this.chunk[kD];
-             if (JD >= sD && DD <= sD + UD.length && !1 === UD.between(sD, DD - sD, JD - sD, FD)) return
+           static LoadFromDataString(JI, iI, pI) {
+             let rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               mI = arguments.length > 4 ? arguments[4] : void 0,
+               EI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+               gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : II.TRILINEAR_SAMPLINGMODE,
+               wI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               MI = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+               uI = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+               xI = arguments.length > 10 ? arguments[10] : void 0,
+               kI = arguments.length > 11 ? arguments[11] : void 0;
+             return "data:" !== JI.substring(0, 5) && (JI = "data:" + JI), new II(JI, pI, mI, EI, gI, wI, MI, iI, rI, uI, void 0, void 0, xI, kI)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L1794-L1857` → after: `L354-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L354-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L354-L375) · [Before (L1794-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L1794-L1857)

```diff
-           this.nextLayer.between(DD, JD, FD)
-         }
-       }
-       iter() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return PJ.from([this]).goto(DD)
-       }
-       get isEmpty() {
-         return this.nextLayer == this
-       }
-       static iter(DD) {
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return PJ.from(DD).goto(JD)
-       }
-       static compare(DD, JD, FD, kD) {
-         let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
- ... (48 more removed lines; see GitHub link above)
+         }, (() => {
+           const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(AI[Symbol.metadata] ?? null) : void 0;
+           JI = [(0, rI.L)()], iI = [(0, rI.L)()], PI = [(0, rI.L)()], qI = [(0, rI.L)()], hI = [(0, rI.L)()], ZI = [(0, rI.L)()], KI = [(0, rI.L)()], yI = [(0, rI.L)()], cI = [(0, rI.L)()], nI = [(0, rI.L)()], CI = [(0, rI.L)()], FI = [(0, rI.L)()], NI = [(0, rI.L)()], (0, pI.g)( … [truncated]
+             kind: "getter",
+             name: "isBlocking",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "isBlocking" in II,
+               get: II => II.isBlocking
+             },
+             metadata: mI
+           }, null, VI), (0, pI.g)(null, null, JI, {
+             kind: "field",
+             name: "url",
+             static: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L1859-L2145` → after: `L377-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L377-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/365.js#L377-L539) · [Before (L1859-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/365.js#L1859-L2145)

```diff
-             return DD
-           }(DD) : DD) FD.add(kD.from, kD.to, kD.value);
-         return FD.finish()
-       }
-       static join(DD) {
-         if (!DD.length) return HJ.empty;
-         let JD = DD[DD.length - 1];
-         for (let FD = DD.length - 2; FD >= 0; FD--)
-           for (let kD = DD[FD]; kD != HJ.empty; kD = kD.nextLayer) JD = new HJ(kD.chunkPos, kD.chunk, JD, Math.max(kD.rFD, JD.rFD));
-         return JD
-       }
-     }
-     HJ.empty = new HJ([], [], null, -1), HJ.empty.nextLayer = HJ.empty;
-     class oJ {
-       finishChunk(DD) {
-         this.chunks.push(new RJ(this.from, this.to, this.value, this.rFD)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.rFD), this.rFD = -1, DD && (this.from = [], this.to = [], this.value = [])
- ... (271 more removed lines; see GitHub link above)
+             },
+             metadata: mI
+           }, bI, WI), (0, pI.g)(null, null, iI, {
+             kind: "field",
+             name: "uOffset",
+             static: !1,
+             private: !1,
+             access: {
+               has: II => "uOffset" in II,
+               get: II => II.uOffset,
+               set: (II, JI) => {
+                 II.uOffset = JI
+               }
+             },
+             metadata: mI
+           }, GI, jI), (0, pI.g)(null, null, PI, {
+ ... (147 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/366.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/366.js#L4)

```diff
-   55524: (DD, JD, FD) => {
+   46264: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/366.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/366.js#L6)

```diff
-       e: () => kD
+       b: () => YI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L7378` → after: `L8-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L8-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L786) · [Before (L8-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L7378)

```diff
-     const kD = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7355 more removed lines; see GitHub link above)
+     var pI = iI(66),
+       rI = iI(1427),
+       mI = iI.n(rI),
+       EI = iI(42073),
+       gI = iI(1566),
+       wI = iI(1908),
+       MI = iI(7136),
+       uI = iI(45023),
+       xI = iI(468),
+       kI = iI(38350),
+       eI = iI(42071),
+       PI = iI(1453);
+     const DI = (0, pI.memo)((function(II) {
+       let {
+         badge: JI,
+         rarities: iI,
+ ... (763 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L16)

```diff
-   55527: (DD, JD, FD) => {
-     function kD() {
-       return kD = Object.assign ? Object.assign.bind() : function(DD) {
-         for (var JD = 1; JD < arguments.length; JD++) {
-           var FD = arguments[JD];
-           for (var kD in FD)({}).hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
-         }
-         return DD
-       }, kD.apply(null, arguments)
-     }
-     FD.d(JD, {
-       b: () => tD,
-       d: () => dD
+   46266: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LegacyShaderPackCategory: () => AI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L18-L33` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L8-L38) · [Before (L18-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L18-L33)

```diff
-     var sD = !1;
-     try {
-       sD = "undefined" !== typeof localStorage
-     } catch (yD) {}
-     var UD = "undefined" !== typeof process,
-       xD = sD && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || UD && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(DD) {
-         return ""
-       };
+     var pI = iI(66),
+       rI = iI(2008),
+       mI = iI(1566),
+       EI = iI(114),
+       gI = iI(9864),
+       wI = iI(1042),
+       MI = iI(5828),
+       uI = iI(9895),
+       xI = iI(9885),
+       kI = iI(5850),
+       eI = iI(9891),
+       PI = iI(5853),
+       DI = iI(7938),
+       LI = iI(9932),
+       XI = iI(45150),
+       HI = iI(9853),
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L35-L116` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L40-L41) · [Before (L35-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L35-L116)

```diff
-     function dD(DD, JD, FD, sD, UD) {
-       void 0 === sD && (sD = {});
-       var xD = kD({}, zD(FD), sD),
-         dD = function(DD, JD, FD, sD, UD) {
-           var xD = [].concat(JD),
-             dD = eD(DD, FD, sD),
-             uD = dD.compilerHost,
-             pD = dD.updateFile,
-             zD = dD.deleteFile,
-             jD = new Map,
-             tD = 0,
-             yD = kD({}, uD, {
-               getProjectVersion: function() {
-                 return tD.toString()
-               },
-               getCompilationSettings: function() {
- ... (66 more removed lines; see GitHub link above)
+     function NI(II) {
+       return null !== II && void 0 === II.preset ? II : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L120-L121` → after: `L45-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L45-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L45-L62) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L120-L121)

```diff
-       throw new Error("Method '" + DD + "' is not implemented.")
-     }
+       var JI;
+       let {
+         setApplySettingsCallback: iI
+       } = II;
+       const {
+         t: AI
+       } = (0, mI.D)(), VI = (0, qI.h)(), [bI, WI] = (0, pI.useState)(null), [GI, jI] = (0, pI.useState)(null), [oI, fI] = (0, pI.useState)(null), [sI, tI] = (0, pI.useState)(null), [SI] = (0, pI.useState)(wI.m), [TI, dI] = (0, pI.useState)(!1), [aI, OI] = (0, pI.useState)(!0), [Y … [truncated]
+         loading: vI,
+         error: zI,
+         setError: BI,
+         onFiles: IJ
+       } = (0, HI.f)((async II => {
+         const JI = await (0, gI.loadPageShaderPackCompiler)();
+         if (!JI) return void BI(AI("shaderPack:compilerUnavailable"));
+         fI(JI);
+         const iI = (0, uI.toStoredShaderPack)(II, await (0, xI.i)(JI, II.files));
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L123-L128` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L64-L65) · [Before (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L123-L128)

```diff
-     function pD(DD, JD) {
-       return function() {
-         for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
-         var UD = JD.apply(void 0, kD),
-           dD = "string" === typeof UD ? UD.slice(0, 80) + "..." : UD;
-         return xD.apply(void 0, ["> " + DD].concat(kD)), xD("< " + dD), UD
+       function JJ(II, JI, pI) {
+         (0, hI.e)(II, JI, (0, MI.b)(), pI) && ((0, MI.c)(), iI((() => LI.l)))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L130-L195` → after: `L67-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L67-L74) · [Before (L130-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L130-L195)

```diff
-     }
-     var zD = function(DD) {
-         return kD({}, DD.getDefaultCompilerOptions(), {
-           jsx: DD.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: DD.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
-           skipDefaultLibCheck: !0
-         }, DD.versionMajorMinor && Number(DD.versionMajorMinor.split(".")[0]) >= 6 ? {
-           ignoreDeprecations: "6.0"
-         } : {
-           moduleResolution: DD.ModuleResolutionKind.NodeJs
-         })
-       },
- ... (50 more removed lines; see GitHub link above)
+       async function iJ(II, JI) {
+         OI(!0), lI(II), BI(null), (0, PI.noteShaderPackChosen)();
+         try {
+           await JI()
+         } catch (iI) {
+           console.error("Failed to change the shader pack", iI), BI(AI("shaderPack:unexpectedError"))
+         } finally {
+           OI(!1), lI(null)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L197-L205` → after: `L76-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L76-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L76-L155) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L197-L205)

```diff
-       }
-     }
- 
-     function eD(DD, JD, FD) {
-       var sD = new Map;
-       return {
-         compilerHost: kD({}, DD, {
-           getCanonicalFileName: function(DD) {
-             return DD
+       }(0, pI.useEffect)((() => {
+         let II = !1;
+         return async function() {
+           const JI = (0, EI.hasUsableWebGpuAdapter)(),
+             [iI, pI] = await Promise.all([(0, kI.i)(), (0, uI.loadOwnShaderPack)()]);
+           if (II) return;
+           WI(iI), jI(pI), RI(!0), OI(!1);
+           const rI = null !== iI ? (0, gI.loadPageShaderPackCompiler)() : null,
+             mI = await JI;
+           if (II) return;
+           tI(mI), mI || (0, nI.g)().then((JI => {
+             II || dI(JI)
+           }));
+           const wI = await rI;
+           if (II) return;
+           if (fI(wI), null === iI || null === wI) return;
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L207-L208` → after: `L157-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L157-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L157-L195) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L207-L208)

```diff
-           getDefaultLibFileName: function() {
-             return "/" + FD.getDefaultLibFileName(JD)
+           busy: aI || vI,
+           presetsDisabled: YI || !0 !== sI,
+           onlyNone: QI,
+           ownPackName: null !== (JI = null === mJ || void 0 === mJ ? void 0 : mJ.manifest.name) && void 0 !== JI ? JI : null,
+           t: AI
+         }), QI ? (0, CI.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: AI(null !== bI ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
+         }) : !1 === sI && (0, CI.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: AI(SI ? "shaderPack:needsWebGpuDisabledUntilRestart" : TI ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
+         }), null !== zI && (0, CI.jsxs)("div", {
+           className: "ShaderPackCategoryError",
+           children: [AI("general:error"), ": ", zI]
+         }), (0, eI.isShaderPackPreset)(pJ) && !QI && (0, CI.jsx)("div", {
+           className: "SettingBox ShaderPackSummary",
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L210-L229` → after: `L197-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/367.js#L197-L204) · [Before (L210-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/367.js#L210-L229)

```diff
-           getNewLine: function() {
-             return DD.newLine
-           },
-           getSourceFile: function(kD, UD) {
-             var xD, dD;
-             return sD.get(kD) || (dD = FD.createSourceFile(kD, DD.readFile(kD), null != (xD = null != UD ? UD : JD.target) ? xD : zD(FD).target, !1), sD.set(dD.fileName, dD), dD)
-           },
-           useCaseSensitiveFileNames: function() {
-             return DD.useCaseSensitiveFileNames
-           }
-         }),
-         updateFile: function(JD) {
-           var FD = sD.has(JD.fileName);
-           return DD.writeFile(JD.fileName, JD.text), sD.set(JD.fileName, JD), FD
-         },
-         deleteFile: function(JD) {
- ... (4 more removed lines; see GitHub link above)
+           paused: QI,
+           ...EJ
+         }), (0, CI.jsx)(HI.d, {
+           busy: aI || vI || YI,
+           disabled: aI || vI || YI || !0 !== sI || QI,
+           onFiles: IJ
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L121316` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L42) · [Before (L4-L121316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L121316)

```diff
-   55543: (DD, JD, FD) => {
-     var kD = "/index.js",
-       sD = {};
-     (DD => {
-       var JD = Object.defineProperty,
-         sD = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (DD, FD) => {
-           for (var kD in FD) JD(DD, kD, {
-             get: FD[kD],
-             enumerable: !0
-           })
-         }),
-         UD = {};
-       sD(UD, {
-         ANONYMOUS: () => Q8,
-         AccessFlags: () => pU,
-         AssertionLevel: () => LF,
- ... (121297 more removed lines; see GitHub link above)
+   46272: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       LegacyLobbyManageView: () => NI
+     });
+     var pI = iI(66),
+       rI = iI(2048),
+       mI = iI(42792),
+       EI = iI(4398),
+       gI = iI(4405),
+       wI = iI(42649),
+       MI = iI(1427),
+       uI = iI.n(MI),
+       xI = iI(1566),
+       kI = iI(1908),
+       eI = iI(2021),
+       PI = iI(5605),
+ ... (23 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L121318-L124949` → after: `L44-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L44-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/368.js#L44-L71) · [Before (L121318-L124949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/368.js#L121318-L124949)

```diff
-         getOrCreateInferredProjectForProjectRootPathIfEnabled(DD, JD) {
-           if (!this.useInferredProjectPerProjectRoot || DD.isDynamic && void 0 === JD) return;
-           if (JD) {
-             const DD = this.toCanonicalFileName(JD);
-             for (const JD of this.inferredProjects)
-               if (JD.projectRootPath === DD) return JD;
-             return this.createInferredProject(JD, !1, JD)
-           }
-           let FD;
-           for (const kD of this.inferredProjects) kD.projectRootPath && Bd(kD.projectRootPath, DD.path, this.host.getCurrentDirectory(), !this.host.useCaseSensitiveFileNames) && (FD && FD.projectRootPath.length > kD.projectRootPath.length || (FD = kD));
-           return FD
-         }
-         getOrCreateSingleInferredProjectIfEnabled() {
-           if (this.useSingleInferredProject) return this.inferredProjects.length > 0 && void 0 === this.inferredProjects[0].projectRootPath ? this.inferredProjects[0] : this.createInferredProject(this.currentDirectory, !0, void 0)
-         }
-         getOrCreateSingleInferredWithoutProjectRoot(DD) {
- ... (3616 more removed lines; see GitHub link above)
+       },
+       yI = 5,
+       cI = (0, pI.memo)((function(II) {
+         let {
+           page: JI,
+           manage: iI,
+           leaderboard: rI,
+           focusRequest: mI,
+           onFocused: EI,
+           ruleRowsShown: gI
+         } = II;
+         return "leaderboard" === JI ? (0, ZI.jsx)(pI.Suspense, {
+           fallback: (0, ZI.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, ZI.jsx)(eI.d, {})
+           }),
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L124951-L125351` → after: `L73-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L73-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/368.js#L73-L126) · [Before (L124951-L125351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/368.js#L124951-L125351)

```diff
-             function dD(DD) {
-               return DD.isLeaf() ? new tqD("") : new jqD
-             }
-             switch (2 === this.state && 1 === sD && (this.state = 1, this.branchNode = UD, this.lineCollectionAtBranch = FD), sD) {
-               case 0:
-                 this.goSubtree = !1, 4 !== this.state && UD.add(FD);
-                 break;
-               case 1:
-                 4 === this.state ? this.goSubtree = !1 : (xD = dD(FD), UD.add(xD), this.startPath.push(xD));
-                 break;
-               case 2:
-                 4 !== this.state ? (xD = dD(FD), UD.add(xD), this.startPath.push(xD)) : FD.isLeaf() || (xD = dD(FD), UD.add(xD), this.endBranch.push(xD));
-                 break;
-               case 3:
-                 this.goSubtree = !1;
-                 break;
- ... (385 more removed lines; see GitHub link above)
+     function nI(II) {
+       let {
+         page: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, xI.D)(), pI = KI[JI];
+       return (0, ZI.jsxs)(ZI.Fragment, {
+         children: [(0, ZI.jsx)(kI.d, {
+           name: pI.icon
+         }), " ", (0, ZI.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: iI(pI.title)
+         })]
+       })
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L125353-L125373` → after: `L128-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L128-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/368.js#L128-L223) · [Before (L125353-L125373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/368.js#L125353-L125373)

```diff
-         eqD = class DD {
-           constructor(DD, JD, FD, kD, sD, UD) {
-             this.telemetryEnabled = DD, this.logger = JD, this.host = FD, this.globalTypingsCacheLocation = kD, this.event = sD, this.maxActiveRequestCount = UD, this.activeRequestCount = 0, this.requestQueue = DF(), this.requestMap = new Map, this.requestedRegistry = !1, this.pa … [truncated]
-           }
-           isKnownTypesPackageName(DD) {
-             var JD;
-             return e9.validatePackageName(DD) === e9.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
-               kind: "typesRegistry"
-             })), !!(null == (JD = this.typesRegistryCache) ? void 0 : JD.has(DD)))
-           }
-           installPackage(DD) {
-             this.packageInstallId++;
-             const JD = {
-                 kind: "installPackage",
-                 ...DD,
-                 id: this.packageInstallId
- ... (5 more removed lines; see GitHub link above)
+         OI = () => {
+           var II, JI;
+           const iI = gI.current,
+             pI = iI.getBoundingClientRect().top + (null !== (II = null === (JI = MI.current) || void 0 === JI ? void 0 : JI.offsetHeight) && void 0 !== II ? II : 0),
+             rI = mI.map((II => {
+               var JI, iI;
+               return (null !== (JI = null === (iI = kI.current.get(II)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().top) && void 0 !== JI ? JI : 1 / 0) - pI
+             })),
+             EI = !fI && iI.scrollTop + iI.clientHeight >= iI.scrollHeight - 1;
+           FI(mI[function(II, JI) {
+             if (JI) return II.length - 1;
+             const iI = II.findLastIndex((II => II <= 1));
+             return Math.max(0, iI)
+           }(rI, EI)])
+         },
+         YI = () => {
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L125375-L125577` → after: `L225-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L225-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/368.js#L225-L235) · [Before (L125375-L125577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/368.js#L125375-L125577)

```diff
-               }));
-             return this.installer.send(JD), FD
-           }
-           attach(DD) {
-             this.projectService = DD, this.installer = this.createInstallerProcess()
-           }
-           onProjectClosed(DD) {
-             this.installer.send({
-               projectName: DD.getProjectName(),
-               kind: "closeProject"
-             })
-           }
-           enqueueInstallTypingsRequest(DD, JD, FD) {
-             const kD = SSD(DD, JD, FD);
-             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${b9(kD)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(kD) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${kD … [truncated]
-           }
- ... (187 more removed lines; see GitHub link above)
+               }), (0, ZI.jsx)(cI, {
+                 page: JI,
+                 manage: II.manage,
+                 leaderboard: II.leaderboard,
+                 focusRequest: II.focusRequest,
+                 onFocused: QI,
+                 ruleRowsShown: "rules" === JI ? sI : 1 / 0
+               })]
+             }, JI)
+           }))
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L125579-L125586` → after: `L237-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L237-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/368.js#L237-L276) · [Before (L125579-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/368.js#L125579-L125586)

```diff
-     })({
-       get exports() {
-         return sD
-       },
-       set exports(JD) {
-         sD = JD, DD.exports && (DD.exports = JD)
-       }
-     })
+     }
+ 
+     function FI(II) {
+       return void 0 === (null === II || void 0 === II ? void 0 : II.page) ? null : {
+         page: II.page,
+         seq: II.seq
+       }
+     }
+ 
+     function NI(II) {
+       let {
+         leaderboard: JI
+       } = II;
+       const iI = (0, wI.b)(),
+         MI = (0, gI.g)((0, mI.d)()),
+         uI = (0, EI.l)(),
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L6)

```diff
-   55815: (DD, JD, FD) => {
-     FD.d(JD, {
-       collectImportedWorldCodePluginNames: () => pD
+   56135: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       default: () => mp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L11` → after: `L8-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L8-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/369.js#L8-L173) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/369.js#L8-L11)

```diff
-     var kD = FD(4147),
-       sD = FD(42287),
-       UD = FD(55543),
-       xD = FD.n(UD);
+     var pI = iI(56138),
+       rI = iI(56184),
+       mI = iI(56192),
+       EI = iI(66),
+       gI = iI(88),
+       wI = iI(56206),
+       MI = iI(56212),
+       uI = iI(7820),
+       xI = iI(56218),
+       kI = iI(2640),
+       eI = iI(56224),
+       PI = iI(56242),
+       DI = iI.n(PI),
+       LI = iI(56197),
+       XI = iI(56204),
+       HI = iI(2021),
+ ... (150 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L14-L22` → after: `L176-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L176-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/369.js#L176-L440) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/369.js#L14-L22)

```diff
-       return xD().isImportDeclaration(DD) && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
-         const JD = DD.importClause;
-         if (!JD) return !0;
-         if (JD.isTypeOnly) return !1;
-         const FD = JD.namedBindings;
-         return !(FD && !xD().isNamespaceImport(FD)) || !!JD.name || FD.elements.some((DD => !DD.isTypeOnly))
-       }(DD) || xD().isExportDeclaration(DD) && DD.moduleSpecifier && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
-         return !DD.isTypeOnly && (!DD.exportClause || !xD().isNamedExports(DD.exportClause) || 0 === DD.exportClause.elements.length || DD.exportClause.elements.some((DD => !DD.isTypeOnly)))
-       }(DD) ? DD.moduleSpecifier.text : xD().isImportEqualsDeclaration(DD) && !DD.isTypeOnly && xD().isExternalModuleReference(DD.moduleReference) && DD.moduleReference.expression && xD().isStringLiteral(DD.moduleReference.expression) ? DD.moduleReference.expression.text : xD().i … [truncated]
+       return II.field(zI)
+     }
+     const JJ = FI.x.define(),
+       iJ = ["CodeLineFlash", "CodeLineFlashAgain"].map((II => NI.e.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${II} 1500ms ease-out`
+         }
+       }))),
+       pJ = [FI.z.define({
+         create: () => NI.e.none,
+         update(II, JI) {
+           let iI = II.map(JI.changes);
+           for (const pI of JI.effects)
+             if (pI.is(JJ)) {
+               const II = iJ[iI.iter().value === iJ[0] ? 1 : 0];
+ ... (249 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L26-L27` → after: `L444-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L444-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/369.js#L444-L588) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/369.js#L26-L27)

```diff
-       if (!JD.startsWith("./") && !JD.startsWith("../")) return;
-       const sD = ((DD.includes("/") ? DD.slice(0, DD.lastIndexOf("/") + 1) : "") + JD).split("/"),
+       const pI = iI.get(II);
+       return void 0 === pI ? JI("codeEditorWhatRan:waitsForUnknown") : JI("codeEditorWhatRan:waitsFor", {
+         when: pI
+       })
+     }
+     const nJ = 1e3,
+       CJ = 3e3,
+       FJ = FI.x.define(),
+       NJ = FI.z.define({
+         create: () => null,
+         update(II, JI) {
+           for (const iI of JI.effects) iI.is(FJ) && (II = iI.value);
+           return II
+         }
+       });
+ 
+ ... (129 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L29-L79` → after: `L590-L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L590-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/369.js#L590-L2090) · [Before (L29-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/369.js#L29-L79)

```diff
-       for (const kD of sD)
-         if ("" !== kD && "." !== kD)
-           if (".." !== kD) UD.push(kD);
-           else {
-             if (0 === UD.length) return;
-             UD.pop()
-           } const xD = UD.join("/");
-       for (const dD of [xD, `${xD}.ts`, `${xD}.js`])
-         if (dD in FD && !(0, kD.l)(dD)) return dD
-     }
- 
-     function pD(DD) {
-       const JD = new Set,
-         FD = (0, sD.c)(DD);
-       if (!FD) return [];
-       const kD = [FD],
- ... (35 more removed lines; see GitHub link above)
+       for (const {
+           callback: MI,
+           from: uI,
+           to: xI
+         }
+         of
+         function(II, JI, iI) {
+           const pI = new Map;
+           for (let rI = II.topNode.firstChild; null !== rI; rI = rI.nextSibling)
+             for (const II of uJ(rI, JI)) {
+               const mI = JI(II.from, II.to);
+               iI.has(mI) && (pI.delete(mI), pI.set(mI, {
+                 callback: mI,
+                 from: rI.from,
+                 to: rI.to
+               }))
+ ... (1485 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L6)

```diff
-   55599: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => nD
+   56138: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => WJ,
+       i: () => cJ,
+       j: () => HJ,
+       n: () => wI,
+       o: () => GJ,
+       p: () => MI,
+       t: () => kJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L18` → after: `L14-L15775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L14-L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L14-L15775) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L8-L18)

```diff
-     var kD = FD(66),
-       sD = FD(7461),
-       UD = FD(2204),
-       xD = FD(1319),
-       dD = FD.n(xD),
-       uD = FD(1862),
-       pD = FD(1447),
-       zD = FD(7440),
-       jD = FD(7455),
-       tD = FD(7458),
-       eD = FD(1349);
+     var pI = iI(56141),
+       rI = iI(56148),
+       mI = iI(56160);
+     class EI {
+       constructor(II, JI, iI, pI) {
+         this.state = II, this.pos = JI, this.explicit = iI, this.view = pI, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(II) {
+         let JI = (0, mI.pb)(this.state).resolveInner(this.pos, -1);
+         for (; JI && II.indexOf(JI.name) < 0;) JI = JI.parent;
+         return JI ? {
+           from: JI.from,
+           to: this.pos,
+           text: this.state.sliceDoc(JI.from, this.pos),
+           type: JI.type
+         } : null
+ ... (15746 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L21` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L15778) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L21)

```diff
-       return DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       return II.textDirectionAt(II.state.selection.main.head) == gI.g.LTR
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L23` → after: `L15780-L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15780-L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L15780-L15781) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L23)

```diff
-     zD.e.registerLanguage("javascript", jD.e), zD.e.registerLanguage("typescript", tD.e);
+     const QI = II => YI(II, !RI(II)),
+       UI = II => YI(II, RI(II));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L26-L27` → after: `L15784-L15802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15784-L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L15784-L15802) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L26-L27)

```diff
-       const FD = yD(DD).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${JD}" title="${FD}" aria-label="${FD}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       return aI(II, (iI => iI.empty ? II.moveByGroup(iI, JI) : OI(iI, JI)))
+     }
+     "undefined" != typeof Intl && Intl.Segmenter;
+ 
+     function vI(II, JI, iI) {
+       if (JI.type.prop(iI)) return !0;
+       let pI = JI.to - JI.from;
+       return pI && (pI > 2 || /[^\s,.;:]/.test(II.sliceDoc(JI.from, JI.to))) || JI.firstChild
+     }
+ 
+     function zI(II, JI, iI) {
+       let pI, rI, mI = (0, wI.pb)(II).resolveInner(JI.head),
+         gI = iI ? MI.j.closedBy : MI.j.openedBy;
+       for (let EI = JI.head;;) {
+         let JI = iI ? mI.childAfter(EI) : mI.childBefore(EI);
+         if (!JI) break;
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L31-L39` → after: `L15806-L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15806-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L15806-L15822) · [Before (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L31-L39)

```diff
-       const FD = [],
-         kD = DD.toLowerCase(),
-         sD = JD.toLowerCase();
-       let UD = 0;
-       for (; UD < DD.length;) {
-         const xD = kD.indexOf(sD, UD);
-         if (-1 === xD) {
-           FD.push(DD.slice(UD));
-           break
+       return aI(II, (iI => {
+         if (!iI.empty) return OI(iI, JI);
+         let pI = II.moveVertically(iI, JI);
+         return pI.head != iI.head ? pI : II.moveToLineBoundary(iI, JI)
+       }))
+     }
+     const IJ = II => BI(II, !1),
+       JJ = II => BI(II, !0);
+ 
+     function iJ(II) {
+       let JI, iI = II.scrollDOM.clientHeight < II.scrollDOM.scrollHeight - 2,
+         pI = 0,
+         rI = 0;
+       if (iI) {
+         for (let JI of II.state.facet(gI.k.scrollMargins)) {
+           let iI = JI(II);
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L41-L44` → after: `L15824-L15863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15824-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L15824-L15863) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L41-L44)

```diff
-         xD > UD && FD.push(DD.slice(UD, xD)), FD.push((0, eD.jsx)("mark", {
-           className: "DocsHighlight",
-           children: DD.slice(xD, xD + JD.length)
-         }, xD)), UD = xD + JD.length
+         JI = II.scrollDOM.clientHeight - pI - rI
+       } else JI = (II.dom.ownerDocument.defaultView || window).innerHeight;
+       return {
+         marginTop: pI,
+         marginBottom: rI,
+         selfScroll: iI,
+         height: Math.max(II.defaultLineHeight, JI - 5)
+       }
+     }
+ 
+     function pJ(II, JI) {
+       let iI, pI = iJ(II),
+         {
+           state: rI
+         } = II,
+         mI = TI(rI.selection, (iI => iI.empty ? II.moveVertically(iI, JI, pI.height) : OI(iI, JI)));
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L48-L77` → after: `L15867-L15912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15867-L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L15867-L15912) · [Before (L48-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L48-L77)

```diff
-     var GD = FD(1788),
-       BD = FD(1761),
-       LD = FD(38212),
-       SD = FD(38221);
-     const fD = {
-         clientOptions: {
-           tabStep: "docsClientOptionsTab",
-           tabText: "codeEditor:tutorialClientOptionsTab",
-           pageStep: "docsClientOptions",
-           pageText: "codeEditor:tutorialClientOptions"
-         },
-         apiReference: {
-           tabStep: "docsApiReferenceTab",
-           tabText: "codeEditor:tutorialApiReferenceTab",
-           pageStep: "docsApiReference",
-           pageText: "codeEditor:tutorialApiReference"
- ... (14 more removed lines; see GitHub link above)
+ 
+     function gJ(II, JI, iI) {
+       let pI = !1,
+         rI = TI(II.selection, (JI => {
+           let rI = (0, wI.eb)(II, JI.head, -1) || (0, wI.eb)(II, JI.head, 1) || JI.head > 0 && (0, wI.eb)(II, JI.head - 1, 1) || JI.head < II.doc.length && (0, wI.eb)(II, JI.head + 1, -1);
+           if (!rI || !rI.end) return JI;
+           pI = !0;
+           let mI = rI.start.from == JI.head ? rI.end.to : rI.end.from;
+           return iI ? EI.k.range(JI.anchor, mI) : EI.k.cursor(mI)
+         }));
+       return !!pI && (JI(dI(II, rI)), !0)
+     }
+ 
+     function wJ(II, JI) {
+       let iI = TI(II.state.selection, (II => {
+         let iI = JI(II);
+ ... (30 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L79-L103` → after: `L15914-L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15914-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L15914-L15959) · [Before (L79-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L79-L103)

```diff
-         const [ZD, VD] = (0, kD.useState)(sD.e[0].id), bD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), [iD, mD] = (0, kD.useState)(""), [KD, ED] = (0, kD.useState)(0), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(!1), [RD, HD] = (0, kD.useState)(160), oD = … [truncated]
-         (0, kD.useEffect)((() => {
-           OD && iD.length > 0 && (mD(""), lD((DD => DD + 1)))
-         }), [OD, iD]);
-         const QD = iD.length > 0,
-           XD = (0, kD.useMemo)((() => function(DD) {
-             if (!DD) return [];
-             const JD = DD.toLowerCase(),
-               FD = [];
-             for (const kD of sD.e) {
-               const DD = kD.content.toLowerCase();
-               let sD = 0,
-                 UD = -1,
-                 xD = 0,
-                 dD = DD.indexOf(JD, xD);
-               for (; - 1 !== dD;) - 1 === UD && (UD = dD), sD++, xD = dD + JD.length, dD = DD.indexOf(JD, xD);
- ... (9 more removed lines; see GitHub link above)
+         return iI(dI(JI, {
+           anchor: 0
+         })), !0
+       },
+       hJ = II => {
+         let {
+           state: JI,
+           dispatch: iI
+         } = II;
+         return iI(dI(JI, {
+           anchor: JI.doc.length
+         })), !0
+       },
+       ZJ = II => {
+         let {
+           state: JI,
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L105-L107` → after: `L15961-L16008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15961-L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L15961-L16008) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L105-L107)

```diff
-             return FD.sort(((DD, JD) => JD.matchCount - DD.matchCount)), FD
-           }(iD)), [iD]),
-           wD = QD ? null !== (JD = null !== (FD = null === (xD = XD.find((DD => DD.doc.id === ZD))) || void 0 === xD ? void 0 : xD.doc) && void 0 !== FD ? FD : null === (jD = XD[0]) || void 0 === jD ? void 0 : jD.doc) && void 0 !== JD ? JD : null : null !== (tD = sD.e.find((DD => … [truncated]
+             if (mI.head == iI.head) break;
+             iI = mI
+           }
+       }
+       return rI.length != pI.Lk.length && (II.dispatch(dI(iI, EI.k.create(rI, rI.length - 1))), !0)
+     }
+ 
+     function cJ(II, JI) {
+       if (II.state.readOnly) return !1;
+       let iI = "delete.selection",
+         {
+           state: pI
+         } = II,
+         rI = pI.changeByRange((pI => {
+           let {
+             from: rI,
+ ... (32 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L109-L172` → after: `L16010-L16207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R16010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L16010-L16207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L16010-L16207) · [Before (L109-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L109-L172)

```diff
-             t: WD
-           } = (0, pD.I)(),
-           AD = WD("codeEditor:copySnippet"),
-           DJ = (0, kD.useMemo)((() => wD ? function(DD, JD, FD, kD) {
-             let sD = JD;
-             sD = sD.replace(/\r\n/g, "\n");
-             const UD = [];
-             sD = sD.replace(/```(\w*)\n([\s\S]*?)```/g, ((DD, JD, kD) => {
-               const sD = UD.length;
-               let xD = yD(kD);
-               try {
-                 xD = zD.e.highlight(kD.trimEnd(), {
-                   language: JD
-                 }).value
-               } catch (dD) {
-                 console.warn("Could not highlight documentation code block", dD)
- ... (48 more removed lines; see GitHub link above)
+             state: MI
+           } = II,
+           uI = MI.doc.lineAt(gI);
+         if (iI && !JI && gI > uI.from && gI < uI.from + 200 && !/[^ \t]/.test(rI = uI.text.slice(0, gI - uI.from))) {
+           if ("\t" == rI[rI.length - 1]) return gI - 1;
+           let II = (0, EI.M)(rI, MI.tabSize) % (0, wI.O)(MI) || (0, wI.O)(MI);
+           for (let JI = 0; JI < II && " " == rI[rI.length - 1 - JI]; JI++) gI--;
+           mI = gI
+         } else mI = (0, EI.Q)(uI.text, gI - uI.from, JI, JI) + uI.from, mI == gI && uI.number != (JI ? MI.doc.lines : 1) ? mI += JI ? 1 : -1 : !JI && /[\ufe00-\ufe0f]/.test(uI.text.slice(mI - uI.from, gI - uI.from)) && (mI = (0, EI.Q)(uI.text, mI - uI.from, !1, !1) + uI.from);
+         return mI
+       })),
+       FJ = II => CJ(II, !1, !0),
+       NJ = II => CJ(II, !0, !1),
+       AJ = (II, JI) => cJ(II, (iI => {
+         let pI = iI.head,
+           {
+ ... (182 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L174-L207` → after: `L16209-L16216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R16209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L16209-L16216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/370.js#L16209-L16216) · [Before (L174-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/370.js#L174-L207)

```diff
-           const JD = DD => {
-             var JD, FD, kD, sD, UD;
-             const xD = null === (JD = (FD = DD.target).closest) || void 0 === JD ? void 0 : JD.call(FD, ".DocsCopyButton");
-             if (!xD) return;
-             DD.preventDefault(), DD.stopPropagation();
-             const dD = null !== (kD = null === (sD = xD.parentElement) || void 0 === sD || null === (UD = sD.querySelector("code")) || void 0 === UD ? void 0 : UD.textContent) && void 0 !== kD ? kD : "";
-             navigator.clipboard.writeText(dD.trimEnd()).then((() => {
-               xD.classList.add("Copied"), setTimeout((() => {
-                 xD.classList.remove("Copied")
-               }), 1500)
-             })).catch((DD => {
-               console.warn("Could not copy documentation code", DD)
-             }))
-           };
-           return DD.addEventListener("click", JD, !0), () => {
-             DD.removeEventListener("click", JD, !0)
- ... (18 more removed lines; see GitHub link above)
+           let rI = (0, EI.M)(pI, JI.tabSize),
+             mI = 0,
+             gI = (0, wI._)(JI, Math.max(0, rI - (0, wI.O)(JI)));
+           for (; mI < pI.length && mI < gI.length && pI.charCodeAt(mI) == gI.charCodeAt(mI);) mI++;
+           iI.push({
+             from: II.from + mI,
+             to: II.from + pI.length,
+             insert: gI.slice(mI)
```
