# Changed — Bundle Modifications Report (Part 011 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `11 / 73` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 30. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1156` → after: `L633-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L633-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L633-L640) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1156)

```diff
-             (pX.current[XX] = RX, null !== bX && void 0 !== bX && bX[XX]) || (null === (CX = JX.current) || void 0 === CX || CX.setCosmetic(XX, RX), qX())
+             return null === CC.chest ? CC : ((null === (lC = DC) || void 0 === lC ? void 0 : lC.from) === CC && DC.chestVersion === (0, QC.c)() || (DC = {
+               from: CC,
+               chestVersion: (0, QC.c)(),
+               view: {
+                 ...CC,
+                 chest: (0, QC.m)(CC.chest)
+               }
+             }), DC.view)
```

#### 31. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1159-L1224` → after: `L643-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L643-L645) · [Before (L1159-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1159-L1224)

```diff
-             updateCosmetic: XX,
-             setAllCosmetics(RX) {
-               for (const fX of nX.w) {
-                 var CX;
-                 XX(fX, null !== (CX = RX[fX]) && void 0 !== CX ? CX : (0, AX.d)(fX))
-               }
-             },
-             isReady() {
-               var XX, RX;
-               return null !== (XX = null === (RX = JX.current) || void 0 === RX ? void 0 : RX.isReady()) && void 0 !== XX && XX
-             },
-             resetCamera() {
-               var XX;
-               null === (XX = JX.current) || void 0 === XX || XX.resetCamera()
-             },
-             setOrbit(XX) {
- ... (50 more removed lines; see GitHub link above)
+             current: () => lC(CC.current()),
+             watch: DC => CC.watch((CC => {
+               DC(lC(CC))
```

#### 32. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1227-L1243` → after: `L675-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L675-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L675-L679) · [Before (L1227-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1227-L1243)

```diff
-           CX(!1);
-           const fX = {
-             reopen: () => {
-               CX(!0)
-             }
-           };
-           return dX.push(fX), () => {
-             RX = !1, XX();
-             const CX = JX.current;
-             cX === CX && (CX.resetCamera(), cX = null), CX.close(), JX.current = null;
-             const aX = dX.indexOf(fX);
-             if (dX.splice(aX, 1), aX === dX.length && aX > 0) {
-               const XX = dX[aX - 1];
-               queueMicrotask((() => {
-                 dX.at(-1) === XX && null === cX && oX.g.sharesCharacter() && XX.reopen()
-               }))
- ... (1 more removed lines; see GitHub link above)
+           return {
+             current: DC,
+             watch: lC => (0, AC.r)((oC => {
+               oC.some(EC) && (CC = null, lC(DC()))
+             }))
```

#### 33. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1245-L1253` → after: `L681-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L681-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L681-L689) · [Before (L1245-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1245-L1253)

```diff
-         }), []), (0, fX.useEffect)((() => {
-           zX <= 0 || WX <= 0 || JX.current.resize(zX, WX)
-         }), [zX, WX]), (0, fX.useEffect)((() => {
-           if (!VX) return;
-           const XX = BX.current;
-           for (const RX of nX.w) {
-             const CX = null === bX || void 0 === bX ? void 0 : bX[RX],
-               fX = XX[RX];
-             CX && CX !== fX ? JX.current.setCosmetic(RX, CX) : !CX && fX && pX.current[RX] && JX.current.setCosmetic(RX, pX.current[RX])
+         }(),
+         creativeVisibility: (0, AC.m)((function() {
+           const CC = {};
+           for (const aC of null !== (DC = null === (lC = yC) || void 0 === lC ? void 0 : lC.creativeItemIds()) && void 0 !== DC ? DC : []) {
+             var DC, lC, AC, LC;
+             const vC = (0, KC.g)(aC);
+             if (void 0 === vC) continue;
+             const bC = null !== (AC = PC.d.get((0, oC.d)(vC, "showInCreativeInven"))) && void 0 !== AC ? AC : null === (LC = yC) || void 0 === LC ? void 0 : LC.showInCreativeInvenOf(aC);
+             "boolean" === typeof bC && (CC[vC] = bC)
```

#### 34. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1255-L1286` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L691-L693) · [Before (L1255-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1255-L1286)

```diff
-           BX.current = {
-             ...bX
-           }, KX.current = !0, qX()
-         }), [bX, VX, qX]), (0, fX.useEffect)((() => {
-           VX && JX.current.playEmote(null !== QX && void 0 !== QX ? QX : null)
-         }), [QX, TX, VX]), (0, fX.useEffect)((() => {
-           VX && vX.current && JX.current.setNametag(null !== jX && void 0 !== jX ? jX : null)
-         }), [jX, VX]), (0, fX.useEffect)((() => {
-           if (!VX || null === uX) return;
-           const XX = JX.current,
-             {
-               pitch: RX,
-               radius: CX
-             } = oX.b[eX];
-           if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return XX.setOrbit({
-             yaw: uX + hX,
- ... (16 more removed lines; see GitHub link above)
+           return {
+             publicLobby: (0, aC.E)((0, vC.e)().lobbyName),
+             shownInGame: CC
```

#### 35. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1288-L1292` → after: `L695-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L695-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L695-L743) · [Before (L1288-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1288-L1292)

```diff
-         }), [VX, uX]), (0, LX.jsx)("div", {
-           className: "CharCustomisationPreview",
-           ref: SX
-         })
-       })))
+         }), ["connectedGameChanged"], (0, AC.h)("ShowInCreativeInven")),
+         fullInventory: (0, AC.m)(xC, [], (0, AC.i)("useInventory", "useFullInventory"))
+       },
+       uC = {
+         inventoryDropRequested: rC.b.events.inventoryDropRequested,
+         chestToggled: rC.b.events.chestToggled,
+         chestRefreshed: rC.b.events.chestRefreshed,
+         inventorySynced: rC.b.events.inventorySynced,
+         enchantingTableOpened: rC.b.events.enchantingTableOpened
+       },
+       jC = {
+         removeInventoryItem: rC.b.commands.removeInventoryItem,
+         swapInventorySlots: rC.b.commands.swapInventorySlots,
+         moveInventoryItem: rC.b.commands.moveInventoryItem,
+         quickMoveInventoryItem: rC.b.commands.quickMoveInventoryItem,
+         closeChest: rC.b.commands.closeChest,
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1294` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L745) · [Before (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1294)

```diff
-   37816: (XX, RX, CX) => {
+   38286: (CC, DC, lC) => {
```

#### 37. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1296` → after: `L747-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L747-L752) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1296)

```diff
-       b: () => AX
+       d: () => oC,
+       f: () => bC,
+       g: () => AC,
+       j: () => aC,
+       k: () => KC,
+       n: () => vC
```

#### 38. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1298-L1300` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L754) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1298-L1300)

```diff
-     var fX = CX(2140),
-       aX = CX(1649);
-     const nX = new class {
+     class oC extends Error {
```

#### 39. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1302` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L756) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1302)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         super(...arguments), this.name = "CoreCorruption"
```

#### 40. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1304-L1313` → after: `L758-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L758-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L758-L803) · [Before (L1304-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1304-L1313)

```diff
-       save(XX, RX) {
-         XX !== this.userContext && this.sendHeld(), this.userContext = XX;
-         for (const [fX, aX] of RX) this.pending.set(fX, aX);
-         if (null !== this.timer) return;
-         const CX = this.lastSentAt + 1100 - Date.now();
-         CX <= 0 ? this.send(XX) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), CX), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+     }
+ 
+     function aC(CC) {
+       return CC instanceof RangeError && /call stack/i.test(CC.message) || CC instanceof Error && "InternalError" === CC.name && /recursion/i.test(CC.message)
+     }
+     const PC = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function AC(CC) {
+       var DC;
+       return CC instanceof WebAssembly.RuntimeError || CC instanceof oC || aC(CC) && PC.test(null !== (DC = CC.stack) && void 0 !== DC ? DC : "")
+     }
+ 
+     function KC(CC, DC) {
+       if (AC(CC)) throw CC;
+       console.error(DC, CC)
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1315-L1316` → after: `L805-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L805-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L805-L816) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1315-L1316)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+     }
+     let aC = null,
+       PC = null,
+       AC = null;
+     const KC = [];
+     let LC = null;
+ 
+     function vC(CC, DC) {
+       try {
+         CC(DC)
+       } catch (lC) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", lC)
```

#### 42. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1318-L1328` → after: `L818-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L818-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L818-L842) · [Before (L1318-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1318-L1328)

```diff
-       send(XX) {
-         const RX = Array.from(this.pending, (XX => {
-           let [RX, CX] = XX;
-           return {
-             Aa: RX,
-             oa: CX
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), aX.b.updateCosmetics(XX, RX).catch((XX => {
-           console.error("Failed to update cosmetics", XX)
-         }))
+     }
+ 
+     function bC() {
+       return LC
+     }
+ 
+     function cC(CC) {
+       KC.push(CC), null !== LC && vC(CC, LC)
+     }
+ 
+     function hC(CC) {
+       return aC ??= Promise.all([lC.e(86), lC.e(114), lC.e(89), lC.e(173), lC.e(92), lC.e(227), lC.e(261), lC.e(113), lC.e(246), lC.e(137), lC.e(251), lC.e(313), lC.e(250), lC.e(226), lC.e(51), lC.e(184), lC.e(216), lC.e(217), lC.e(287), lC.e(138), lC.e(104), lC.e(70)]).then((()  … [truncated]
+         DC.loadAudio(CC), LC = DC;
+         for (const CC of KC) vC(CC, DC);
+         return DC
+       })).catch((CC => {
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1330` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L844) · [Before (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1330)

```diff
-     };
+     }
```

#### 44. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1333-L1339` → after: `L847-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L847-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/252.js#L847-L869) · [Before (L1333-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/252.js#L1333-L1339)

```diff
-       for (const [CX, fX] of RX) XX.setPlayerCosmetics(CX, fX);
-       if (null === fX.gameBridge.latest("connectedGame").websocketUrl) nX.save(XX, RX);
-       else
-         for (const [CX, aX] of RX) fX.gameBridge.send("updateMyCosmetic", {
-           Aa: CX,
-           oa: aX
-         })
+       PC = {
+         running: CC,
+         shell: DC
+       }
+     }
+ 
+     function rC() {
+       return AC
+     }
+     async function yC(CC) {
+       const DC = PC;
+       if ((null === DC || void 0 === DC ? void 0 : DC.running) !== CC) throw new Error("the core's session has ended");
+       const lC = await hC(DC.shell.audio).catch((CC => {
+         throw new oC(CC)
+       }));
+       if (null !== AC) return AC;
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L4)

```diff
-   37839: (XX, RX, CX) => {
+   54445: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L7-L14` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L7-L9) · [Before (L7-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L7-L14)

```diff
-       f: () => QR,
-       j: () => hR,
-       m: () => LR,
-       p: () => PR,
-       s: () => dR,
-       t: () => TR,
-       u: () => cR,
-       y: () => NR
+       d: () => KC,
+       h: () => AC,
+       k: () => vC
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L16-L137` → after: `L11-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L11-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L11-L108) · [Before (L16-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L16-L137)

```diff
-     const fX = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       aX = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       nX = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       AX = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       oX = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       iX = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       LX = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       cX = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       dX = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       hX = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       PX = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       GX = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       NX = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       eX = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       bX = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
-       QX = JSON.parse('{"sounds":{"catHiss1":{"src":["/sounds/generatedSounds/mobCat/catHiss1.33269da18a.ogg","/sounds/generatedSounds/mobCat/catHiss1.930fa86a61.m4a"],"ms":1252.0861678004535},"catHiss2":{"src":["/sounds/generatedSounds/mobCat/catHiss2.f2bda6f1b6.ogg","/sounds/ge … [truncated]
- ... (106 more removed lines; see GitHub link above)
+     var oC = lC(39266),
+       aC = lC(40844),
+       PC = lC(40840);
+ 
+     function AC(CC, DC, lC, oC) {
+       const aC = PC.v;
+       DC.fill(0), CC.gravity.toArray(DC, aC.gravity), CC.colorDead.toArray(DC, aC.colorDead), lC[aC.ramp] = CC.useRampGradients ? 1 : 0;
+       const AC = CC.getColorGradients(),
+         KC = hC(CC, AC, "colour", oC);
+       lC[aC.colorCount] = KC;
+       for (let PC = 0; PC < KC; PC++) {
+         var LC;
+         const CC = AC[kC(AC, PC)];
+         DC[aC.colorPositions + PC] = CC.gradient, CC.color1.toArray(DC, aC.color1 + 4 * PC), (null !== (LC = CC.color2) && void 0 !== LC ? LC : CC.color1).toArray(DC, aC.color2 + 4 * PC)
+       }
+       const vC = CC.getVelocityGradients(),
+ ... (82 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L140-L143` → after: `L111-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L111-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L111-L255) · [Before (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L140-L143)

```diff
-     const oR = new Map([...aR].map((XX => {
-       const RX = Object.keys(nR).filter((RX => RX.startsWith(XX) && /^[A-Z]/.test(RX.slice(XX.length))));
-       return [XX, RX]
-     })));
+       return LC
+     }
+     lC.d(DC, {
+       c: () => oC,
+       d: () => PC
+     });
+     const aC = new WeakMap;
+ 
+     function PC(CC, DC, lC) {
+       var oC, PC;
+       const AC = null !== (oC = aC.get(CC)) && void 0 !== oC ? oC : new Map;
+       aC.set(CC, AC);
+       const KC = null !== (PC = AC.get(DC[0])) && void 0 !== PC ? PC : [];
+       AC.set(DC[0], KC);
+       const LC = KC.find((CC => CC.urls.length === DC.length && CC.urls.every(((CC, lC) => CC === DC[lC]))));
+       if (LC) return LC.built;
+ ... (129 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L146-L147` → after: `L258-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L258-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L258-L488) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L146-L147)

```diff
-       const RX = AR.get(XX);
-       if (void 0 === RX) throw new Error(`Invalid sound name ${XX} (not in any sound group)`);
+       return UC.has(CC)
+     }
+ 
+     function dC(CC) {
+       UC.add(CC)
+     }
+     const MC = {
+       create: (CC, DC) => ((0, xC.n)(CC, new ZC(CC.name, DC)), SC.c.defines()),
+       write: () => {},
+       addFeature: (CC, DC) => {
+         const lC = CC.mirror;
+         DC.feature === uC.i && DC.state.dirLightCount > 0 && (CC.disableLighting = !0, (0, jC.X)(CC)), "BLOXD_LIGHTING" in DC.defines && (0, EC.l)(lC), DC.feature === wC.h && ((0, RC.k)(DC.state, sC), function(CC, DC) {
+           const lC = CC.YV().eQ();
+           setTimeout((() => {
+             lC.atlasArrays(DC.sources).then((lC => {
+               (0, RC.c)(CC, DC, lC.map((CC => ({
+ ... (215 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L152` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L592-L594) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L152)

```diff
-       return iR(XX).group
+       for (const DC of (0, mC.n)(CC))
+         if (!oD.has((0, mC.l)(DC))) return !1;
+       return !0
```

#### 7. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L156` → after: `L598-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L598-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L598-L610) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L156)

```diff
-       return iR(XX).file
+       const DC = oD.get(CC);
+       if (!DC) return null;
+       const [lC, oC, aC] = DC;
+       return {
+         srcFactor: lD.get(lC),
+         dstFactor: lD.get(oC),
+         operation: aC
+       }
+     }
+     let AD = null;
+ 
+     function KD(CC) {
+       AD = CC
```

#### 8. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L164` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L791) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L164)

```diff
-       return PR(XX).includes(RX)
+       CC._renderables.push(DC)
```

#### 9. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L168-L169` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L795) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L168-L169)

```diff
-       if (!(XX in nR)) throw new Error(`Invalid sound group ${XX}`);
-       return Object.keys(nR[XX].sounds)
+       return CC._device
```

#### 10. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L174-L175` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L799-L800) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L174-L175)

```diff
-       let RX = GR.get(XX);
-       return void 0 === RX && (RX = [...AR.keys()].filter((RX => RX.startsWith(XX))), GR.set(XX, RX)), RX
+       var DC, lC;
+       return null !== (DC = null === (lC = CC._frameGraph) || void 0 === lC ? void 0 : lC._tasks) && void 0 !== DC ? DC : []
```

#### 11. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L181-L189` → after: `L804-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L804-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L804-L873) · [Before (L181-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L181-L189)

```diff
-       const RX = NR(XX),
-         CX = RX[Math.floor(Math.random() * RX.length)];
-       if (RX.length > 1) {
-         const RX = function(XX, RX) {
-           const CX = `${RX}\n${XX}`;
-           let fX = bR.get(CX);
-           return void 0 === fX && (fX = NR(XX).filter((XX => AR.get(XX).group === RX)), bR.set(CX, fX)), fX
-         }(XX, AR.get(CX).group);
-         RX.length > 1 ? eR.set(CX, RX) : eR.delete(CX)
+       return CC._currentEncoder
+     }
+ 
+     function wD(CC) {
+       return CC.createBindGroupLayout({
+         label: "lite-scene-equivalent",
+         entries: [{
+           binding: 0,
+           visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
+           buffer: {
+             type: "uniform"
+           }
+         }, {
+           binding: 1,
+           visibility: GPUShaderStage.FRAGMENT,
+           buffer: {
+ ... (54 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L194-L195` → after: `L878-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L878-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L878-L881) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L194-L195)

```diff
-     function TR(XX) {
-       return eR.get(XX)
+     function ZD(CC, DC, lC) {
+       const oC = DC.eye,
+         aC = DC.viewMatrix;
+       CC[0] = oC[0] + aC[2] * lC, CC[1] = oC[1] + aC[6] * lC, CC[2] = oC[2] + aC[10] * lC
```

#### 13. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L197-L204` → after: `L883-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L883-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L883-L939) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L197-L204)

```diff
-   },
-   37846: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => fX,
-       i: () => nX
-     });
-     const fX = "__default",
-       aX = ["end", "stop", "playerror"];
+     var UD = lC(40052),
+       TD = lC(54436),
+       dD = lC(39297);
+     const MD = Math.PI,
+       ID = MD / 1.95,
+       eD = [5e-4 / 94, 125e-7, 5e-4 / 18],
+       qD = [
+         [68e-8, .686],
+         [55e-8, .678],
+         [45e-8, .666]
+       ].map((CC => {
+         let [DC, lC] = CC;
+         return .434 * MD * Math.pow(2 * MD / DC, 2) * lC
+       }));
+ 
+     function tD(CC, DC, lC) {
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L208-L213` → after: `L948-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L948-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L948-L956) · [Before (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L208-L213)

```diff
-         if (function(XX) {
-             return "loaded" === XX.state() && !XX.playing() && !XX._playLock
-           }(XX)) {
-           for (const RX of aX) XX.off(RX, CX);
-           XX.unload(), null === RX || void 0 === RX || RX()
-         }
+         const CC = [...lC].filter((CC => {
+             let [, DC] = CC;
+             return !0 !== DC
+           })),
+           DC = CC.map((CC => {
+             let [DC] = CC;
+             return DC
+           })).join("|");
+         AC = CC.length ? new RegExp(`\\b(${DC})\\b`, "g") : null
```

#### 15. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L215-L216` → after: `L958-L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L958-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/253.js#L958-L8699) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/253.js#L215-L216)

```diff
-       for (const fX of aX) XX.on(fX, CX);
-       CX()
+       KC();
+       for (const LC of CC.split("\n")) {
+         const CC = VD.exec(LC);
+         if (!CC) {
+           PC() && oC.push(AC ? WD(LC, AC, lC) : LC);
+           continue
+         }
+         const DC = CC[1],
+           vC = CC[2].trim();
+         if ("ifdef" === DC || "ifndef" === DC || "if" === DC) {
+           const CC = PC(),
+             oC = "if" === DC ? mD(vC, lC) : lC.has(vC) === ("ifdef" === DC);
+           aC.push({
+             active: CC && oC,
+             parentActive: CC,
+             taken: oC
+ ... (7726 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L1493` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L4) · [Before (L4-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L4-L1493)

```diff
-   43085: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       LobbyManageView: () => TR
-     });
-     var fX = CX(58),
-       aX = CX(1619),
-       nX = CX(38477),
-       AX = CX(3472),
-       oX = CX(3477),
-       iX = CX(3460),
-       LX = CX(38091);
- 
-     function cX() {
-       const [XX, RX] = (0, fX.useState)(new Map);
-       return {
-         get: RX => XX.get(RX),
- ... (1474 more removed lines; see GitHub link above)
+   38369: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1495-L1498` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L6) · [Before (L1495-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L1495-L1498)

```diff
-       return void 0 === (null === XX || void 0 === XX ? void 0 : XX.page) ? null : {
-         page: XX.page,
-         seq: XX.seq
-       }
+       return "fetch" === CC || "timeout" === CC || "integrity" === CC ? "download" : "browser"
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1561-L1653` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L11-L12) · [Before (L1561-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L1561-L1653)

```diff
-       g: () => iX
-     });
-     var fX = CX(1619),
-       aX = CX(2165),
-       nX = CX(2140);
-     const AX = 1e4;
-     let oX = 0;
- 
-     function iX(XX) {
-       const RX = ++oX;
-       return new Promise((CX => {
-         const oX = RX => {
-             iX(), clearTimeout(LX), !1 === (null === RX || void 0 === RX ? void 0 : RX.ok) && (0, fX.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: XX.type
-             }), CX(RX)
- ... (77 more removed lines; see GitHub link above)
+       e: () => bC,
+       f: () => KC,
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1655-L1658` → after: `L14-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L14-L16) · [Before (L1655-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L1655-L1658)

```diff
-       n: () => LX,
-       p: () => AX,
-       q: () => fX,
-       s: () => nX
+       l: () => vC,
+       o: () => oC,
+       r: () => PC
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1660-L1667` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L18) · [Before (L1660-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L1660-L1667)

```diff
-     const fX = 2;
- 
-     function aX(XX, RX, CX) {
-       const fX = XX.filter((XX => XX.name !== RX)),
-         aX = fX.filter((XX => "none" === XX.role)).sort(((XX, RX) => RX.at - XX.at)),
-         nX = fX.filter((XX => "none" !== XX.role)).sort(((XX, RX) => CX.indexOf(XX.role) - CX.indexOf(RX.role) || RX.at - XX.at));
-       return [...XX.some((XX => XX.name === RX)) && null !== RX ? [RX] : [], ...[...aX, ...nX].map((XX => XX.name))]
-     }
+     const aC = "https://discord.gg/playbloxd";
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1670-L1708` → after: `L21-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L21-L36) · [Before (L1670-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L1670-L1708)

```diff
-       const CX = XX.banned.map((XX => XX.name)),
-         fX = new Set(CX);
-       return {
-         here: aX(XX.here, RX, XX.roles.map((XX => XX.role))),
-         away: XX.away.filter((XX => !fX.has(XX.name))).map((XX => XX.name)),
-         banned: CX
-       }
-     }
- 
-     function AX(XX, RX, CX) {
-       const fX = new Set([...XX.here, ...XX.away, ...XX.banned]),
-         aX = nX(RX, CX),
-         AX = RX => {
-           const CX = aX[RX].filter((XX => !fX.has(XX)));
-           for (const XX of CX) fX.add(XX);
-           return [...XX[RX], ...CX]
- ... (23 more removed lines; see GitHub link above)
+       return "download" === CC ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === CC || "noContext" === CC || "graphicsLost" === CC ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${CC}Title`,
+         help: `wasmUnsupported:${CC}Help${DC?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1710` → after: `L38-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L38-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L38-L44) · [Before (L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L1710)

```diff
-         section: "gone"
+         icon: "face-dizzy",
+         title: DC ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
+         help: DC ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === CC ? "noWebAssemblyHelp" : "help"),
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 8. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1737-L1742` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L50-L51) · [Before (L1737-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L1737-L1742)

```diff
-         gamemode: nX,
-         roles: aX,
-         fixedRole: 0 !== aX.length || "none" === CX.role && !nX ? null : CX.role,
-         kick: fX && CX.can.kick,
-         ban: CX.can.ban,
-         unban: !1
+         ...PC(CC, DC),
+         help: DC ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${CC}StillHelp`
```

#### 9. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1843-L2019` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L56-L64) · [Before (L1843-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L1843-L2019)

```diff
-       let {
-         visibility: RX,
-         onPick: CX
-       } = XX;
-       const {
-         t: aX
-       } = (0, AX.E)(), dX = (0, fX.useRef)([]);
-       return (0, iX.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": aX("worldSocial:whoCanJoin"),
-         children: cX.map(((XX, fX) => {
-           const AX = XX === RX;
-           return (0, iX.jsxs)("button", {
-             ref: XX => {
-               dX.current[fX] = XX
- ... (161 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${CC}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2040-L2047` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L69-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L69-L77) · [Before (L2040-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L2040-L2047)

```diff
-         isError: !1,
-         name: XX,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== RX && void 0 !== RX ? RX : {},
-         nameColour: null !== (CX = null === RX || void 0 === RX ? void 0 : RX.nameColour) && void 0 !== CX ? CX : fX.b,
-         location: {
-           status: "offline"
-         }
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: DC ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: CC.code
+         },
+         discordLink: DC,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 11. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2051-L2179` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L81) · [Before (L2051-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L2051-L2179)

```diff
-     function hX(XX) {
-       let {
-         player: RX,
-         isFriend: CX = !1,
-         status: fX,
-         showLocation: iX = void 0 === fX,
-         Id: dX,
-         onSendFriendRequest: hX,
-         actions: PX,
-         zIndex: GX
-       } = XX;
-       const {
-         t: NX
-       } = (0, aX.E)();
-       let eX = fX;
-       null !== dX && void 0 !== dX && dX.on && (eX = (0, cX.jsxs)(cX.Fragment, {
- ... (113 more removed lines; see GitHub link above)
+     function vC() {
```

#### 12. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2181-L2212` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L83-L89) · [Before (L2181-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L2181-L2212)

```diff
-         settings: CX,
-         loading: iX,
-         answered: cX,
-         retry: QX,
-         refresh: TX,
-         change: async function(RX, CX) {
-           let {
-             quiet: fX = !1,
-             onAnswer: AX
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const oX = hX.current;
-           if (null === oX) return !1;
-           uX(CX(oX)), GX.current > 0 && (NX.current = !0), GX.current++;
-           const iX = await aX.d.setSocialSettings(XX, RX);
-           GX.current--;
-           const LX = !("error" in iX);
- ... (16 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 13. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2291-L2292` → after: `L95-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L95-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/254.js#L95-L103) · [Before (L2291-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/254.js#L2291-L2292)

```diff
-         ...XX,
-         whitelist: XX.whitelist.filter((XX => !fX(RX, XX)))
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: lC ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: CC.reason
+         },
+         discordLink: null === CC.name,
+         confirm: DC ? "general:reconnect" : CC.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L4-L7)

```diff
-   41400: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX,
-       f: () => aX
+   38388: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       CreateCustomLobby: () => ZC
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L9-L12` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L8-L35) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L9-L12)

```diff
-     const fX = "The world isn't loaded, so no blocks can be seen.",
-       aX = "The world isn't loaded, so nothing in it can be seen."
-   },
-   40719: (XX, RX, CX) => {
+     lC(38397);
+     var oC = lC(5671),
+       aC = lC(81),
+       PC = lC(1929),
+       AC = lC(1214),
+       KC = lC.n(AC),
+       LC = lC(4563),
+       vC = lC(1237),
+       bC = lC(1321),
+       cC = lC(5641),
+       hC = lC(1700),
+       kC = lC(38404),
+       QC = lC(1312),
+       rC = lC(1557),
+       yC = lC(1763),
+       iC = lC(22),
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L14-L30` → after: `L37-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L37-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L37-L90) · [Before (L14-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L14-L30)

```diff
-       return !(!XX.lobbyLeaderboardInfo && !XX.lobbyManage)
-     }
-     CX.d(RX, {
-       b: () => fX
-     })
-   },
-   38262: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => aX,
-       e: () => fX
-     });
-     const fX = 3,
-       aX = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
- ... (1 more removed lines; see GitHub link above)
+       var DC, lC, AC, ZC;
+       let {
+         gameNameWithVariation: UC,
+         close: TC,
+         initialDefaultGamemode: dC
+       } = CC;
+       const {
+         t: MC
+       } = (0, QC.E)(), IC = (0, yC.useNavigatePreserveSearch)(), [eC, qC] = (0, aC.useState)("Enter"), [tC, FC] = (0, aC.useState)(""), JC = aC.useRef(null), OC = null === (DC = xC.d[UC]) || void 0 === DC ? void 0 : DC.showWorldsInsteadOfCustomLobbies, VC = OC ? 1 : null === (lC  … [truncated]
+       dC || (dC = "classic_creative" === UC || "classic_creativeFlat" === UC ? "creative" : "classic" === UC ? "peaceful" : "survival");
+       const mC = {
+         baseOptions: {
+           gameNameWithVariation: OC ? "classic" : UC,
+           name: "",
+           visibility: "unlisted"
+         },
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L32-L45` → after: `L92-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L92-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L92-L475) · [Before (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L32-L45)

```diff
-   },
-   38264: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => nX,
-       f: () => aX
-     });
-     let fX = () => null;
- 
-     function aX(XX) {
-       fX = XX
-     }
- 
-     function nX(XX, RX) {
-       return fX(XX, RX)
+ 
+       function NC(CC, DC) {
+         GC({
+           ...fC,
+           listedOptions: {
+             ...fC.listedOptions,
+             [CC]: DC
+           }
+         })
+       }
+ 
+       function pC(CC, DC) {
+         GC({
+           ...fC,
+           worldOptions: {
+             ...fC.worldOptions,
+ ... (368 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L48-L316` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L478) · [Before (L48-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L48-L316)

```diff
-   42581: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => NX,
-       h: () => TX,
-       k: () => QX,
-       l: () => eX
-     });
-     var fX = CX(27),
-       aX = CX(42590),
-       nX = CX(42566),
-       AX = CX(42596),
-       oX = CX(42575),
-       iX = CX(42601),
-       LX = CX(42611);
- 
-     function cX(XX) {
- ... (253 more removed lines; see GitHub link above)
+   38420: (CC, DC, lC) => {
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L320-L321` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L482-L486) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L320-L321)

```diff
-     var fX = CX(41400),
-       aX = CX(38262);
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(81),
+       AC = lC(5633),
+       KC = lC(1431);
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L324-L327` → after: `L489-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L489-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L489-L503) · [Before (L324-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L324-L327)

```diff
-       return {
-         current: () => XX,
-         watch: () => () => {}
-       }
+       let {
+         locked: DC,
+         children: lC
+       } = CC;
+       const oC = (0, PC.useRef)(null),
+         LC = (0, AC.e)(oC, "y");
+       return (0, KC.jsx)("div", {
+         ref: oC,
+         className: aC()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: LC.before,
+           CreateCustomLobbyBodyMoreBelow: LC.after
+         }),
+         "data-pad-ignore": DC || void 0,
+         children: lC
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L562` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L506) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L562)

```diff
-   42561: (XX, RX, CX) => {
+   38404: (CC, DC, lC) => {
```

#### 9. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L565-L568` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L509) · [Before (L565-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L565-L568)

```diff
-       g: () => WX,
-       k: () => JX,
-       l: () => zX,
-       m: () => jX
+       g: () => hC
```

#### 10. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L570-L583` → after: `L511-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L511-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L511-L517) · [Before (L570-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L570-L583)

```diff
-     var fX = CX(40894),
-       aX = CX(1314),
-       nX = CX(2165),
-       AX = CX(2183),
-       oX = CX(4511),
-       iX = CX(38264),
-       LX = CX(1459),
-       cX = CX(42566),
-       dX = CX(5555),
-       hX = CX(3440),
-       PX = CX(42575),
-       GX = CX(42581),
-       NX = CX(42624);
-     let eX = null;
+     var oC = lC(81),
+       aC = lC(1607),
+       PC = lC(1312),
+       AC = lC(1572),
+       KC = lC(5018),
+       LC = lC(6075),
+       vC = lC(1431);
```

#### 11. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L586-L594` → after: `L520-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L520-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L520-L552) · [Before (L586-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L586-L594)

```diff
-       const RX = new Map,
-         CX = CX => {
-           if ("string" !== typeof CX) return;
-           let fX = RX.get(CX);
-           return void 0 === fX && (fX = XX(CX), void 0 !== fX && RX.set(CX, fX)), fX
-         };
-       return new Proxy({}, {
-         get: (XX, RX) => CX(RX),
-         has: (XX, RX) => void 0 !== CX(RX)
+       let {
+         loading: DC,
+         schematics: lC,
+         onSchematicPicked: oC,
+         selectedSchematicIdList: aC = [],
+         disableAutoExport: LC
+       } = CC;
+       const {
+         t: bC
+       } = (0, PC.E)();
+       return (0, vC.jsxs)("div", {
+         className: "SchematicList",
+         children: [DC && (0, vC.jsx)(AC.e, {}), !DC && 0 === lC.length && (0, vC.jsx)("div", {
+           className: "NoSchematicsText",
+           children: bC("worldBuilder:noSavedSchematic")
+         }), !DC && lC.map((CC => (0, vC.jsx)(KC.i, {
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L599-L600` → after: `L557-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L557-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L557-L595) · [Before (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L599-L600)

```diff
-       const RX = (0, oX.e)(XX);
-       return void 0 !== RX && (0, oX.h)(RX) === XX
+       let {
+         ownedSchematics: DC,
+         currentWorldSchematicId: lC,
+         onClose: aC
+       } = CC;
+       const {
+         t: AC
+       } = (0, PC.E)(), [KC, cC] = (0, oC.useState)(null);
+       return (0, vC.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === KC && (0, vC.jsxs)(vC.Fragment, {
+           children: [(0, vC.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: AC("worldBuilder:schematicList")
+           }), (0, vC.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+ ... (23 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L604-L784` → after: `L599-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L599-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L599-L613) · [Before (L604-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L604-L784)

```diff
-       var RX;
-       const CX = null === (RX = (0, cX.h)()) || void 0 === RX ? void 0 : RX.tables;
-       if (void 0 === CX || !QX(XX)) return;
-       const fX = {
-           displayName: CX.getDisplayName(XX)
-         },
-         aX = CX.getItemStat(XX, "description");
-       void 0 !== aX && null !== aX && (fX.description = aX);
-       const {
-         rootName: nX
-       } = CX.getMetaInfo(XX);
-       nX !== XX && (fX.rootName = nX);
-       const AX = CX.getItemStat(XX, "armourReduction");
-       return void 0 !== AX && null !== AX && (fX.armourReduction = AX), fX
-     }(0, cX.u)((XX => {
-       eX = XX
- ... (165 more removed lines; see GitHub link above)
+       let {
+         ownedSchematics: DC,
+         currentWorldSchematicId: lC,
+         onClose: oC
+       } = CC;
+       aC.NotificationProvider.showCustomPopup({
+         body: CC => (0, vC.jsx)(cC, {
+           ownedSchematics: DC,
+           currentWorldSchematicId: lC,
+           onClose: CC
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: oC,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L787` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L616) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L787)

```diff
-   42566: (XX, RX, CX) => {
+   38412: (CC, DC, lC) => {
```

#### 15. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L789-L797` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L618-L619) · [Before (L789-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L789-L797)

```diff
-       c: () => fX,
-       g: () => bX,
-       h: () => NX,
-       l: () => eX,
-       p: () => hX,
-       s: () => PX,
-       t: () => cX,
-       u: () => dX,
-       y: () => GX
+       e: () => vC,
+       g: () => bC
```

#### 16. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L799-L804` → after: `L621-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L621-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L621-L663) · [Before (L799-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L799-L804)

```diff
-     class fX extends Error {
-       constructor(XX) {
-         super(`the join's code did not load: ${XX instanceof Error?XX.message:String(XX)}`, {
-           cause: XX
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === XX || void 0 === XX ? void 0 : XX.request
-       }
+     lC(81);
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(5671),
+       AC = lC(368),
+       KC = lC(1312),
+       LC = lC(1431);
+ 
+     function vC(CC) {
+       let {
+         value: DC,
+         onChange: lC,
+         showAll: oC,
+         disabled: vC = !1
+       } = CC;
+       const {
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L806-L817` → after: `L665-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L665-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L665-L702) · [Before (L806-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L806-L817)

```diff
-     let aX = null,
-       nX = null,
-       AX = null;
-     const oX = [];
-     let iX = null;
- 
-     function LX(XX, RX) {
-       try {
-         XX(RX)
-       } catch (CX) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", CX)
-       }
+ 
+     function bC(CC) {
+       let {
+         mapTypes: DC,
+         value: lC,
+         onChange: oC,
+         showAll: vC,
+         disabled: bC = !1,
+         children: cC
+       } = CC;
+       const {
+         t: hC
+       } = (0, KC.E)();
+       return (0, LC.jsxs)("div", {
+         className: aC()("BloxdForm MapTypeForm", {
+           BasicOptions: !vC
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L819-L871` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/255.js#L704-L705) · [Before (L819-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/255.js#L819-L871)

```diff
- 
-     function cX() {
-       return iX
-     }
- 
-     function dX(XX) {
-       oX.push(XX), null !== iX && LX(XX, iX)
-     }
- 
-     function hX(XX) {
-       return aX ??= Promise.all([CX.e(85), CX.e(113), CX.e(88), CX.e(177), CX.e(91), CX.e(225), CX.e(253), CX.e(112), CX.e(142), CX.e(246), CX.e(245), CX.e(307), CX.e(244), CX.e(223), CX.e(50), CX.e(224), CX.e(127), CX.e(214), CX.e(281), CX.e(143), CX.e(103), CX.e(69)]).then((()  … [truncated]
-         RX.loadAudio(XX), iX = RX;
-         for (const XX of oX) LX(XX, RX);
-         return RX
-       })).catch((XX => {
-         throw aX = null, XX
- ... (37 more removed lines; see GitHub link above)
+   },
+   38397: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/256.js#L4) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/256.js#L4-L7)

```diff
-   38303: (XX, RX, CX) => {
-     function fX(XX) {
-       return "fetch" === XX || "timeout" === XX || "integrity" === XX ? "download" : "browser"
-     }
+   38404: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L16` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/256.js#L6-L7) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/256.js#L9-L16)

```diff
-       e: () => aX,
-       g: () => iX,
-       i: () => cX,
-       m: () => oX,
-       q: () => AX,
-       r: () => LX,
-       u: () => fX,
-       w: () => nX
+       d: () => bC,
+       g: () => hC
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L18` → after: `L9-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L9-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/256.js#L9-L393) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/256.js#L18)

```diff
-     const aX = "https://discord.gg/playbloxd";
+     var oC = lC(81),
+       aC = lC(1607),
+       PC = lC(1312),
+       AC = lC(1572),
+       KC = lC(5018),
+       LC = lC(6075),
+       vC = lC(1431);
+ 
+     function bC(CC) {
+       let {
+         loading: DC,
+         schematics: lC,
+         onSchematicPicked: oC,
+         selectedSchematicIdList: aC = [],
+         disableAutoExport: LC
+       } = CC;
+ ... (369 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L21-L103` → after: `L396-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L396-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/256.js#L396-L540) · [Before (L21-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/256.js#L21-L103)

```diff
-       return "download" === XX ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === XX || "noContext" === XX || "graphicsLost" === XX ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${XX}Title`,
-         help: `wasmUnsupported:${XX}Help${RX?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (67 more removed lines; see GitHub link above)
+       if ("devDownloadJson" !== CC) ! function(CC, DC) {
+         const lC = jC.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, PC.e)().websocketUrl);
+         let KC = !1;
+         const LC = async (CC, DC) => {
+           if (KC) return;
+           KC = !0;
+           const {
+             gameNameWithVariation: oC,
+             lobbyName: AC
+           } = (0, PC.e)(), LC = {
+             gameNameWithVariation: oC,
+             lobbyName: AC
+           };
+           return await (0, BC.postJsonWithMetricsCookiesAndJsonResponse)(`${lC}/schematic/${CC}`, aC.E[CC].toBuffer({
+             ...LC,
+             ...DC
+ ... (129 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [257];
+ export const ids = [61, 257];
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   38386: (XX, RX, CX) => {
+   40668: (CC, DC, lC) => {
+     var oC = {
+       "./combat_1.png": 40672,
+       "./dungeon_crumbling_crypt.png": 40674,
+       "./dungeon_frozen_hollow.png": 40679,
+       "./dungeon_wildwood_grove.png": 40683,
+       "./dungeons.png": 40689,
+       "./farming_1.png": 40693,
+       "./fishing_1.png": 40698,
+       "./hub.png": 40706,
+       "./island.png": 40712,
+       "./mining_1.png": 40714,
+       "./mining_1_bridge.png": 40718,
+       "./mining_1_gallery.png": 40723,
+       "./mining_1_hollow.png": 40730,
+       "./mining_1_village.png": 40735
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L7` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L40-L41) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L6-L7)

```diff
-       c: () => jX,
-       d: () => uX
+       b: () => aC,
+       e: () => PC
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L9-L26` → after: `L43-L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L43-L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L43-L8300) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L9-L26)

```diff
-     var fX = CX(3068),
-       aX = CX(1585),
-       nX = CX(58),
-       AX = CX(7402),
-       oX = CX(3049),
-       iX = CX(1385),
-       LX = CX(2140),
-       cX = CX(2113),
-       dX = CX(1590),
-       hX = CX(1275),
-       PX = CX(38391),
-       GX = CX(1189),
-       NX = CX.n(GX),
-       eX = CX(1445),
-       bX = CX(1482),
-       QX = CX(1356),
- ... (2 more removed lines; see GitHub link above)
+     const oC = new WeakMap;
+ 
+     function aC(CC, DC) {
+       return oC.set(CC, DC), CC
+     }
+ 
+     function PC(CC) {
+       var DC;
+       return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
+     }
+   },
+   40617: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC
+     });
+     class oC {
+ ... (8242 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L28` → after: `L8302-L8505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R8302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L8302-L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L8302-L8505) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L28)

```diff
-     function jX() {
+     function wA(CC) {
+       let {
+         controller: DC
+       } = CC;
+       const lC = (0, ca.k)(go, DC.getSnapshot()),
+         {
+           t: oC
+         } = (0, ba.E)(),
+         aC = wa();
+       return lC.enabled ? (0, ha.jsx)(Ea.e, {
+         show: lC.open,
+         close: DC.dismiss,
+         togglePointerLock: !1,
+         className: "SkyblockSkillsOverlay",
+         children: (0, ha.jsxs)("section", {
+           className: "SkyblockSkillsPanel SkyblockAutographsPanel",
+ ... (188 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L31-L64` → after: `L8508-L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R8508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L8508-L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L8508-L8636) · [Before (L31-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L31-L64)

```diff
-       } = (0, hX.E)(), [RX, CX] = (0, nX.useState)(!1), [GX, jX] = (0, nX.useState)(null), [zX, WX] = (0, nX.useState)(1), [ZX, JX] = (0, nX.useState)(!1), [pX, BX] = (0, nX.useState)(!1), VX = (0, nX.useRef)(0), MX = (0, nX.useRef)(!1), UX = (0, nX.useRef)(!1), FX = (0, nX.useRe … [truncated]
- 
-       function yX() {
-         const XX = null !== GX && void 0 !== GX ? GX : "Rested Speed";
-         LX.gameBridge.send("wakeUp", pX ? XX : null), xX.current = null, CX(!1), jX(null), WX(1), JX(!1), BX(!1)
-       }
- 
-       function kX() {
-         return !ZX && (yX(), !0)
-       }
-       return (0, aX.c)("PlayerPhysicsTypeUpdate", (XX => {
-         XX !== xX.current && (xX.current = XX, XX === AX.p.SLEEPING ? (UX.current || (VX.current = LX.gameBridge.lookup("cameraZoom", null), UX.current = !0), MX.current = !0, LX.gameBridge.send("setCameraZoom", 3), CX(!0), WX(function() {
-           for (const XX of LX.gameBridge.lookup("blocksStandingOn", null)) {
-             if (PX.b.leafBeds.includes(XX)) return console.log(`Found leaf bed: ${XX}`), 1;
-             if (PX.b.woolBeds.includes(XX)) return console.log(`Found woold bed: ${XX}`), 2;
-             if (PX.b.strongBeds.includes(XX)) return console.log(`Found strong bed ${XX}`), 3
- ... (18 more removed lines; see GitHub link above)
+       } = (0, ba.E)(), oC = (0, ca.k)(il, DC.getSnapshot());
+       if (!oC) return null;
+       const aC = "arrival" === oC.phase;
+       return (0, ha.jsxs)("div", {
+         className: oa()("SkyblockPortalTransit", {
+           Departure: !aC,
+           Arrival: aC
+         }),
+         style: {
+           "--portal-rgb": sA(oC.colour),
+           "--portal-duration": `${oC.durationMs}ms`
+         },
+         role: "status",
+         "aria-live": "polite",
+         children: [(0, ha.jsx)("div", {
+           className: "SkyblockPortalTransitVeil",
+ ... (113 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L66-L67` → after: `L8638-L8995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R8638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L8638-L8995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L8638-L8995) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L66-L67)

```diff
-           children: (0, TX.jsxs)("div", {
-             className: "SleepingOverlayBody",
+           children: (0, ha.jsx)(Ka.c, {
+             itemName: "Gold Coin",
+             amount: 0
+           })
+         }, PC))
+       }
+       return (0, ha.jsx)("div", {
+         className: "SkyblockDailyRewardCoins",
+         children: aC
+       })
+     }
+ 
+     function tA(CC) {
+       let {
+         day: DC
+       } = CC;
+ ... (342 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L69-L87` → after: `L8997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R8997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L8997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L8997) · [Before (L69-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L69-L87)

```diff
-               className: "SleepingOverlayPerkList",
-               children: oX.h.map((RX => (0, TX.jsxs)(SX, {
-                 restedEffect: RX,
-                 Pc: GX,
-                 setChosenRestedEffect: jX,
-                 children: [(0, TX.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, TX.jsx)(cX.e, {
-                     text: [{
-                       icon: RX
-                     }]
-                   }), oX.g[RX].shortName]
-                 }), (0, TX.jsx)("div", {
-                   className: "SleepingOverlayPerkDescription",
-                   children: XX(oX.g[RX].description, {
-                     time: oX.g[RX].effectLevelDurations[zX] / 6e4
- ... (3 more removed lines; see GitHub link above)
+               className: "SkyblockMagmawardLowGlow"
```

#### 9. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L89` → after: `L8999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R8999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L8999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L8999) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L89)

```diff
-               className: "SleepingOverlayPerkBottom",
+               className: oa()("SkyblockMagmawardFuelCounter", oC.pulse && `SkyblockMagmawardFuelCounter-${oC.pulse}`),
```

#### 10. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L91-L133` → after: `L9001-L9319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9001-L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9001-L9319) · [Before (L91-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L91-L133)

```diff
-                 className: "SleepingOverlayPerkBottomSide"
-               }), (0, TX.jsxs)(dX.d, {
-                 className: "SleepingOverlayWakeUpButton",
-                 onClick: XX => {
-                   pX ? yX() : (JX(!0), (0, eX.ab)((() => {
-                     JX(!1), BX(!0)
-                   }), !0)), XX.stopPropagation()
-                 },
-                 loading: ZX,
-                 children: [!pX && (0, TX.jsxs)(TX.Fragment, {
-                   children: [(0, TX.jsx)(bX.c, {
-                     name: "film"
-                   }), " ", XX("classicGame:watchAdToGetRestedPerk")]
-                 }), pX && XX("classicGame:wakeUp")]
-               }), (0, TX.jsxs)("div", {
-                 className: "SleepingOverlayPerkBottomSide",
- ... (27 more removed lines; see GitHub link above)
+                 className: "SkyblockMagmawardFuelIcon",
+                 children: (0, ha.jsx)(Ka.c, {
+                   itemName: "Magmaward Fuel",
+                   amount: 0
+                 })
+               }), (0, ha.jsx)("span", {
+                 className: "SkyblockMagmawardFuelCount SmallTextBold",
+                 children: oC.fuel
+               })]
+             }, `counter:${oC.pulseToken}`), "burn" === oC.pulse && (0, ha.jsx)("span", {
+               className: "SkyblockMagmawardEmber SmallTextBold",
+               children: "-1"
+             }, `ember:${oC.pulseToken}`)]
+           }), aC && (0, ha.jsx)("div", {
+             className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${aC.tone} SmallTextBold`,
+             children: aC.text
+ ... (303 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L137` → after: `L9323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9323) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L137)

```diff
-           })
+           })]
```

#### 12. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L141-L150` → after: `L9435-L9585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9435-L9585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9435-L9585) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L141-L150)

```diff
-     const SX = (0, nX.memo)((function(XX) {
-       let {
-         children: RX,
-         restedEffect: CX,
-         Pc: fX,
-         setChosenRestedEffect: aX
-       } = XX;
-       return CX === fX ? (0, TX.jsx)(dX.n, {
-         onClick: XX => {
-           XX.stopPropagation()
+     var PK = lC(38480);
+     const AK = Ml + Ol;
+ 
+     function KK(CC, DC) {
+       const lC = [{
+         sound: "rpgKnifeSlice1",
+         beat: Ml,
+         lead: 260,
+         volume: .5,
+         rate: 1
+       }, {
+         sound: "sweep6",
+         beat: Ml,
+         lead: 140,
+         volume: .35,
+         rate: .85
+ ... (135 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L152-L155` → after: `L9587-L9590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9587-L9590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9587-L9590) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L152-L155)

```diff
-         children: RX
-       }) : (0, TX.jsx)(dX.h, {
-         onClick: XX => {
-           aX(CX), XX.stopPropagation()
+         2: {
+           count: 40,
+           rise: 3.5,
+           colour: [245, 209, 66]
```

#### 14. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L157-L187` → after: `L9592-L9597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9592-L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9592-L9597) · [Before (L157-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L157-L187)

```diff
-         children: RX
-       })
-     }))
-   },
-   42549: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => tX
-     });
-     var fX = CX(23),
-       aX = CX(27),
-       nX = CX(4904),
-       AX = CX(381),
-       oX = CX(1803),
-       iX = CX(9368),
-       LX = CX(4929),
-       cX = CX(9874),
- ... (15 more removed lines; see GitHub link above)
+         3: {
+           count: 64,
+           rise: 5,
+           colour: [206, 145, 206]
+         }
+       };
```

#### 15. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L189-L190` → after: `L9599-L9610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9599-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9599-L9610) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L189-L190)

```diff
-       constructor() {
-         this.lostAtMs = null
+       constructor(CC) {
+         this.deps = CC, this.tell = null
+       }
+       receiveTell(CC) {
+         let {
+           biteTellTier: DC
+         } = CC;
+         this.tell = {
+           tier: DC,
+           atMs: this.deps.now(),
+           burst: !1
+         }, this.burstAtHook()
```

#### 16. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L192-L193` → after: `L9612-L9613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9612-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9612-L9613) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L192-L193)

```diff
-       update(XX, RX) {
-         return XX ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= RX, RX - this.lostAtMs >= 250)
+       onLocalHookSettled() {
+         null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
```

#### 17. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L195-L196` → after: `L9615-L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9615-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9615-L9666) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L195-L196)

```diff
-       reset() {
-         this.lostAtMs = null
+       onLocalWaitEnded(CC) {
+         const DC = this.tell;
+         if (this.tell = null, !CC) return;
+         const lC = null !== DC && this.deps.now() - DC.atMs <= 3e3 ? DC.tier : 0;
+         this.deps.vibrate(bK[lC])
+       }
+       burstAtHook() {
+         const CC = this.tell,
+           DC = this.deps.getLocalHookPosition();
+         null === CC || CC.burst || null === DC || (CC.burst = !0, this.deps.playParticles(function(CC, DC) {
+           let [lC, oC, aC] = DC;
+           const {
+             count: PC,
+             rise: AC,
+             colour: KC
+           } = cK[CC], [LC, vC, bC] = KC;
+ ... (36 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L200-L201` → after: `L9676-L9677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9676-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9676-L9677) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L200-L201)

```diff
-       constructor(XX, RX) {
-         this.press = XX, this.release = RX, this.downAtMs = null, this.token = null, this.latched = !1
+       constructor(CC) {
+         this.host = CC, this.lava = [], this.loop = null, this.nextUpdateAt = 0
```

#### 19. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L203-L205` → after: `L9679-L9680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9679-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9679-L9680) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L203-L205)

```diff
-       update(XX, RX, CX, fX) {
-         if (XX && null === this.downAtMs) return this.downAtMs = CX, this.latched = fX, void(this.token = this.press(fX));
-         null !== this.downAtMs && (this.latched ? XX && this.end() : !RX && CX - this.downAtMs >= 40 && this.end())
+       nc(CC) {
+         this.lava = CC, this.nextUpdateAt = 0
```

#### 20. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L207-L208` → after: `L9682-L9691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9682-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9682-L9691) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L207-L208)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+       jc() {
+         var CC;
+         const DC = this.host.now();
+         if (DC < this.nextUpdateAt) return;
+         this.nextUpdateAt = DC + 250;
+         const lC = this.host.playerPosition(),
+           oC = lC && this.findNearest([lC[0], lC[1] + XK, lC[2]]);
+         if (!oC || oC.distance >= 40) return void this.stop();
+         const aC = .5 * Math.min(1, (40 - oC.distance) / 8);
+         this.loop ? this.loop.setRelativeVolume(aC) : this.loop = this.host.play("lavaFlow", aC, oC.position, 40 + XK, 9, !0), null === (CC = this.loop) || void 0 === CC || CC.setPosition(oC.position)
```

#### 21. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L210-L211` → after: `L9693-L9694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9693-L9694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9693-L9694) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L210-L211)

```diff
-       unlatch() {
-         this.latched = !1
+       dispose() {
+         this.stop(), this.lava = []
```

#### 22. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L213-L214` → after: `L9696-L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9696-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9696-L9698) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L213-L214)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       stop() {
+         var CC;
+         null === (CC = this.loop) || void 0 === CC || CC.stop(), this.loop = null
```

#### 23. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L216-L218` → after: `L9700-L9713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9700-L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9700-L9713) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L216-L218)

```diff
-       end() {
-         const XX = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(XX)
+       findNearest(CC) {
+         let DC = -1,
+           lC = 1 / 0;
+         for (let oC = 0; oC < this.lava.length; oC += 3) {
+           const aC = this.lava[oC] - CC[0],
+             PC = this.lava[oC + 1] - CC[1],
+             AC = this.lava[oC + 2] - CC[2],
+             KC = aC * aC + PC * PC + AC * AC;
+           KC < lC && (lC = KC, DC = oC)
+         }
+         return DC < 0 ? null : {
+           position: [this.lava[DC], this.lava[DC + 1], this.lava[DC + 2]],
+           distance: Math.sqrt(lC)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L222-L302` → after: `L9719-L9724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9719-L9724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9719-L9724) · [Before (L222-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L222-L302)

```diff
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       VX = XX => {
-         let RX = null;
-         const CX = new ZX.b,
-           fX = () => {
-             RX && (((XX, RX, CX) => {
-               switch (CX.kind) {
-                 case "reload":
-                   return void RX.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void RX.specialActionUp(CX.action);
-                 case "customButton":
-                   return void jX.gameBridge.send("pressCustomButton", {
-                     id: CX.id,
- ... (65 more removed lines; see GitHub link above)
+       "Grey Portal": "Gray"
+     };
+     for (const ZK of cC.Tc) nK[`${ZK} Portal`] = ZK;
+     const wK = Object.keys(nK),
+       uK = Object.fromEntries(wK.map((CC => [CC, (0, cC.U)(cC.I[`${(0,cC.we)(nK[CC])}Team`])])));
+     Object.fromEntries(wK.map((CC => [CC, cC.I[`${(0,cC.we)(nK[CC])}UiText`]])));
```

#### 25. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L304-L311` → after: `L9726-L9727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9726-L9727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9726-L9727) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L304-L311)

```diff
-       constructor(XX) {
-         this.bodies = XX, this.gesture = new ZX.b, this.zoomBodies = null
-       }
-       update(XX, RX, CX, fX, aX) {
-         if (!aX) return this.release(), XX.wasPressed(RX);
-         if (null !== this.zoomBodies) return XX.isHeld(RX) || this.endZoom(), !1;
-         const nX = this.gesture.update(XX.wasPressed(RX), XX.isHeld(RX), CX, fX);
-         return "hold" === nX && XX.isHeld(RX) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === nX
+       constructor(CC, DC) {
+         this.presentation = CC, this.portal = DC, this.unlocked = void 0
```

#### 26. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L313-L314` → after: `L9729-L9766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9729-L9766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9729-L9766) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L313-L314)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+       nc(CC) {
+         const DC = !1 === this.unlocked && CC;
+         this.unlocked = CC, this.jc();
+         const {
+           min: lC,
+           max: oC,
+           unlockedBlock: aC
+         } = this.portal;
+         if (DC && this.presentation.hasChunk(...lC)) {
+           const [CC, DC, PC] = uK[aC];
+           this.presentation.playParticles({
+             pos1: [...lC],
+             pos2: oC.map((CC => CC + 1)),
+             dir1: [-1, 0, -1],
+             dir2: [1, 1, 1],
+             texture: "glint",
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L316` → after: `L9768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9768) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L316)

```diff
-       endZoom() {
+       jc() {
```

#### 28. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L318` → after: `L9770-L9777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9770-L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9770-L9777) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L318)

```diff
-         null === (XX = this.zoomBodies) || void 0 === XX || XX.zoom(!1), this.zoomBodies = null
+         const DC = this.unlocked ? this.portal.unlockedBlock : null !== (CC = this.portal.lockedBlock) && void 0 !== CC ? CC : "Light Gray Portal",
+           {
+             min: lC,
+             max: oC
+           } = this.portal;
+         for (let aC = lC[0]; aC <= oC[0]; aC++)
+           for (let CC = lC[1]; CC <= oC[1]; CC++)
+             for (let PC = lC[2]; PC <= oC[2]; PC++) this.presentation.hasChunk(aC, CC, PC) && this.presentation.XE(aC, CC, PC) !== DC && this.presentation.zy(aC, CC, PC, DC)
```

#### 29. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L321-L329` → after: `L9780-L9789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9780-L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9780-L9789) · [Before (L321-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L321-L329)

```diff
-     var wX = CX(9845),
-       HX = CX(9893);
-     const sX = () => wX.b[(0, hX.i)().tapHoldTime].wheelMs,
-       OX = () => ((0, cX.e)(), (0, HX.c)("controllerMenuKey")),
-       gX = (XX, RX, CX) => new pX((CX => {
-         const fX = XX.bodies();
-         return {
-           bodies: fX,
-           press: RX(fX, CX)
+     var SK = lC(40652);
+     lC(40630);
+     const BK = {
+         farming_1: {
+           raises: CC => "NPC" === CC.type && "chef" === CC.variation,
+           rise: .4
+         },
+         fishing_1: {
+           raises: CC => "Draugr Warper" === CC.type,
+           rise: .4
```

#### 30. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L331` → after: `L9791-L9792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9791-L9792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9791-L9792) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L331)

```diff
-       }), (XX => {
+       },
+       sK = (CC, DC, lC, aC) => {
```

#### 31. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L333-L334` → after: `L9794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9794) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L333-L334)

```diff
-           bodies: RX,
-           press: fX
+           localPlayerId: PC
```

#### 32. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L336-L388` → after: `L9796-L9800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9796-L9800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9796-L9800) · [Before (L336-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L336-L388)

```diff
-         CX(RX, fX)
-       })),
-       EX = {
-         running: !1,
-         latchedAtMs: -1 / 0
-       },
-       tX = XX => {
-         const RX = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
- ... (37 more removed lines; see GitHub link above)
+         const AC = new Da({
+           translate: (CC, DC) => (0, ba.A)(kK.e.get().getCurrentLanguageCode(), CC, DC),
+           translateWithIcons: (CC, DC) => (0, ba.t)(kK.e.get().getCurrentLanguageCode(), CC, DC),
+           setMenuOpen: CC => {
+             CC ? (0, WC.x)() : (0, WC.k)()
```

#### 33. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L390-L428` → after: `L9802-L9804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9802-L9804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9802-L9804) · [Before (L390-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L390-L428)

```diff
-           NR = function() {
-             let fX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             GR(), oR = !1, fX || (nR = !1, CX = EX, Object.assign(RX, {
-               x: 0,
-               y: 0,
-               magnitude: 0,
-               headingOffset: 0,
-               jumpHeld: !1,
-               jumpPressed: !1,
-               running: !1,
-               sprintHeld: !1
-             }), XX.stopMoving())
-           };
-         let eR = !1;
-         const bR = function(fX, nX, AX) {
-             let oX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
- ... (23 more removed lines; see GitHub link above)
+           dismissMenu: WC.l,
+           publishSkills: CC => {
+             mC.h.zb(FD, CC, !0)
```

#### 34. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L430-L434` → after: `L9806-L9807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9806-L9807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9806-L9807) · [Before (L430-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L430-L434)

```diff
-           QR = (XX, RX) => {
-             const CX = (0, iX.g)("chat");
-             if ("off" === (0, hX.i)().quickChat) return void(XX.wasPressed(CX) && (dX.b.consumeButton(CX), aX.j.ed(FX.d)));
-             const fX = rX.update(XX.wasPressed(CX), XX.isHeld(CX), RX, sX());
-             "tap" === fX || "hold" === fX && null === (0, NX.e)() ? aX.j.ed(FX.d) : "hold" === fX && (dX.b.consumeButton(CX), aX.j.ed(TX.k))
+           publishQuests: CC => {
+             mC.h.zb(HD, CC, !0)
```

#### 35. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L436-L446` → after: `L9809-L9850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9809-L9850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9809-L9850) · [Before (L436-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L436-L446)

```diff
-           TR = (RX, CX) => {
-             ((XX, RX) => {
-               const CX = (0, QX.d)(),
-                 fX = (0, iX.g)("emoteWheel");
-               if ("wheel" === (0, hX.i)().emoteButton) return XX.wasPressed(fX) && (dX.b.consumeButton(fX), aX.j.ed("requestEmoteWheelPadOpen", !0)), (0, QX.d)() !== CX;
-               const nX = XR.update(XX.wasPressed(fX), XX.isHeld(fX), RX, sX());
-               return "tap" === nX ? aX.j.ed("requestEmoteRepeatLast") : "hold" === nX && (dX.b.consumeButton(fX), aX.j.ed("requestEmoteWheelPadOpen", !1)), (0, QX.d)() !== CX
-             })(RX, CX) || QR(RX, CX), RX.wasPressed((0, iX.g)("inventory")) && (dX.b.consumeButton((0, iX.g)("inventory")), (0, oX.A)(OX(), "inventory", XX.hasFullInventory())), RX.wasPressed((0, iX.g)("pause")) && (dX.b.consumeButton((0, iX.g)("pause")), (0, LX.b)() === AX.p.SOC … [truncated]
-               if ("shop" === (0, yX.c)()) return aX.j.ed(kX.i), void(0, oX.y)(XX, AX.p.SHOP, !0);
-               (0, oX.D)(XX, RX, (0, xX.l)())
-             })(OX(), XX.hasLobbyTab()))
+           publishQuestNotification: CC => {
+             mC.h.zb(WD, CC, !0)
+           },
+           publishDungeons: CC => {
+             mC.h.zb(GD, CC, !0)
+           },
+           publishCollections: CC => {
+             mC.h.zb(rl, CC, !0)
+           },
+           publishMap: CC => {
+             mC.h.zb(vC, CC, !0)
+           },
+           publishHud: CC => {
+             mC.h.zb(No, CC, !0)
+           },
+           publishPortalTransit: CC => {
+ ... (26 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L449-L480` → after: `L9941-L9946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9941-L9946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9941-L9946) · [Before (L449-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L449-L480)

```diff
-             const fX = XX.bodies();
-             ((RX, CX) => {
-               const fX = (0, iX.g)("attack"),
-                 aX = RX.wasPressed(fX);
-               aX && !fR.isLatched() && (BX = XX.targetsBlock()), fR.update(aX, RX.isHeld(fX), CX, "toggle" === (0, hX.i)().attackMode), fR.isLatched() && BX ? HX.update(XX.targetsBlock(), CX) && fR.unlatch() : HX.reset(), (0, YX.e)(fR.isLatched())
-             })(RX, CX), aR.update(RX.wasPressed((0, iX.g)("use")), RX.isHeld((0, iX.g)("use")), CX, !1), LR.update(RX.isHeld((0, iX.g)("hotbarPrevious")), CX) && XX.scrollHotbar(-1), cR.update(RX.isHeld((0, iX.g)("hotbarNext")), CX) && XX.scrollHotbar(1), ((RX, CX, fX) => {
-               const aX = (0, iX.g)("perspective"),
-                 nX = (0, iX.g)("pickBlock"),
-                 AX = XX.pickBlockAllowed();
-               (0, DX.f)(AX && !hR && XX.targetsBlock());
-               const oX = () => {
-                 CX.pickBlock() && (hR = !0, (0, DX.f)(!1))
-               };
-               if (!AX || nX !== aX) return dR.release(), RX.wasPressed(aX) && CX.swapCameraZoom(), void(AX && RX.wasPressed(nX) && oX());
-               const LX = dR.update(RX.wasPressed(nX), RX.isHeld(nX), fX, sX());
-               "tap" === LX ? oX() : "hold" === LX && CX.swapCameraZoom()
- ... (16 more removed lines; see GitHub link above)
+             null !== qC && void 0 !== qC && qC.raises(DC) && UC.setNametagOffset(CC, qC.rise)
+           },
+           OC = new hK({
+             getLocalHookPosition: () => {
+               const CC = GC.getLocalHook();
+               return null !== CC && UC.checkValid(CC) ? UC.ZE(CC) : null
```

#### 37. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L482-L487` → after: `L9948-L9949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9948-L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9948-L9949) · [Before (L482-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L482-L487)

```diff
-             onFrame: XX => {
-               const RX = performance.now(),
-                 CX = (0, hX.i)(),
-                 fX = (0, mX.x)(XX, (0, mX.l)(CX, (0, iX.g)("pause"), (0, vX.b)().isSupported())),
-                 aX = (0, mX.h)(fX, CX.swapSticks);
-               return (0, PX.l)() ? (oR = !1, (0, eX.g)() ? (iR = !1, tX.update(aX.look, CX, fX.isHeld((0, iX.g)("use"))), bR(fX, aX.move, RX), void uR(fX, RX)) : (iR || (iR = !0, cX.lostToPadScreen(), NR()), void QR(fX, RX))) : (oR || (GR(), oR = !0), void bR(fX, aX.move, RX))
+             playParticles: CC => {
+               UC.playParticleEffect(CC)
```

#### 38. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L489-L490` → after: `L9951-L9952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9951-L9952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9951-L9952) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L489-L490)

```diff
-             onDeactivate: XX => {
-               (0, PX.l)() && cX.lostToPadScreen(), NR(XX)
+             vibrate: CC => {
+               fC.f.play("fishBite", CC)
```

#### 39. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L492-L494` → after: `L9954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9954) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L492-L494)

```diff
-             onPeekFrame: RX => {
-               (0, PX.l)() && (0, eX.g)(UX.f) && XX.hasPlayer() ? bR(RX, (0, mX.h)(RX, (0, hX.i)().swapSticks).move, performance.now(), !0) : NR()
-             }
+             now: () => performance.now()
```

#### 40. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L496-L504` → after: `L9956-L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9956-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L9956-L10103) · [Before (L496-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L496-L504)

```diff
-           SR = (0, UX.e)(XX),
-           zR = (() => {
-             const XX = aX.j.subscribe(MX.e, (XX => {
-               !XX && (0, PX.l)() && "inGame" === fX.d.get("gameState") && aX.j.ed("showBottomMessage", {
-                 message: [{
-                   translationKey: "controller:disconnected"
-                 }],
-                 timeoutLength: 3e3,
-                 type: "Warning"
+           GC = new LK({
+             getLineOwner: CC => UC.checkValid(CC) ? UC.getLineOwner(CC) : null,
+             isLocalPlayer: CC => UC.isLocalPlayer(CC),
+             getHookPosition: CC => {
+               const [DC, , lC] = UC.ZE(CC);
+               return [DC, lC]
+             },
+             isHushWaiting: () => {
+               var CC;
+               return "waiting" === (null === (CC = AC.hushWait.getSnapshot()) || void 0 === CC ? void 0 : CC.phase)
+             },
+             onCastLanded: (CC, DC) => {
+               AC.tideCharts.castLanded(CC, DC)
+             },
+             onLocalHookSettled: () => {
+               OC.onLocalHookSettled()
+ ... (132 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L507-L508` → after: `L10161-L10163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10161-L10163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10161-L10163) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L507-L508)

```diff
-             return () => {
-               aX.j.unsubscribe(XX)
+             if ("skyblockBurrowDoor" === CC) {
+               for (const [CC, lC, oC, aC] of DC) UC.zy(CC, lC, oC, aC);
+               return
```

#### 42. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L510-L512` → after: `L10165-L10261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10165-L10261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10165-L10261) · [Before (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L510-L512)

```diff
-           })();
-         return () => {
-           NR(), XX.uninstall(), (0, qX.g)(!1), (0, DX.f)(!1), aX.j.unsubscribe(jX), aX.j.unsubscribe(CR), jR(), SR(), zR(), tX.uninstall()
+             if ("skyblockHud" === CC) AC.receiveHud(DC);
+             else if ("skyblockMap" === CC) AC.map.nc(DC);
+             else if (CC === HC.f) AC.skills.nc(DC);
+             else if (CC === BC && "dialogue" === DC.kind) AC.dialogue.nc(DC);
+             else if (CC === BC) AC.quests.nc(DC);
+             else if ("skyblockDungeons" === CC) AC.dungeons.nc(DC);
+             else if ("sbCollections" === CC) AC.collections.nc(DC);
+             else if ("skyblockQuestGraph" === CC) AC.questGraph.nc(DC);
+             else {
+               if ("skyblockAutographs" !== CC) return;
+               AC.autographs.nc(DC)
+             }
+             if (!LC && AC.map.getSnapshot().enabled) {
+               const CC = (0, nC.x)({
+                   id: "skyblockMap",
+                   order: 3,
+ ... (81 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L516` → after: `L10265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10265) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L516)

```diff
-   42542: (XX, RX, CX) => {
+   40615: (CC, DC, lC) => {
```

#### 44. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L520` → after: `L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10268) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L520)

```diff
-       f: () => PX
+       h: () => aC
```

#### 45. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L522-L547` → after: `L10270-L10284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10270-L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10270-L10284) · [Before (L522-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L522-L547)

```diff
-     var fX = CX(1385),
-       aX = CX(4904),
-       nX = CX(9978),
-       AX = CX(38386),
-       oX = CX(1900),
-       iX = CX(1270),
-       LX = CX(9409),
-       cX = CX(9889),
-       dX = CX(10006);
-     const hX = {
-         emoteWheel: nX.f,
-         quickChatWheel: cX.b,
-         actionWheel: dX.p
-       },
-       PX = Object.keys(hX),
-       GX = "dead",
- ... (10 more removed lines; see GitHub link above)
+     var oC = lC(382);
+     const aC = (0, oC.Fb)([0, 0, -1]),
+       PC = [{
+         name: "S",
+         bearing: (0, oC.Fb)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, oC.Fb)([-1, 0, 0])
+       }, {
+         name: "N",
+         bearing: aC
+       }, {
+         name: "W",
+         bearing: (0, oC.Fb)([1, 0, 0])
+       }]
```

#### 46. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L549` → after: `L10286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10286) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L549)

```diff
-   42537: (XX, RX, CX) => {
+   40610: (CC, DC, lC) => {
```

#### 47. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L552-L558` → after: `L10289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10289) · [Before (L552-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L552-L558)

```diff
-       f: () => iX,
-       h: () => oX,
-       l: () => cX,
-       m: () => AX,
-       q: () => nX,
-       t: () => LX,
-       x: () => dX
+       g: () => PC
```

#### 48. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L560-L574` → after: `L10291-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10291-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10291-L10301) · [Before (L560-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L560-L574)

```diff
-     var fX = CX(9352);
-     class aX {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(XX, RX, CX) {
-         const aX = (0, fX.j)(XX, RX.lookDeadzone);
-         if (Math.hypot(aX.x, aX.y) < .9 || Math.abs(aX.x) < Math.abs(aX.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = CX);
-         const nX = (AX = RX.lookSensitivityX, Math.min(1, 100 / AX));
-         var AX;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (CX - this.fullTiltSinceMs - 250 * nX) / (200 * nX)))
-       }
-       reset() {
-         this.fullTiltSinceMs = null
+     var oC = lC(40615);
+ 
+     function aC(CC, DC, lC) {
+       return [100 * (lC.mapMaxX - CC) / (lC.mapMaxX - lC.mapMinX), 100 * (DC - lC.mapMinZ) / (lC.mapMaxZ - lC.mapMinZ)]
+     }
+ 
+     function PC(CC, DC, lC, PC) {
+       const [AC, KC] = aC(CC, DC, PC), LC = oC.h - lC;
+       return {
+         rotation: LC,
+         transform: `rotate(${LC}rad) translate(-${AC}%, -${KC}%)`
```

#### 49. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L660` → after: `L10305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10305) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L660)

```diff
-   42551: (XX, RX, CX) => {
+   38422: (CC, DC, lC) => {
```

#### 50. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L662-L663` → after: `L10307-L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10307-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10307-L10308) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L662-L663)

```diff
-       c: () => aX,
-       e: () => fX
+       b: () => aC,
+       f: () => oC
```

#### 51. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L665-L705` → after: `L10310-L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10310-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10310-L10311) · [Before (L665-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L665-L705)

```diff
-     const fX = XX => {
-       let {
-         mode: RX,
-         sneakHeld: CX,
-         sneakPressed: fX,
-         sneakTogglePressed: aX,
-         descending: nX,
-         canCrouch: AX,
-         toggled: oX
-       } = XX;
-       return AX ? nX ? {
-         crouchHeld: CX,
-         toggled: !1
-       } : "hold" === RX ? {
-         crouchHeld: CX,
-         toggled: aX ? !oX : oX
- ... (25 more removed lines; see GitHub link above)
+     const oC = "skyblockSkills",
+       aC = "skills_test_gym"
```

#### 52. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L707-L708` → after: `L10313-L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10313-L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10313-L10314) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L707-L708)

```diff
-   42519: (XX, RX, CX) => {
-     CX(10042)
+   40672: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/combat_1.72ac23641446e4f80923.png"
```

#### 53. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L710-L801` → after: `L10316-L10353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10316-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/257.js#L10316-L10353) · [Before (L710-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/257.js#L710-L801)

```diff
-   42528: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => TX
-     });
-     var fX = CX(27),
-       aX = CX(9978),
-       nX = CX(9994),
-       AX = CX(9368),
-       oX = CX(9398),
-       iX = CX(9381),
-       LX = CX(42537),
-       cX = CX(42542),
-       dX = CX(9409),
-       hX = CX(9352),
-       PX = CX(9889),
-       GX = CX(10006);
- ... (76 more removed lines; see GitHub link above)
+   40674: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
+   },
+   40679: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
+   },
+   40683: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
+   },
+   40689: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/dungeons.6836b40c30687755a545.png"
+   },
+   40693: (CC, DC, lC) => {
+     CC.exports = lC.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
+   },
+   40698: (CC, DC, lC) => {
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L4-L6)

```diff
-   39980: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => GX
+   38424: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => uC
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L607` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L8-L21) · [Before (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L8-L607)

```diff
-     var fX = CX(210),
-       aX = CX(39147);
-     const nX = 1.2,
-       AX = {
-         poseRig: "golem",
-         physicsBodyDimensions: {
-           width: .5,
-           height: 2.5
-         },
-         hitBoxDimensions: {
-           width: 2.2,
-           height: 2.8
-         },
-         eyeHeight: 2.3,
-         rideHeight: 2.3,
-         ao: .5,
- ... (584 more removed lines; see GitHub link above)
+     var oC = lC(1214),
+       aC = lC.n(oC),
+       PC = lC(1767),
+       AC = lC(1208),
+       KC = lC(907),
+       LC = lC(1312),
+       vC = lC(1700),
+       bC = lC(1763),
+       cC = lC(5114),
+       hC = lC(1581),
+       kC = lC(5018),
+       QC = lC(3828),
+       rC = lC(1431);
+     const yC = 2;
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L610-L773` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L24-L29) · [Before (L610-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L610-L773)

```diff
-       return PX[XX]
-     }
-   },
-   38513: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX
-     });
-     const fX = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
- ... (148 more removed lines; see GitHub link above)
+       return "firstPartyGame" === CC.type ? {
+         type: "game",
+         gameNameWithVariation: CC.gameNameWithVariation
+       } : {
+         type: "preview",
+         preview: CC.preview
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L788-L800` → after: `L33-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L33-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L33-L48) · [Before (L788-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L788-L800)

```diff
-     function bX(...XX) {
-       return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = function(...XX) {
-         for (VX(XX[eX[12]] = eX[2], XX[eX[5]] = 'X5d[x`=Bpf|&+3c1CJAi8TRVu,Wa_$:HMK.l!s9g/2Z4EI~kF6%q{NO0?<ybDP"YQe)@LU*(]^vow#7zS}Ghmnt;rj>', XX[eX[0]] = "" + (XX[eX[1]] || ""), XX[eX[4]] = XX[eX[0]].length, XX[eX[10]] = [], XX[-eX[8]] = eX[1], XX[eX[9]] = eX[1], XX[-eX[7]] = -e … [truncated]
-           if (XX[eX[6]] = XX[eX[5]].indexOf(XX[eX[0]][XX[eX[3]]]), XX[eX[6]] !== -eX[2])
-             if (XX[-eX[7]] < eX[1]) XX[-eX[7]] = XX[eX[6]];
-             else {
-               VX(XX[-eX[7]] += XX[eX[6]] * eX[34], XX[-eX[8]] |= XX[-eX[7]] << XX[eX[9]], XX[eX[9]] += (XX[-eX[7]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
-               do {
-                 VX(XX[eX[10]].push(XX[-eX[8]] & eX[11]), XX[-eX[8]] >>= eX[3], XX[eX[9]] -= eX[3])
-               } while (XX[eX[9]] > eX[24]);
-               XX[-eX[7]] = -eX[2]
-             } return XX[-eX[7]] > -eX[2] && XX[eX[10]].push((XX[-eX[8]] | XX[-eX[7]] << XX[eX[9]]) & eX[11]), QX(XX[eX[10]])
-       }(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
+     function XC(CC) {
+       let {
+         game: DC,
+         disabled: lC,
+         showPlaceholder: oC
+       } = CC;
+       return null !== DC ? (0, rC.jsx)(kC.i, {
+         source: iC(DC),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         disabled: lC,
+         entrySource: "customGamePlace"
+       }) : oC ? (0, rC.jsx)(kC.e, {
+         gameWidth: "100%",
+         useLongRatio: !0
+       }) : null
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L803-L804` → after: `L51-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L51-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L51-L97) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L803-L804)

```diff
-     function QX(...XX) {
-       return XX[eX[12]] = eX[2], typeof cX !== eX[16] && cX ? (new cX).decode(new dX(XX[eX[1]])) : typeof hX !== eX[16] && hX ? hX.from(XX[eX[1]]).toString("utf-8") : NX(XX[eX[1]])
+     function RC(CC) {
+       var DC;
+       let {
+         category: lC,
+         title: oC,
+         tintColour: aC,
+         layout: PC,
+         gameCount: AC,
+         games: KC,
+         landscape: LC = !1
+       } = CC;
+       const {
+         followsLeader: vC
+       } = (0, QC.e)(), cC = null !== (DC = null === KC || void 0 === KC ? void 0 : KC.slice(0, AC)) && void 0 !== DC ? DC : [], kC = {
+         "--custom-game-place-tint": aC
+       }, iC = PC.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", RC = PC.bigTiles ? 1 : yC;
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L807-L821` → after: `L125-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L125-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L125-L136) · [Before (L807-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L807-L821)

```diff
-     function TX(...XX) {
-       if (XX[eX[12]] = eX[29], XX[eX[1]] === function(XX) {
-           return typeof oX[XX] === eX[16] ? oX[XX] = function(...XX) {
-             for (VX(XX[eX[12]] = eX[2], XX[-eX[31]] = 'Q0;[]_*5?!#$w{3@>%yDakCjKBIYxgAh.uvJG"U:tFRzdWrV,98`pXH4c(fbP~T/)1<}M26nZl+|SOL^q&NsEmeio=7', XX[-eX[30]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[-eX[30]].length, XX[eX[13]] = [], XX[eX[35]] = eX[1], XX[eX[22]] = eX[1], XX[ … [truncated]
-               if (XX[eX[32]] = XX[-eX[31]].indexOf(XX[-eX[30]][XX[eX[3]]]), XX[eX[32]] !== -eX[2])
-                 if (XX[eX[33]] < eX[1]) XX[eX[33]] = XX[eX[32]];
-                 else {
-                   VX(XX[eX[33]] += XX[eX[32]] * eX[34], XX[eX[35]] |= XX[eX[33]] << XX[eX[22]], XX[eX[22]] += (XX[eX[33]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
-                   do {
-                     VX(XX[eX[13]].push(XX[eX[35]] & eX[11]), XX[eX[35]] >>= eX[3], XX[eX[22]] -= eX[3])
-                   } while (XX[eX[22]] > eX[24]);
-                   XX[eX[33]] = -eX[2]
-                 } return XX[eX[33]] > -eX[2] && XX[eX[13]].push((XX[eX[35]] | XX[eX[33]] << XX[eX[22]]) & eX[11]), QX(XX[eX[13]])
-           }(iX[XX]) : oX[XX]
-         }(eX[107]) + eX[55]) return XX[eX[2]] + XX[eX[0]]
+     function xC(CC) {
+       let {
+         place: DC,
+         categories: lC
+       } = CC;
+       return EC[DC]((CC => {
+         const DC = lC[CC];
+         return (0, rC.jsx)(RC, {
+           ...DC,
+           landscape: !0
+         }, DC.id)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L823-L1119` → after: `L138-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L138-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L138-L159) · [Before (L823-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L823-L1119)

```diff
- 
-     function uX() {}
-     VX(oX = {}, iX = ['Y"X:.lN5!frRZs*s[Df]J!/ulD#xO,guZ(6MXF1i2yKHX(|', '~.R{7%5iD"g^vcJW:<!$`vKi,"p:i9=', "9s|MF6HB5fb#3!t/UqP0{sFyADKaN]d!T/X7t7Y<=", ']LcHc9Vl}+MzZ,Y:x+(w=D$$"NNx%sn2K<?Ot9X', "1+s|Yy(3X<&s9sYVU=Zoj{9yu8vSY[1/Df?6,{E~g3ET),|", "mZ>p/O~A[f?6Y*KuNWXO[v1,[i4USbDV … [truncated]
-       VX(XX[eX[12]] = eX[1], XX[eX[15]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], XX[eX[2]] = eX[17], XX[eX[13]] = []);
-       try {
-         VX(XX[eX[2]] = Object, XX[eX[13]][eX[26]]("".__proto__.constructor.name))
-       } catch (iX) {}
-       XX: for (XX[eX[14]] = eX[1]; XX[eX[14]] < XX[eX[15]][eX[12]]; XX[eX[14]]++) try {
- ... (281 more removed lines; see GitHub link above)
+     const nC = {
+       parkourPlace: [{
+         columnCount: 2
+       }, {
+         columnCount: 6
+       }, {
+         columnCount: 4
+       }, {
+         columnCount: 3
+       }, {
+         columnCount: 1
+       }, {
+         columnCount: 4
+       }],
+       holidayPlace: [{
+         columnCount: 1,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1122-L1434` → after: `L162-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L162-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L162-L184) · [Before (L1122-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L1122-L1434)

```diff
-       VX = function() {}
-     }
-     AX = (...XX) => {
-       function RX(XX) {
-         return typeof oX[XX] === eX[16] ? oX[XX] = function(...XX) {
-           for (VX(XX[eX[12]] = eX[2], XX[eX[2]] = '*FAWjdBIge<{D7]0Nz:bMf@2mr~xHlpT%&}X|i,`Q4kPOsw/?hE;YCuayo9U$8v5n>RL3^J6#G)K1.["SZ!q+t(_V=c', XX[eX[80]] = "" + (XX[eX[1]] || ""), XX[eX[27]] = XX[eX[80]].length, XX[eX[10]] = [], XX[-eX[64]] = eX[1], XX[-eX[7]] = eX[1], XX[eX[24 … [truncated]
-             if (XX[-eX[32]] = XX[eX[2]].indexOf(XX[eX[80]][XX[eX[3]]]), XX[-eX[32]] !== -eX[2])
-               if (XX[eX[24]] < eX[1]) XX[eX[24]] = XX[-eX[32]];
-               else {
-                 VX(XX[eX[24]] += XX[-eX[32]] * eX[34], XX[-eX[64]] |= XX[eX[24]] << XX[-eX[7]], XX[-eX[7]] += (XX[eX[24]] & eX[36]) > eX[37] ? eX[38] : eX[39]);
-                 do {
-                   VX(XX[eX[10]].push(XX[-eX[64]] & eX[11]), XX[-eX[64]] >>= eX[3], XX[-eX[7]] -= eX[3])
-                 } while (XX[-eX[7]] > eX[24]);
-                 XX[eX[24]] = -eX[2]
-               } return XX[eX[24]] > -eX[2] && XX[eX[10]].push((XX[-eX[64]] | XX[eX[24]] << XX[-eX[7]]) & eX[11]), QX(XX[eX[10]])
-         }(iX[XX]) : oX[XX]
- ... (297 more removed lines; see GitHub link above)
+       var CC;
+       const {
+         t: DC
+       } = (0, LC.E)(), lC = (0, PC.z)(), oC = (0, wC.g)(), hC = (0, cC.d)({
+         refresh: !0
+       }), kC = lC.customGamePlace;
+       if (!(0, AC.o)(kC)) return (0, rC.jsx)(bC.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const QC = KC.d[kC],
+         yC = AC.c[kC],
+         iC = null !== (CC = null === hC || void 0 === hC ? void 0 : hC[kC]) && void 0 !== CC ? CC : null,
+         XC = nC[kC],
+         EC = yC.map(((CC, lC) => {
+           var oC;
+           return {
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1436-L1438` → after: `L186-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L186-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L186-L194) · [Before (L1436-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L1436-L1438)

```diff
- 
-           function KX(...XX) {
-             return XX[eX[12]] = eX[2], typeof oX[XX[eX[1]]] === eX[16] ? oX[XX[eX[1]]] = vX(iX[XX[eX[1]]]) : oX[XX[eX[1]]]
+         }));
+       return (0, rC.jsxs)("div", {
+         className: aC()("CustomGamePlaceContainer", "AnimFadeIn", {
+           HolidayPlace: "holidayPlace" === kC
+         }),
+         children: [(0, rC.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${kC}/${QC.largePicture}.png)`
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1440-L1510` → after: `L196-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L196-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/258.js#L196-L214) · [Before (L1440-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/258.js#L1440-L1510)

```diff
-           kX *= XX[eX[0]][RX(221) + KX(222)]
-         }
-         let mX = XX[eX[0]][RX(eX[136]) + yX(eX[98]) + "ss"] * hX;
-         if (hX < .3 && (mX *= hX), kX > mX) {
-           yX(225), kX = mX
-         }
-         VX(aX()[yX(eX[18])](cX, cX, kX), XX[eX[10]][yX(eX[85]) + yX(eX[31])](cX))
-       }
-       XX[eX[10]][RX(238) + eX[141]] = XX[eX[0]][RX(eX[62]) + RX(eX[116]) + eX[141]] * (LX ? fX : AX)
-     }
-   },
-   39147: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => iX,
-       h: () => oX
-     });
- ... (55 more removed lines; see GitHub link above)
+         }), (0, rC.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: DC(QC.title)
+         }), (0, rC.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, rC.jsx)(vC.c, {
+             onClick: () => (0, bC.navigatePreserveSearch)("/"),
+             children: DC("homePage:backToGames")
+           })
+         }), !oC && (0, rC.jsx)(xC, {
+           place: kC,
+           categories: EC
+         }), oC && (0, rC.jsx)("div", {
+           className: aC()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
+           children: EC.map((CC => (0, rC.jsx)(RC, {
+             ...CC
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L2)

```diff
- export const ids = [259];
+ export const ids = [259, 615];
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   41769: (XX, RX, CX) => {
+   54153: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L6-L10)

```diff
-       getBlockFaces: () => hX,
-       getIngameIconUrl: () => NX,
-       getItemIconUrl: () => GX,
-       getItemTextureUrl: () => PX,
-       getParticleTextureUrl: () => eX
+       CharacterCustomisationUI: () => rD
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L12-L18` → after: `L8-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L8-L246) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L12-L18)

```diff
-     var fX = CX(5144),
-       aX = CX(38496),
-       nX = CX(10431),
-       AX = CX(4394);
-     const oX = new Set,
-       iX = new Set;
-     let LX = null;
+     var oC = lC(81),
+       aC = lC(3192),
+       PC = lC(5003),
+       AC = lC(4982),
+       KC = lC(1228),
+       LC = lC(1237),
+       vC = lC(1214),
+       bC = lC.n(vC),
+       cC = lC(1370),
+       hC = lC(682),
+       kC = lC(673),
+       QC = lC(1312),
+       rC = lC(3271),
+       yC = lC(1811),
+       iC = lC(3766),
+       XC = lC(38768),
+ ... (223 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L21-L23` → after: `L249-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L249-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L249-L326) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L21-L23)

```diff
-       oX.has(XX) || (oX.add(XX), iX.add(XX), LX ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${iX.size} names`, [...iX]), iX.clear(), LX = null
-       }), 1e3))
+       let {
+         BD: DC,
+         sD: lC,
+         missingRanks: oC,
+         playerRanks: aC,
+         canBuy: PC,
+         closePopup: AC
+       } = CC;
+       const {
+         t: KC
+       } = (0, QC.E)(), LC = (0, uC.r)(Date.now()), vC = kC.q.find((CC => aC.includes(CC.rank))), bC = KC((void 0 === vC ? LC : (0, uC.j)(vC.id)).nameKey), {
+         title: cC,
+         subtitle: rC,
+         textOpts: yC,
+         soldRankUnlocks: iC
+       } = function(CC, DC, lC, oC) {
+ ... (62 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L27-L30` → after: `L330-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L330-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L330-L373) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L27-L30)

```diff
-       try {
-         return (0, nX.getDefaultTexture)(XX, RX).url
-       } catch {
-         return cX(XX), null
+       return !(0, IC.C)(CC, DC)
+     }
+ 
+     function lD(CC) {
+       return MC.l.find((DC => (0, MC.g)(DC) === CC))
+     }
+ 
+     function oD(CC, DC, lC) {
+       var oC;
+       if (!CD(CC, DC, lC)) return null;
+       const aC = (0, rC.k)(CC, DC).cosmeticPack;
+       return MC.t.includes(aC) ? aC : null !== (oC = (0, IC.f)(CC, DC).find((CC => MC.t.includes(CC)))) && void 0 !== oC ? oC : null
+     }
+ 
+     function aD(CC, DC, lC) {
+       const oC = function(CC, DC) {
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L35-L37` → after: `L397-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L397-L399) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L35-L37)

```diff
-       var RX, CX;
-       const nX = aX.s[XX];
-       if (!nX || nX.itemTexture || !nX.textureInfo) return null;
+       let {
+         gets: DC
+       } = CC;
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L39-L49` → after: `L401-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L401-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L401-L428) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L39-L49)

```diff
-         textureInfo: oX,
-         texturePerSide: iX
-       } = nX, LX = XX => {
-         return "string" === typeof(RX = iX && Array.isArray(oX) ? oX[iX[XX]] : oX) ? dX(RX, AX.h.BLOCK) : RX && "object" === typeof RX && "animTextures" in RX ? dX((0, fX.m)(RX), AX.h.BLOCK) : null;
-         var RX
-       }, cX = LX(2);
-       return cX ? {
-         top: cX,
-         left: null !== (RX = LX(4)) && void 0 !== RX ? RX : cX,
-         right: null !== (CX = LX(0)) && void 0 !== CX ? CX : cX
-       } : null
+         t: lC
+       } = (0, QC.E)();
+       return (0, fC.jsx)("div", {
+         className: "CharCustomisationGetTriedOn",
+         children: DC.map((CC => {
+           let {
+             kind: DC,
+             pack: oC
+           } = CC;
+           return (0, fC.jsxs)(nC.k, {
+             className: "CharCustomisationGetPiece",
+             onClick: () => {
+               (0, eC.m)(oC, "triedOnGet")
+             },
+             children: [(0, fC.jsx)(FC.b, {
+               name: "store"
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L53-L55` → after: `L432-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L432-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L432-L438) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L53-L55)

```diff
-       var RX;
-       const CX = aX.s[XX];
-       return dX(null !== (RX = null === CX || void 0 === CX ? void 0 : CX.itemTexture) && void 0 !== RX ? RX : "string" === typeof(null === CX || void 0 === CX ? void 0 : CX.textureInfo) ? CX.textureInfo : XX, AX.h.ITEM)
+       let {
+         locked: DC,
+         children: lC
+       } = CC;
+       return DC ? (0, fC.jsx)(hD, {
+         children: lC
+       }) : lC
```

#### 10. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L59-L60` → after: `L442-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L442-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L442-L456) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L59-L60)

```diff
-       var RX, CX;
-       return aX.s[XX] ? null !== (RX = null === (CX = hX(XX)) || void 0 === CX ? void 0 : CX.top) && void 0 !== RX ? RX : PX(XX) : null
+       var DC;
+       let {
+         children: lC
+       } = CC;
+       const {
+         t: oC
+       } = (0, QC.E)(), {
+         userContext: aC
+       } = (0, KC.b)(), PC = null !== (DC = aC.dailyDrop) && void 0 !== DC && DC.hidden ? oC("dailyDrop:lockedFromHidden") : oC("dailyDrop:lockedFrom");
+       return (0, fC.jsx)(HC.f, {
+         tooltipInner: (0, fC.jsx)(fC.Fragment, {
+           children: PC
+         }),
+         children: lC
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L64` → after: `L460-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L460-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L460-L490) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L64)

```diff
-       return dX(XX, AX.h.ICON)
+       let {
+         pack: DC,
+         ownedPacks: lC,
+         showStoreLink: oC = !1,
+         children: aC
+       } = CC;
+       const {
+         t: PC
+       } = (0, QC.E)(), AC = MC.e[DC].purchasable && !lC.includes(DC) && MC.t.includes(DC), KC = eC.p[DC];
+       return (0, fC.jsxs)("div", {
+         className: bC()("CosmeticPackGroup", {
+           CosmeticPackGroupLocked: AC
+         }),
+         children: [KC && (0, fC.jsx)(KC, {}), (0, fC.jsxs)("div", {
+           className: "CosmeticPackGroupLabel",
+           children: [(0, fC.jsx)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L68-L71` → after: `L494-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L494-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L494-L514) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L68-L71)

```diff
-       try {
-         return CX(4531)(`./${XX}.png`)
-       } catch {
-         return cX(XX), null
+       let {
+         equippedEmoteIds: DC,
+         ownedPacks: lC,
+         canBuy: oC,
+         onUpdateLoadout: aC,
+         onEmoteSelected: PC,
+         onEquipPreviewSkin: AC
+       } = CC;
+       const {
+         t: KC
+       } = (0, QC.E)(), LC = new Set(DC), vC = new Map, hC = Object.keys(rC.f.emote).sort(((CC, DC) => {
+         var lC, oC, aC, PC;
+         return (null !== (lC = null === (oC = (0, rC.k)("emote", CC)) || void 0 === oC ? void 0 : oC.clientIdx) && void 0 !== lC ? lC : 0) - (null !== (aC = null === (PC = (0, rC.k)("emote", DC)) || void 0 === PC ? void 0 : PC.clientIdx) && void 0 !== aC ? aC : 0)
+       })).filter((CC => {
+         const DC = (0, rC.n)("emote", CC),
+           aC = (0, IC.G)("emote", CC, lC);
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L74-L178` → after: `L603-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L603-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L603-L693) · [Before (L74-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L74-L178)

```diff
-   },
-   38513: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => fX
-     });
-     const fX = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (89 more removed lines; see GitHub link above)
+     const rD = (0, oC.memo)((function(CC) {
+       var DC, lC;
+       let {
+         selectedTab: vC
+       } = CC;
+       const RC = "characters" === vC ? "skin" : vC,
+         {
+           t: wC
+         } = (0, QC.E)(),
+         {
+           userContext: SC,
+           isUserContextUpdating: BC
+         } = (0, KC.b)(),
+         sC = (0, aC.e)(),
+         {
+           gameState: ZC
+ ... (75 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L180-L195` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L695-L699) · [Before (L180-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L180-L195)

```diff
-       },
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
-       },
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
+         DC && (vD.current = !0)
+       })), (0, oC.useEffect)((() => {
+         if (!BC) {
+           for (const [CC, DC] of Object.entries(SC.getPlayerCosmetics())) RD(CC, DC, !1);
+           sC()
```

#### 15. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L197-L206` → after: `L701-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L701-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L701-L751) · [Before (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L197-L206)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+       }), [BC]), (0, oC.useEffect)((() => () => {
+         XD()
+       }), []);
+       const nD = SC.getOwnedCosmeticPacks(),
+         wD = function(CC, DC) {
+           return null === CC ? null : {
+             collected: new Set(CC.collected),
+             ownedPacks: DC
+           }
+         }(SC.dailyDrop, nD),
+         uD = (0, JC.usePurchasesAllowed)(),
+         jD = SC.getPlayerRanks(),
+         SD = SC === LC.NULL_USER_CONTEXT ? "" : SC.getPlayerName(),
+         BD = null !== (DC = null !== (lC = UC.nameColour) && void 0 !== lC ? lC : SC.getPlayerCosmetics().nameColour) && void 0 !== DC ? DC : hC.b,
+         sD = (0, oC.useMemo)((() => ({
+           name: SD,
+ ... (35 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L208-L235` → after: `L753-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L753-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/259.js#L753-L1319) · [Before (L208-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/259.js#L208-L235)

```diff
-       },
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
-         cooldownMultiplier: .94,
-         ability: "warcry"
-       },
-       "skyblock:forged:iron-wood-wood": {
-         name: "Militia Blade",
-         lore: "Handed out at the outpost gate when the rift first opened.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "warcry"
-       },
-       "skyblock:forged:stone-stone-stone": {
- ... (12 more removed lines; see GitHub link above)
+         const lC = CC.map((CC => {
+           var lC;
+           const aC = DC.get(CC),
+             PC = CC ? null === (lC = MC.e[oC].colourGroups) || void 0 === lC ? void 0 : lC[CC] : void 0,
+             AC = !0 === (null === PC || void 0 === PC ? void 0 : PC.showSwatchSelector) && !dD.has(`${oC}_${CC}`);
+           if (AC && PC) {
+             var KC;
+             const DC = null !== (KC = HC[`${oC}_${RC}_${CC}`]) && void 0 !== KC ? KC : (0, MC.h)(PC.colours);
+             return {
+               groupName: CC,
+               showSwatch: AC,
+               cosmetics: aC.filter((CC => {
+                 const lC = (0, rC.i)(CC);
+                 return !lC || DC.toString() === lC[1].toString()
+               }))
+             }
+ ... (551 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   38552: (XX, RX, CX) => {
+   38458: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/260.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/260.js#L6-L8)

```diff
-       b: () => nX,
-       d: () => fX,
-       f: () => aX
+       showInterestPopup: () => LC
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L10-L18` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/260.js#L8-L13) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/260.js#L10-L18)

```diff
-     const fX = 1 / 2.2,
-       aX = 2.2;
-     Math.sqrt(5);
-     let nX = .001
-   },
-   38584: (XX, RX, CX) => {
-     function fX(XX) {
-       return parseInt(XX.toString().replace(/\W/g, ""))
-     }
+     lC(5687);
+     var oC = lC(81),
+       aC = lC(1607),
+       PC = lC(5693),
+       AC = lC(5318),
+       KC = lC(1431);
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L20-L56` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/260.js#L15-L32) · [Before (L20-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/260.js#L20-L56)

```diff
-     function aX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(XX - RX) <= CX
-     }
- 
-     function nX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return XX < RX - fX || XX > CX + fX
-     }
- 
-     function AX(XX, RX) {
-       return XX === RX ? XX : Math.random() * (RX - XX) + XX
-     }
- 
-     function oX(XX, RX, CX) {
-       return XX + (RX - XX) * CX
- ... (21 more removed lines; see GitHub link above)
+     function LC() {
+       const CC = {
+         saved: !1
+       };
+       return aC.NotificationProvider.showCustomPopup({
+         body: DC => (0, KC.jsx)(vC, {
+           onSave: lC => {
+             CC.saved = !0, (0, AC.k)(lC), DC()
+           },
+           onSkip: DC
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           CC.saved || (0, AC.o)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L60-L227` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/260.js#L36-L46) · [Before (L60-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/260.js#L60-L227)

```diff
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(CX, Math.max(RX, XX))
-     }
- 
-     function PX(XX) {
-       return XX -= 2 * Math.PI * Math.floor((XX + Math.PI) / (2 * Math.PI))
-     }
- 
-     function GX(XX) {
-       const RX = XX.toString(16);
-       return XX <= 15 ? ("0" + RX).toUpperCase() : RX.toUpperCase()
-     }
- 
-     function NX(XX) {
-       if (Math.log2) return Math.floor(Math.log2(XX));
- ... (152 more removed lines; see GitHub link above)
+       let {
+         onSave: DC,
+         onSkip: lC
+       } = CC;
+       return (0, oC.useEffect)((() => {
+         (0, AC.j)()
+       }), []), (0, KC.jsx)(PC.d, {
+         onSave: DC,
+         onSkip: lC,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L3)

```diff
- export const ids = [261, 268];
+ export const ids = [261];
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L5-L25` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L4-L14) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L5-L25)

```diff
-   39812: XX => {
-     XX.exports = function(XX) {
-       return null != XX && null != XX.constructor && "function" === typeof XX.constructor.isBuffer && XX.constructor.isBuffer(XX)
-     }
-   },
-   39803: (XX, RX, CX) => {
-     var fX = CX(39806),
-       aX = CX(39810),
-       nX = CX(39812);
-     CX.g.__TYPEDARRAY_POOL || (CX.g.__TYPEDARRAY_POOL = {
-       UINT8: aX([32, 0]),
-       UINT16: aX([32, 0]),
-       UINT32: aX([32, 0]),
-       INT8: aX([32, 0]),
-       INT16: aX([32, 0]),
-       INT32: aX([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   38480: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => LD,
+       f: () => RD,
+       j: () => kD,
+       l: () => bD,
+       o: () => QD,
+       q: () => hD,
+       u: () => ED,
+       y: () => cD,
+       B: () => yD
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L27-L725` → after: `L16-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L16-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L16-L124) · [Before (L27-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L27-L725)

```diff
-     var AX = "undefined" !== typeof Uint8ClampedArray,
-       oX = CX.g.__TYPEDARRAY_POOL;
-     oX.UINT8C || (oX.UINT8C = aX([32, 0])), oX.BUFFER || (oX.BUFFER = aX([32, 0]));
-     var iX = oX.DATA,
-       LX = oX.BUFFER;
- 
-     function cX(XX) {
-       if (XX) {
-         var RX = XX.length || XX.byteLength,
-           CX = fX.log2(RX);
-         iX[CX].push(XX)
-       }
-     }
- 
-     function dX(XX) {
-       XX = fX.nextPow2(XX);
- ... (683 more removed lines; see GitHub link above)
+     const oC = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       aC = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       PC = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       AC = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       KC = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       LC = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       vC = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       bC = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       cC = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       hC = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       kC = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       QC = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       rC = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       yC = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       iC = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       XC = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (93 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L727-L986` → after: `L126-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L126-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L126-L138) · [Before (L727-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L727-L986)

```diff
-       scanComplete: function(XX, RX, CX, fX, aX, oX, LX, cX, dX, hX, PX) {
-         for (var NX = 0, eX = 2 * XX, bX = RX, QX = RX + XX, TX = fX; TX < aX; ++TX) {
-           var uX = TX + AX,
-             jX = eX * TX;
-           GX[NX++] = oX[jX + bX], GX[NX++] = -uX, GX[NX++] = oX[jX + QX], GX[NX++] = uX
-         }
-         for (TX = cX; TX < dX; ++TX) {
-           uX = TX + 1;
-           var SX = eX * TX;
-           GX[NX++] = hX[SX + bX], GX[NX++] = -uX
-         }
-         var zX = NX >>> 1;
-         nX(GX, zX);
-         var WX = 0;
-         for (TX = 0; TX < zX; ++TX) {
-           var ZX = 0 | GX[2 * TX + 1];
- ... (244 more removed lines; see GitHub link above)
+       KD = new Map;
+     for (const [xD, {
+         sounds: nD
+       }] of Object.entries(AD))
+       for (const [CC, DC] of Object.entries(nD)) {
+         const lC = KD.get(CC);
+         if (void 0 !== lC) throw new Error(`duplicate sound name ${CC} in ${lC.group} and ${xD}`);
+         const oC = DC.src.map((CC => aD.clientSideServerUrls.staticUrl + CC));
+         KD.set(CC, {
+           group: xD,
+           file: {
+             ...DC,
+             src: oC
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L988-L1026` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L140) · [Before (L988-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L988-L1026)

```diff
-         }(CX, AX, iX, nX), XX
-       }
-     };
-     var fX = CX(39770)
-   },
-   39770: XX => {
-     function RX(XX, RX) {
-       var CX = XX._map[RX];
-       if (delete XX.hash[RX], delete XX._map[RX], CX === XX.list.length - 1) XX.list.pop(), XX._idList.pop();
-       else {
-         var fX = XX.list.pop();
-         XX.list[CX] = fX;
-         var aX = XX._idList.pop();
-         XX._idList[CX] = aX, XX._map[aX] = CX
-       }
-     }
- ... (23 more removed lines; see GitHub link above)
+         })
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1028-L1084` → after: `L142-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L142-L145) · [Before (L1028-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1028-L1084)

```diff
-     }
-   },
-   39581: (XX, RX, CX) => {
-     XX = CX.nmd(XX);
-     var fX = "__lodash_hash_undefined__",
-       aX = 9007199254740991,
-       nX = "[object Arguments]",
-       AX = "[object Boolean]",
-       oX = "[object Date]",
-       iX = "[object Function]",
-       LX = "[object GeneratorFunction]",
-       cX = "[object Map]",
-       dX = "[object Number]",
-       hX = "[object Object]",
-       PX = "[object Promise]",
-       GX = "[object RegExp]",
- ... (41 more removed lines; see GitHub link above)
+     const LD = new Map([...PD].map((CC => {
+       const DC = Object.keys(AD).filter((DC => DC.startsWith(CC) && /^[A-Z]/.test(DC.slice(CC.length))));
+       return [CC, DC]
+     })));
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1087-L1090` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L148-L149) · [Before (L1087-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1087-L1090)

```diff
-       var RX = !1;
-       if (null != XX && "function" != typeof XX.toString) try {
-         RX = !!(XX + "")
-       } catch (CX) {}
+       const DC = KD.get(CC);
+       if (void 0 === DC) throw new Error(`Invalid sound name ${CC} (not in any sound group)`);
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1095-L1166` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L154) · [Before (L1095-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1095-L1166)

```diff
-       var RX = -1,
-         CX = Array(XX.size);
-       return XX.forEach((function(XX, fX) {
-         CX[++RX] = [fX, XX]
-       })), CX
-     }
- 
-     function HX(XX, RX) {
-       return function(CX) {
-         return XX(RX(CX))
-       }
-     }
- 
-     function sX(XX) {
-       var RX = -1,
-         CX = Array(XX.size);
- ... (56 more removed lines; see GitHub link above)
+       return vD(CC).group
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1170-L1175` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L158) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1170-L1175)

```diff
-       var RX = -1,
-         CX = XX ? XX.length : 0;
-       for (this.clear(); ++RX < CX;) {
-         var fX = XX[RX];
-         this.set(fX[0], fX[1])
-       }
+       return vD(CC).file
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1179-L1201` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L162) · [Before (L1179-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1179-L1201)

```diff
-       this.__data__ = new BR(XX)
-     }
- 
-     function UR(XX, RX) {
-       var CX = sR(XX) || function(XX) {
-           return function(XX) {
-             return function(XX) {
-               return !!XX && "object" == typeof XX
-             }(XX) && OR(XX)
-           }(XX) && RR.call(XX, "callee") && (!LR.call(XX, "callee") || CR.call(XX) == nX)
-         }(XX) ? function(XX, RX) {
-           for (var CX = -1, fX = Array(XX); ++CX < XX;) fX[CX] = RX(CX);
-           return fX
-         }(XX.length, String) : [],
-         fX = CX.length,
-         aX = !!fX;
- ... (7 more removed lines; see GitHub link above)
+       return KD.has(CC)
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1205-L1320` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L166) · [Before (L1205-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1205-L1320)

```diff
-       for (var CX = XX.length; CX--;)
-         if (HR(XX[CX][0], RX)) return CX;
-       return -1
-     }
- 
-     function yR(XX, RX, CX, fX, aX, PX, QX) {
-       var UX;
-       if (fX && (UX = PX ? fX(XX, aX, PX, QX) : fX(XX)), void 0 !== UX) return UX;
-       if (!tR(XX)) return XX;
-       var FX = sR(XX);
-       if (FX) {
-         if (UX = function(XX) {
-             var RX = XX.length,
-               CX = XX.constructor(RX);
-             RX && "string" == typeof XX[0] && RR.call(XX, "index") && (CX.index = XX.index, CX.input = XX.input);
-             return CX
- ... (100 more removed lines; see GitHub link above)
+       return QD(CC).includes(DC)
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1324-L1423` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L170-L171) · [Before (L1324-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1324-L1423)

```diff
-       var RX = new XX.constructor(XX.byteLength);
-       return new AR(RX).set(new AR(XX)), RX
-     }
- 
-     function vR(XX, RX, CX, fX) {
-       CX || (CX = {});
-       for (var aX = -1, nX = RX.length; ++aX < nX;) {
-         var AX = RX[aX],
-           oX = fX ? fX(CX[AX], XX[AX], AX, CX, XX) : void 0;
-         FR(CX, AX, void 0 === oX ? XX[AX] : oX)
-       }
-       return CX
-     }
- 
-     function KR(XX, RX) {
-       var CX = XX.__data__;
- ... (84 more removed lines; see GitHub link above)
+       if (!(CC in AD)) throw new Error(`Invalid sound group ${CC}`);
+       return Object.keys(AD[CC].sounds)
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1427-L1428` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L176-L177) · [Before (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1427-L1428)

```diff
-       var RX = XX && XX.constructor;
-       return XX === ("function" == typeof RX && RX.prototype || EX)
+       let DC = rD.get(CC);
+       return void 0 === DC && (DC = [...KD.keys()].filter((DC => DC.startsWith(CC))), rD.set(CC, DC)), DC
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1432-L1459` → after: `L183-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L183-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L183-L191) · [Before (L1432-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1432-L1459)

```diff
-       if (null != XX) {
-         try {
-           return XR.call(XX)
-         } catch (RX) {}
-         try {
-           return XX + ""
-         } catch (RX) {}
-       }
-       return ""
-     }
- 
-     function HR(XX, RX) {
-       return XX === RX || XX !== XX && RX !== RX
-     }(GR && YR(new GR(new ArrayBuffer(1))) != uX || NR && YR(new NR) != cX || eR && YR(eR.resolve()) != PX || bR && YR(new bR) != NX || QR && YR(new QR) != QX) && (YR = function(XX) {
-       var RX = CR.call(XX),
-         CX = RX == hX ? XX.constructor : void 0,
- ... (12 more removed lines; see GitHub link above)
+       const DC = yD(CC),
+         lC = DC[Math.floor(Math.random() * DC.length)];
+       if (DC.length > 1) {
+         const DC = function(CC, DC) {
+           const lC = `${DC}\n${CC}`;
+           let oC = XD.get(lC);
+           return void 0 === oC && (oC = yD(CC).filter((CC => KD.get(CC).group === DC)), XD.set(lC, oC)), oC
+         }(CC, KD.get(lC).group);
+         DC.length > 1 ? iD.set(lC, DC) : iD.delete(lC)
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1524-L1604` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L197) · [Before (L1524-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1524-L1604)

```diff
-       for (var RX, CX, aX = 0, nX = XX.length, AX = 0; AX < XX.length;) {
-         for (RX = XX[AX], CX = 0; AX < nX && XX[AX] === RX;) ++AX, ++CX;
-         aX += fX.log2(CX) / 7 | 0, aX += fX.log2(RX >>> 0) / 7 | 0, aX += 2
-       }
-       return aX
-     }
-     RX.size = aX, RX.encode = function(XX, RX) {
-       RX || (RX = new Uint8Array(aX(XX)));
-       for (var CX, fX, nX = 0, AX = RX.length, oX = 0; oX < XX.length;) {
-         for (CX = XX[oX], fX = 0; oX < XX.length && XX[oX] === CX;) ++oX, ++fX;
-         for (; nX < AX && fX >= 128;) RX[nX++] = 128 + (127 & fX), fX >>>= 7;
-         if (nX >= AX) throw new Error("RLE buffer overflow");
-         for (RX[nX++] = fX, CX >>>= 0; nX < AX && CX >= 128;) RX[nX++] = 128 + (127 & CX), CX >>>= 7;
-         if (nX >= AX) throw new Error("RLE buffer overflow");
-         RX[nX++] = CX
-       }
- ... (65 more removed lines; see GitHub link above)
+       return iD.get(CC)
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1607` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L200) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1607)

```diff
-   38657: (XX, RX, CX) => {
+   38488: (CC, DC, lC) => {
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1609-L1610` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L202-L203) · [Before (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1609-L1610)

```diff
-       Color3: () => fX.b,
-       d: () => fX.d
+       c: () => oC,
+       g: () => PC
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L1612-L1782` → after: `L205-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/261.js#L205-L218) · [Before (L1612-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/261.js#L1612-L1782)

```diff
-     var fX = CX(38664);
-     (0, fX.h)()
-   },
-   39261: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => aX
-     });
-     var fX = CX(39263);
-     class aX {
-       static GetPlanes(XX) {
-         const RX = [];
-         for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
-         return aX.GetPlanesToRef(XX, RX), RX
-       }
-       static GetNearPlaneToRef(XX, RX) {
-         const CX = XX.m;
- ... (155 more removed lines; see GitHub link above)
+     const oC = "__default",
+       aC = ["end", "stop", "playerror"];
+ 
+     function PC(CC, DC) {
+       const lC = () => {
+         if (function(CC) {
+             return "loaded" === CC.state() && !CC.playing() && !CC._playLock
+           }(CC)) {
+           for (const DC of aC) CC.off(DC, lC);
+           CC.unload(), null === DC || void 0 === DC || DC()
+         }
+       };
+       for (const oC of aC) CC.on(oC, lC);
+       lC()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L2)

```diff
- export const ids = [262, 268, 273];
+ export const ids = [262];
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   42208: (XX, RX, CX) => {
+   41208: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L6-L7)

```diff
-       c: () => AX,
-       d: () => oX
+       e: () => KC,
+       g: () => PC
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L12` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L9-L18) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L9-L12)

```diff
-     var fX = CX(40278),
-       aX = CX(41994),
-       nX = CX(42181),
-       AX = {};
+     var oC = lC(3009);
+     let aC = null;
+ 
+     function PC(CC) {
+       return null !== aC && CC === aC
+     }
+ 
+     function AC() {
+       this.ZN = !1, this.stopPropagation = !1, this.FN = !1, this.disabled = !1
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L14-L24` → after: `L20-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L20-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L20-L50) · [Before (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L14-L24)

```diff
-       constructor(XX) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = XX, this.checkInputs = () => {}
-       }
-       add(XX) {
-         const RX = XX.getSimpleName();
-         this.attached[RX] ? fX.e.Warn("camera input of type " + RX + " already exists on camera") : (this.attached[RX] = XX, XX.camera = this.camera, XX.checkInputs && (this.checkInputs = this._addCheckInputs(XX.checkInputs.bind(XX))), this.attachedToElement && XX.attachControl(t … [truncated]
-       }
-       remove(XX) {
-         for (const RX in this.attached) {
-           const CX = this.attached[RX];
-           if (CX === XX) return CX.detachControl(), CX.camera = null, delete this.attached[RX], void this.rebuildInputCheck()
+       constructor(CC, DC) {
+         this.version = "0.7.0";
+         var lC = Object.assign({}, new AC, DC || {});
+         this.element = CC || document, this.ZN = !!lC.ZN, this.stopPropagation = !!lC.stopPropagation, this.FN = !!lC.FN, this.disabled = !!lC.disabled, this.filterEvents = (CC, DC) => !0, this.ignoreEvent = CC => !1, this.down = new oC.EventEmitter, this.up = new oC.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           OlC: 0,
+           VlC: 0,
+           HlC: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? vC(this) : document.addEventListener("DOMContentLoaded", (CC => {
+           vC(this)
+         }), {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L27-L36` → after: `L53-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L53-L58) · [Before (L27-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L27-L36)

```diff
-       removeByType(XX) {
-         for (const RX in this.attached) {
-           const CX = this.attached[RX];
-           CX.getClassName() === XX && (CX.detachControl(), CX.camera = null, delete this.attached[RX], this.rebuildInputCheck())
-         }
-       }
-       _addCheckInputs(XX) {
-         const RX = this.checkInputs;
-         return () => {
-           RX(), XX()
+       getBindings() {
+         var CC = {};
+         for (var DC in this._keyBindmap) {
+           this._keyBindmap[DC].forEach((lC => {
+             CC[lC] = CC[lC] || [], CC[lC].push(DC)
+           }))
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L39-L40` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L62-L63) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L39-L40)

```diff
-       attachInput(XX) {
-         this.attachedToElement && XX.attachControl(this.noPreventDefault)
+       jc() {
+         LC(this.mN), LC(this.pressCount), LC(this.releaseCount)
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L42-L47` → after: `L65-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L65-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L65-L96) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L42-L47)

```diff
-       attachElement() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           XX = !nX.c.ForceAttachControlToAlwaysPreventDefault && XX, this.attachedToElement = !0, this.noPreventDefault = XX;
-           for (const RX in this.attached) this.attached[RX].attachControl(XX)
-         }
+     }
+ 
+     function LC(CC) {
+       for (var DC in CC) CC[DC] = 0
+     }
+ 
+     function vC(CC) {
+       window.addEventListener("keydown", yC.bind(null, CC, !0), !1), window.addEventListener("keyup", yC.bind(null, CC, !1), !1);
+       var DC = {
+         passive: !0
+       };
+       CC.element.addEventListener("touchstart", kC.bind(void 0, CC), {
+         passive: !1
+       }), CC.element.addEventListener("touchend", rC.bind(void 0, CC), DC), CC.element.addEventListener("mousedown", iC.bind(null, CC, !0), DC), window.document.addEventListener("mouseup", iC.bind(null, CC, !1), DC), CC.element.addEventListener("touchmove", XC.bind(null, CC), DC) … [truncated]
+     }
+     var bC = 0,
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L49-L52` → after: `L98-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L98-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L98-L108) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L49-L52)

```diff
-       detachElement() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const RX in this.attached) this.attached[RX].detachControl(), XX && (this.attached[RX].camera = null);
-         this.attachedToElement = !1
+     }
+ 
+     function rC(CC, DC) {
+       for (var lC = DC.changedTouches, oC = 0; oC < lC.length; ++oC) lC[oC].identifier === hC && (hC = null)
+     }
+ 
+     function yC(CC, DC, lC) {
+       if (!CC.ignoreEvent(lC)) try {
+         uC(CC, lC), DC && lC.isTrusted && !lC.repeat && CC._keyStates[lC.code] && jC(CC, lC.code)
+       } finally {
+         SC(lC.code, DC, CC, lC)
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L54-L59` → after: `L110-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L110-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L110-L126) · [Before (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L54-L59)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const XX in this.attached) {
-           const RX = this.attached[XX];
-           RX.checkInputs && (this.checkInputs = this._addCheckInputs(RX.checkInputs.bind(RX)))
-         }
+     }
+ 
+     function iC(CC, DC, lC) {
+       if (!CC.ignoreEvent(lC)) try {
+         uC(CC, lC)
+       } finally {
+         ! function(CC, DC, lC) {
+           if ("pointerId" in lC)
+             if (DC) {
+               if (null !== CC._touches.currID) return;
+               CC._touches.currID = lC.pointerId
+             } else {
+               if (CC._touches.currID !== lC.pointerId) return;
+               CC._touches.currID = null
+             } var oC = "button" in lC ? lC.button + 1 : 1;
+           SC("Mouse" + oC, DC, CC, lC)
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L61-L62` → after: `L128-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L128-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L128-L143) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+     }
+ 
+     function XC(CC, DC) {
+       var lC = DC.movementX || DC.mozMovementX || 0,
+         oC = DC.movementY || DC.mozMovementY || 0;
+       if (DC.touches && 0 === (lC | oC)) {
+         var aC = function(CC) {
+           QC(CC);
+           for (let DC = 0; DC < CC.changedTouches.length; ++DC)
+             if (CC.changedTouches[DC].identifier == hC) {
+               const lC = CC.changedTouches[DC],
+                 oC = [lC.clientX - bC, lC.clientY - cC];
+               return bC = lC.clientX, cC = lC.clientY, oC
+             } return console.error(`Did not find touch id ${hC}`), [0, 0]
+         }(DC);
+         lC = aC[0], oC = aC[1]
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L64-L69` → after: `L145-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L145-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L145-L188) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L64-L69)

```diff
-       serialize(XX) {
-         const RX = {};
-         for (const CX in this.attached) {
-           const XX = this.attached[CX],
-             fX = aX.d.Serialize(XX);
-           RX[XX.getClassName()] = fX
+       CC.mN.dx += lC, CC.mN.dy += oC
+     }
+ 
+     function RC(CC, DC) {
+       uC(CC, DC);
+       var lC = 1;
+       switch (DC.deltaMode) {
+         case 0:
+           lC = 1;
+           break;
+         case 1:
+           lC = 12;
+           break;
+         case 2:
+           lC = CC.element.clientHeight || window.innerHeight
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L71-L93` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L190-L193) · [Before (L71-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L71-L93)

```diff
-         XX.inputsmgr = RX
-       }
-       parse(XX) {
-         const RX = XX.inputsmgr;
-         if (RX) {
-           this.clear();
-           for (const XX in RX) {
-             const CX = AX[XX];
-             if (CX) {
-               const fX = RX[XX],
-                 nX = aX.d.Parse((() => new CX), fX, null);
-               this.add(nX)
-             }
-           }
-         } else
-           for (const CX in this.attached) {
- ... (7 more removed lines; see GitHub link above)
+       }() && (clearTimeout(CC._blurRelease), CC._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var DC in CC._modifiersHeldThroughBlur = {}, CC._keyStates) CC._keyStates[DC] && !/^Mouse\d/.test(DC) && jC(CC, DC)
+       }), 0))
```

#### 14. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L193-L194` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L196-L199) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L193-L194)

```diff
-     function hX() {
-       dX || (dX = !0, iX.e.AddNodeConstructor("Light_Type_3", ((XX, RX) => () => new cX(XX, nX.r.Zero(), RX))), (0, LX.f)("BABYLON.HemisphericLight", cX))
+     function uC(CC, DC) {
+       var lC = CC._modifiersHeldThroughBlur;
+       if (lC && DC.isTrusted && document.hasFocus())
+         for (var oC in lC) delete lC[oC], CC._keyStates[oC] && oC !== DC.code && (nC(DC, oC) || jC(CC, oC))
```

#### 15. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L196-L246` → after: `L201-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L201-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L201-L213) · [Before (L196-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L196-L246)

```diff
-   },
-   38657: (XX, RX, CX) => {
-     CX.d(RX, {
-       Color3: () => fX.b,
-       d: () => fX.d
-     });
-     var fX = CX(38664);
-     (0, fX.h)()
-   },
-   39261: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => aX
-     });
-     var fX = CX(39263);
-     class aX {
-       static GetPlanes(XX) {
- ... (35 more removed lines; see GitHub link above)
+ 
+     function jC(CC, DC) {
+       const lC = {
+           code: DC,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         oC = aC;
+       aC = lC;
+       try {
+         SC(DC, !1, CC, lC)
+       } finally {
+         aC = oC
```

#### 16. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L249-L331` → after: `L216-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L216-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L216-L237) · [Before (L249-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L249-L331)

```diff
-   },
-   39263: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => aX
-     });
-     var fX = CX(38547);
-     class aX {
-       constructor(XX, RX, CX, aX) {
-         this.normal = new fX.r(XX, RX, CX), this.d = aX
-       }
-       CaX() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new aX(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+ 
+     function SC(CC, DC, lC, oC) {
+       var aC = lC._keyBindmap[CC];
+       aC && (BC(lC._keyStates[CC], DC) && (lC._keyStates[CC] = DC, aC.forEach((CC => {
+         (!lC.filterEvents || lC.filterEvents(oC, CC)) && function(CC, DC, lC, oC) {
+           var aC = DC ? lC.pressCount : lC.releaseCount;
+           aC[CC] = (aC[CC] || 0) + 1;
+           var PC = lC._bindPressCount[CC] || 0;
+           (PC += DC ? 1 : -1) < 0 && (PC = 0);
+           lC._bindPressCount[CC] = PC;
+           var AC = lC.state[CC];
+           if (BC(AC, PC)) {
+             lC.state[CC] = PC > 0;
+             var KC = DC ? lC.down : lC.up;
+             lC.disabled || KC.emit(CC, oC)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L348` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L240) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L348)

```diff
-   39618: (XX, RX, CX) => {
+   38794: (CC, DC, lC) => {
```

#### 18. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L350` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L242-L243) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L350)

```diff
-       d: () => fX
+       d: () => rC,
+       e: () => yC
```

#### 19. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L352-L363` → after: `L245-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L245-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L245-L261) · [Before (L352-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L352-L363)

```diff
-     class fX {
-       constructor(XX, RX, CX, fX) {
-         this.x = XX, this.y = RX, this.width = CX, this.height = fX
-       }
-       toGlobal(XX, RX) {
-         return new fX(this.x * XX, this.y * RX, this.width * XX, this.height * RX)
-       }
-       toGlobalToRef(XX, RX, CX) {
-         return CX.x = this.x * XX, CX.y = this.y * RX, CX.width = this.width * XX, CX.height = this.height * RX, this
-       }
-       clone() {
-         return new fX(this.x, this.y, this.width, this.height)
+     var oC = lC(81),
+       aC = lC(1692),
+       PC = lC(2256),
+       AC = lC(38785),
+       KC = lC(702),
+       LC = lC(1214),
+       vC = lC.n(LC),
+       bC = lC(1431);
+     const cC = [hC()];
+ 
+     function hC() {
+       return {
+         source: null,
+         direction: null,
+         hG: null,
+         timeout: void 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L378-L427` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L266) · [Before (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L378-L427)

```diff
-       let RX = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const CX = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         nX = [],
-         iX = XX.width || XX.size || 1,
-         LX = XX.height || XX.size || 1,
-         cX = XX.depth || XX.size || 1,
-         dX = XX.wrap || !1;
-       let hX = void 0 === XX.topBaseAt ? 1 : XX.topBaseAt,
-         PX = void 0 === XX.bottomBaseAt ? 0 : XX.bottomBaseAt;
-       hX = (hX + 4) % 4, PX = (PX + 4) % 4;
-       let GX = [2, 0, 3, 1][hX],
-         NX = [2, 0, 1, 3][PX],
-         eX = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (dX) {
-         RX = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], eX = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let XX = [
- ... (34 more removed lines; see GitHub link above)
+       return cC.find((DC => null !== DC.source && DC.source === CC))
```

#### 21. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L431-L435` → after: `L270-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L270-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L270-L327) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L431-L435)

```diff
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const fX = new nX.e(XX, CX);
-       RX.sideOrientation = nX.e._GetDefaultSideOrientation(RX.sideOrientation), fX._originalBuilderSideOrientation = RX.sideOrientation;
-       return iX(RX).applyToMesh(fX, RX.updatable), fX
+       clearTimeout(CC.timeout), CC.source = null, CC.direction = null, CC.writtenAngle = null, CC.hG && (CC.hG.style.rotate = "")
+     }
+     const rC = (0, oC.memo)((function() {
+       const [, CC] = (0, oC.useReducer)((CC => CC + 1), 0);
+       return (0, aC.h)("damagedByOtherPlayer", (DC => {
+         let {
+           ro: lC,
+           direction: oC
+         } = DC;
+         const aC = lC || "nonDirectional",
+           PC = function(CC) {
+             var DC;
+             const lC = null !== (DC = kC(CC)) && void 0 !== DC ? DC : cC.find((CC => null === CC.source));
+             if (lC) return lC;
+             const oC = {
+               source: null,
+ ... (42 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L446` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L330) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L446)

```diff
-   42433: (XX, RX, CX) => {
+   38802: (CC, DC, lC) => {
```

#### 23. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L448` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L332-L333) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L448)

```diff
-       d: () => dX
+       d: () => BC,
+       g: () => jC
```

#### 24. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L450-L455` → after: `L335-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L335-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L335-L362) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L450-L455)

```diff
-     var fX = CX(38547),
-       aX = CX(42381),
-       nX = CX(42393),
-       AX = CX(42438),
-       oX = CX(42111),
-       iX = CX(40278);
+     var oC = lC(81),
+       aC = lC(22),
+       PC = lC(38785),
+       AC = lC(38804),
+       KC = lC(38529),
+       LC = lC(38660),
+       vC = lC(2215),
+       bC = lC(2256),
+       cC = lC(1431);
+     const hC = 20 * Math.PI / 180,
+       kC = new Map,
+       QC = 25 * Math.PI / 180,
+       rC = Array.from({
+         length: 6
+       }, (() => ({
+         kind: null,
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L458-L486` → after: `L365-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L365-L379) · [Before (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L458-L486)

```diff
-       const RX = [],
-         CX = [],
-         fX = XX.lines,
-         aX = XX.colors,
-         AX = [];
-       let oX = 0;
-       for (let nX = 0; nX < fX.length; nX++) {
-         const XX = fX[nX];
-         for (let fX = 0; fX < XX.length; fX++) {
-           const {
-             x: iX,
-             y: LX,
-             z: cX
-           } = XX[fX];
-           if (CX.push(iX, LX, cX), aX) {
-             const XX = aX[nX],
- ... (13 more removed lines; see GitHub link above)
+       const DC = "combat" === CC.kind || "explosion" === CC.kind,
+         lC = null !== iC && null !== CC.writtenAngle && function(CC, DC, lC, oC) {
+           const aC = DC.width / 3.8,
+             PC = (oC ? .7 : .35) * aC + 1,
+             AC = (oC ? .175 : .1) * aC + 1,
+             KC = DC.width / 2 - AC,
+             LC = Math.sin(CC),
+             vC = Math.cos(CC),
+             bC = DC.left + DC.width / 2 + LC * KC,
+             cC = DC.top + DC.height / 2 - vC * KC,
+             hC = Math.abs(vC) * PC + Math.abs(LC) * AC,
+             kC = Math.abs(LC) * PC + Math.abs(vC) * AC;
+           return lC.some((CC => bC + hC > CC.left - RC && bC - hC < CC.right + RC && cC + kC > CC.top - RC && cC - kC < CC.bottom + RC))
+         }(CC.writtenAngle, iC, XC, DC);
+       lC !== CC.away && CC.hG && (CC.away = lC, CC.hG.classList.toggle("SoundCueAway", lC))
```

#### 26. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L490-L507` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L384-L385) · [Before (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L490-L507)

```diff
-       const RX = XX.dashSize || 3,
-         CX = XX.gapSize || 1,
-         aX = XX.dashNb || 200,
-         AX = XX.points,
-         oX = [],
-         iX = [],
-         LX = fX.r.Zero();
-       let cX, dX, hX, PX = 0,
-         GX = 0;
-       for (hX = 0; hX < AX.length - 1; hX++) AX[hX + 1].subtractToRef(AX[hX], LX), PX += LX.length();
-       const NX = PX / aX,
-         eX = RX * NX / (RX + CX);
-       for (hX = 0; hX < AX.length - 1; hX++) {
-         AX[hX + 1].subtractToRef(AX[hX], LX), cX = Math.floor(LX.length() / NX), LX.normalize();
-         for (let XX = 0; XX < cX; XX++) dX = NX * XX, oX.push(AX[hX].x + dX * LX.x, AX[hX].y + dX * LX.y, AX[hX].z + dX * LX.z), oX.push(AX[hX].x + (dX + eX) * LX.x, AX[hX].y + (dX + eX) * LX.y, AX[hX].z + (dX + eX) * LX.z), iX.push(GX, GX + 1), GX += 2
-       }
- ... (2 more removed lines; see GitHub link above)
+       var DC;
+       clearTimeout(CC.timeout), null === (DC = CC.fade) || void 0 === DC || DC.cancel(), CC.fade = null, CC.kind = null, CC.writtenAngle = null, CC.away = !1, CC.hG && (CC.hG.className = "SoundCue SoundCueIdle", CC.hG.style.rotate = "")
```

#### 27. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L511-L529` → after: `L389-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L389-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L389-L411) · [Before (L511-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L511-L529)

```diff
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const fX = RX.instance,
-         aX = RX.lines,
-         nX = RX.colors;
-       if (fX) {
-         const XX = fX.getVerticesData(oX.i.PositionKind);
-         let RX, CX;
-         nX && (RX = fX.getVerticesData(oX.i.ColorKind));
-         let AX = 0,
-           iX = 0;
-         for (let fX = 0; fX < aX.length; fX++) {
-           const oX = aX[fX];
-           for (let aX = 0; aX < oX.length; aX++) XX[AX] = oX[aX].x, XX[AX + 1] = oX[aX].y, XX[AX + 2] = oX[aX].z, nX && RX && (CX = nX[fX], RX[iX] = CX[aX].r, RX[iX + 1] = CX[aX].g, RX[iX + 2] = CX[aX].b, RX[iX + 3] = CX[aX].a, iX += 4), AX += 3
-         }
-         return fX.updateVerticesData(oX.i.PositionKind, XX, !1, !1), nX && RX && fX.updateVerticesData(oX.i.ColorKind, RX, !1, !1), fX.refreshBoundingInfo(), fX
-       }
- ... (3 more removed lines; see GitHub link above)
+       var lC, oC, aC;
+       const PC = performance.now();
+       if (Math.abs((0, AC.y)(xC, DC)) < hC || PC - (null !== (lC = kC.get(CC)) && void 0 !== lC ? lC : -1 / 0) < 250) return;
+       kC.set(CC, PC), null === (oC = yC) || void 0 === oC || oC();
+       const KC = function(CC, DC) {
+           const lC = rC.find((lC => lC.kind === CC && Math.abs((0, AC.y)(lC.direction, DC)) < QC));
+           if (lC) return lC;
+           return rC.find((CC => null === CC.kind)) || rC.reduce(((CC, DC) => DC.shownAt < CC.shownAt ? DC : CC))
+         }(CC, DC),
+         LC = KC.hG;
+       LC && (clearTimeout(KC.timeout), null === (aC = KC.fade) || void 0 === aC || aC.cancel(), KC.kind = CC, KC.direction = DC, KC.shownAt = PC, LC.className = `SoundCue SoundCue-${CC}`, KC.away = !1, uC(KC, xC), EC(KC), KC.fade = LC.animate([{
+         opacity: 1
+       }, {
+         opacity: 1,
+         offset: .5
+       }, {
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L533-L542` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L415-L416) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L533-L542)

```diff
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const fX = RX.colors ? [RX.colors] : null;
-       return dX(XX, {
-         lines: [RX.points],
-         updatable: RX.updatable,
-         instance: RX.instance,
-         colors: fX,
-         useVertexAlpha: RX.useVertexAlpha,
-         material: RX.material
-       }, CX)
+       const lC = CC.direction - DC;
+       lC !== CC.writtenAngle && CC.hG && (CC.writtenAngle = lC, CC.hG.style.rotate = `${lC}rad`, EC(CC))
```

#### 29. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L545-L568` → after: `L419-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L419-L421) · [Before (L545-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L545-L568)

```diff
-     function PX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const nX = RX.points,
-         oX = RX.instance,
-         LX = RX.gapSize || 1,
-         dX = RX.dashSize || 3;
-       if (oX) {
-         const XX = XX => {
-           const RX = fX.r.Zero(),
-             CX = XX.length / 6;
-           let aX, AX, iX, LX, cX = 0,
-             dX = 0;
-           for (iX = 0; iX < nX.length - 1; iX++) nX[iX + 1].subtractToRef(nX[iX], RX), cX += RX.length();
-           const hX = cX / CX,
-             PX = oX._creationDataStorage.dashSize,
-             GX = PX * hX / (PX + oX._creationDataStorage.gapSize);
- ... (8 more removed lines; see GitHub link above)
+     function jC(CC) {
+       xC = CC;
+       for (const DC of rC) null !== DC.kind && uC(DC, CC)
```

#### 30. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L570-L586` → after: `L423-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L423-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L423-L478) · [Before (L570-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L570-L586)

```diff
-     let GX = !1;
-     GX || (GX = !0, nX.b.CreateLineSystem = LX, nX.b.CreateDashedLines = cX, aX.e.CreateLines = function(XX, RX) {
-       return hX(XX, {
-         points: RX,
-         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     }, aX.e.CreateDashedLines = function(XX, RX, CX, fX, aX) {
-       return PX(XX, {
-         points: RX,
-         dashSize: CX,
-         gapSize: fX,
-         dashNb: aX,
-         updatable: arguments.length > 6 ? arguments[6] : void 0,
-         instance: arguments.length > 7 ? arguments[7] : void 0
-       }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
- ... (1 more removed lines; see GitHub link above)
+     const SC = (0, oC.memo)((function() {
+         const CC = (0, oC.useRef)(null);
+         return (0, oC.useEffect)((() => {
+           const DC = CC.current,
+             lC = () => {
+               const {
+                 anywhere: CC,
+                 boxes: lC
+               } = (0, LC.d)();
+               DC.classList.toggle("SoundDirectionsHidden", CC), iC = DC.getBoundingClientRect(), XC = lC;
+               for (const DC of rC) EC(DC)
+             };
+           let oC = 0;
+           const aC = () => {
+             cancelAnimationFrame(oC), oC = requestAnimationFrame((() => {
+               oC = requestAnimationFrame(lC)
+ ... (40 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L588` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L480) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L588)

```diff
-   42438: (XX, RX, CX) => {
+   38660: (CC, DC, lC) => {
```

#### 32. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L590-L591` → after: `L482-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L482-L484) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L590-L591)

```diff
-       b: () => hX,
-       e: () => NX
+       d: () => LC,
+       f: () => KC,
+       h: () => vC
```

#### 33. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L593-L609` → after: `L486-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L486-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L486-L497) · [Before (L593-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L593-L609)

```diff
-     var fX, aX, nX = CX(38664),
-       AX = CX(42111),
-       oX = CX(42381),
-       iX = CX(42441),
-       LX = CX(42258),
-       cX = CX(42445),
-       dX = CX(41861);
-     class hX extends oX.e {
-       _isShaderMaterial(XX) {
-         return !!XX && "ShaderMaterial" === XX.getClassName()
-       }
-       constructor(XX) {
-         let RX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           fX = arguments.length > 5 ? arguments[5] : void 0,
-           aX = arguments.length > 6 ? arguments[6] : void 0,
-           oX = arguments.length > 7 ? arguments[7] : void 0;
- ... (1 more removed lines; see GitHub link above)
+     var oC = lC(81);
+     const aC = new Set,
+       PC = new Set;
+ 
+     function AC() {
+       for (const CC of PC) CC()
+     }
+ 
+     function KC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, oC.useEffect)((() => CC ? function() {
```

#### 34. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L611-L616` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L499) · [Before (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L611-L616)

```diff
-           attributes: [AX.i.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
```

#### 35. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L618-L673` → after: `L501-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L501-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L501-L502) · [Before (L618-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L618-L673)

```diff
-         if (this.useVertexAlpha ? iX.defines.push("#define VERTEXALPHA") : iX.needAlphaBlending = !1, this.useVertexColor ? (iX.defines.push("#define VERTEXCOLOR"), iX.attributes.push(AX.i.ColorKind)) : (iX.uniforms.push("color"), this._color4 = new nX.d), oX) this.material = oX;
-         else {
-           this.Bx().gG().isWebGPU && !hX.ForceGLSL && (this._shaderLanguage = 1), iX.shaderLanguage = this._shaderLanguage, iX.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([CX.e(663).then((() => CX(54955))), CX.e(669).then((() => CX(54959)))]) : await Promise.all([CX.e(645).then((() => CX(54965))), CX.e(651).then((() => CX(54967)))])
-           };
-           const XX = new cX.r("colorShader", this.Bx(), "color", iX, !1);
-           XX.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(XX)
-         }
-       }
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(XX) {
- ... (40 more removed lines; see GitHub link above)
+         return aC.add(CC), AC(), () => {
+           aC.delete(CC) && AC()
```

#### 36. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L675-L681` → after: `L504-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L504-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L504-L512) · [Before (L675-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L675-L681)

```diff
-         return new hX(XX, this.Bx(), RX, this, CX)
-       }
-       createInstance(XX) {
-         const RX = new PX(XX, this);
-         if (this.zk) {
-           RX.zk = {};
-           for (const XX in this.zk) RX.zk[XX] = this.zk[XX]
+       }(DC) : void 0), [CC, DC]), (0, oC.useEffect)((() => {
+         CC && AC()
+       }), [CC, lC])
+     }
+ 
+     function LC() {
+       const CC = [];
+       for (const {
+           element: lC
```

#### 37. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L683-L686` → after: `L514-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L514-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L514-L521) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L683-L686)

```diff
-         return RX
-       }
-       serialize(XX) {
-         super.serialize(XX), XX.color = this.color.CaX(), XX.alpha = this.alpha
+         of aC) {
+         var DC;
+         if (null === lC) return {
+           anywhere: !0,
+           boxes: []
+         };
+         const oC = null === (DC = lC.current) || void 0 === DC ? void 0 : DC.getBoundingClientRect();
+         oC && oC.width > 0 && CC.push(oC)
```

#### 38. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L688-L690` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L523-L525) · [Before (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L688-L690)

```diff
-       static Parse(XX, RX) {
-         const CX = new hX(XX.name, RX);
-         return CX.color = nX.b.FromArray(XX.color), CX.alpha = XX.alpha, CX
+       return {
+         anywhere: !1,
+         boxes: CC
```

#### 39. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L693-L699` → after: `L528-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L528-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L528-L531) · [Before (L693-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L693-L699)

```diff
-     hX.ForceGLSL = !1;
-     class PX extends iX.b {
-       constructor(XX, RX) {
-         super(XX, RX), this.intersectionThreshold = RX.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
+ 
+     function vC(CC) {
+       return PC.add(CC), () => {
+         PC.delete(CC)
```

#### 40. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L705-L706` → after: `L543-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L543-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L543-L548) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L705-L706)

```diff
-       GX || (GX = !0, oX.e._LinesMeshParser = (XX, RX) => hX.Parse(XX, RX))
-     }(fX = hX.prototype).enableEdgesRendering ?? (fX.enableEdgesRendering = (0, dX.g)("LinesMesh", "enableEdgesRendering")), (aX = PX.prototype).enableEdgesRendering ?? (aX.enableEdgesRendering = (0, dX.g)("InstancedLinesMesh", "enableEdgesRendering"))
+       return oC
+     }
+ 
+     function PC(CC) {
+       return oC !== CC && (oC = CC, !0)
+     }
```

#### 41. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L708-L710` → after: `L550-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L550-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L550-L552) · [Before (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L708-L710)

```diff
-   40274: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => nX
+   43177: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       startPadGameplay: () => xC
```

#### 42. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L712-L745` → after: `L554-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L554-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L554-L612) · [Before (L712-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L712-L745)

```diff
-     var fX = CX(40278);
-     const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
-       ...XX
-     } : null : XX.clone(RX) : null;
-     class nX {
-       static DeepCopy(XX, RX, CX, nX) {
-         let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const oX = function(XX) {
-           const RX = [];
-           do {
-             const CX = Object.getOwnPropertyNames(XX);
-             for (const XX of CX) - 1 === RX.indexOf(XX) && RX.push(XX)
-           } while (XX = Object.getPrototypeOf(XX));
-           return RX
-         }(XX);
-         for (const LX of oX) {
- ... (18 more removed lines; see GitHub link above)
+     lC(43067);
+     var oC = lC(43072),
+       aC = lC(2656),
+       PC = lC(22),
+       AC = lC(41175),
+       KC = lC(2536),
+       LC = lC(41202),
+       vC = lC(29),
+       bC = lC(2551),
+       cC = lC(40506),
+       hC = lC(10238),
+       kC = lC(43075);
+     const QC = {
+       yawRadPerSec: 0,
+       pitchRadPerSec: 0
+     };
+ ... (43 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L751-L757` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L726) · [Before (L751-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L751-L757)

```diff
-   39424: (XX, RX, CX) => {
-     function fX() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
-         const RX = 16 * Math.random() | 0;
-         return ("x" === XX ? RX : 3 & RX | 8).toString(16)
-       }))
-     }
+   38804: (CC, DC, lC) => {
```

#### 44. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L759-L760` → after: `L728-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L728-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L728-L791) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L759-L760)

```diff
-       e: () => fX
-     })
+       B: () => bC,
+       c: () => oC,
+       f: () => kC,
+       i: () => hC,
+       j: () => AC,
+       m: () => rC,
+       n: () => cC,
+       o: () => LC,
+       s: () => yC,
+       v: () => vC,
+       y: () => KC
+     });
+     const oC = Math.PI / 2 - .001,
+       aC = 2 * Math.PI,
+       PC = 1e-9;
+ 
+ ... (48 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L762` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L793) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L762)

```diff
-   40278: (XX, RX, CX) => {
+   38636: (CC, DC, lC) => {
```

#### 46. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L764` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L795) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L764)

```diff
-       e: () => fX
+       b: () => LC
```

#### 47. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L766-L817` → after: `L797-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L797-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L797-L809) · [Before (L766-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L766-L817)

```diff
-     class fX {
-       static _CheckLimit(XX, RX) {
-         let CX = fX._LogLimitOutputs[XX];
-         return CX ? CX.current++ : (CX = {
-           limit: RX,
-           current: 1
-         }, fX._LogLimitOutputs[XX] = CX), CX.current <= CX.limit
-       }
-       static _GenerateLimitMessage(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const CX = fX._LogLimitOutputs[XX];
-         if (!CX || !fX.MessageLimitReached) return;
-         const aX = this._Levels[RX];
-         CX.current === CX.limit && fX[aX.name](fX.MessageLimitReached.replace(/%LIMIT%/g, "" + CX.limit).replace(/%TYPE%/g, aX.name ?? ""))
-       }
-       static _AddLogEntry(XX) {
- ... (36 more removed lines; see GitHub link above)
+     var oC = lC(368),
+       aC = lC(22),
+       PC = lC(38638),
+       AC = lC(1885),
+       KC = lC(2282);
+ 
+     function LC(CC, DC) {
+       var lC, LC, vC;
+       if (!aC.e.get("isKeydownEnabled") || CC.repeat) return;
+       const bC = CC.code;
+       "Escape" === CC.key ? (0, AC.f)(CC) : null !== (lC = KC.x.OpenSettings) && void 0 !== lC && lC.includes(bC) ? (0, AC.G)(CC, oC.n.SETTINGS) : null !== (LC = KC.x.OpenCharacterCustomization) && void 0 !== LC && LC.includes(bC) ? (0, PC.d)() || (0, AC.G)(CC, oC.n.CUSTOMISATION … [truncated]
+         showDebugOverlay: !aC.e.get("showDebugOverlay")
+       })
```

#### 48. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L833` → after: `L812-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L812-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L812-L820) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L833)

```diff
-   42057: (XX, RX, CX) => {
+   41104: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC, aC) {
+       var PC = {};
+       return Object.keys(oC).forEach((function(CC) {
+         PC[CC] = oC[CC]
+       })), PC.enumerable = !!PC.enumerable, PC.configurable = !!PC.configurable, ("value" in PC || PC.initializer) && (PC.writable = !0), PC = lC.slice().reverse().reduce((function(lC, oC) {
+         return oC(CC, DC, lC) || lC
+       }), PC), aC && void 0 !== PC.initializer && (PC.value = PC.initializer ? PC.initializer.call(aC) : void 0, PC.initializer = void 0), void 0 === PC.initializer && (Object.defineProperty(CC, DC, PC), PC = null), PC
+     }
```

#### 49. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L835-L838` → after: `L822-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L822-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/262.js#L822-L836) · [Before (L835-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/262.js#L835-L838)

```diff
-       c: () => fX.g
-     });
-     var fX = CX(42062);
-     (0, fX.c)()
+       d: () => oC
+     })
+   },
+   41098: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC) {
+       lC && Object.defineProperty(CC, DC, {
+         enumerable: lC.enumerable,
+         configurable: lC.configurable,
+         writable: lC.writable,
+         value: lC.initializer ? lC.initializer.call(oC) : void 0
+       })
+     }
+     lC.d(DC, {
+       c: () => oC
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263, 268];
+ export const ids = [263];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L4-L6)

```diff
-   54229: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => AX
+   43414: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       LobbyManageView: () => RD
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L10` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L8-L14) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L8-L10)

```diff
-     var fX = CX(54158),
-       aX = CX(41962);
-     let nX = !1;
+     var oC = lC(81),
+       aC = lC(1727),
+       PC = lC(39073),
+       AC = lC(3582),
+       KC = lC(3589),
+       LC = lC(3564),
+       vC = lC(38714);
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L13-L167` → after: `L17-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L17-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L17-L52) · [Before (L13-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L13-L167)

```diff
-       nX || (nX = !0, aX.c.prototype._sphericalPolynomialTargetSize = 0, aX.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(aX.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = fX.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = XX, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(XX) {
-           this._texture && (this._texture._sphericalPolynomial = XX)
-         },
-         enumerable: !0,
- ... (139 more removed lines; see GitHub link above)
+       const [CC, DC] = (0, oC.useState)(new Map);
+       return {
+         get: DC => CC.get(DC),
+         hold: (0, oC.useCallback)(((CC, lC, oC) => {
+           DC((DC => new Map(DC).set(CC, lC))), oC.then((() => {
+             DC((DC => {
+               const lC = new Map(DC);
+               return lC.delete(CC), lC
+             }))
+           }))
+         }), [])
+       }
+     }
+     var cC = lC(1214),
+       hC = lC.n(cC),
+       kC = lC(1312),
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L169-L200` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L54-L58) · [Before (L169-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L169-L200)

```diff
-     aX._TmpMatrix = fX.b.Identity()
-   },
-   38542: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       Matrix: () => fX.b,
-       Quaternion: () => fX.f,
-       RegisterMathVector: () => fX.j,
-       TmpVectors: () => fX.m,
-       Vector2: () => fX.n,
-       tG: () => fX.r,
-       Vector4: () => fX.t
-     });
-     var fX = CX(38547);
-     (0, fX.j)()
-   },
-   39618: (XX, RX, CX) => {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function sC(CC, DC, lC, oC, aC) {
+       return aC - oC < 6e4 ? CC(`${lC}JustNow`) : CC(lC, {
+         time: (0, SC._)((0, kC.o)(DC, lC), oC, aC)
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L202-L215` → after: `L60-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L60-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L60-L75) · [Before (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L202-L215)

```diff
-   },
-   54158: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => LX
-     });
-     var fX = CX(38547),
-       aX = CX(38584),
-       nX = CX(41958),
-       AX = CX(38552),
-       oX = CX(38664);
-     class iX {
-       constructor(XX, RX, CX, fX) {
-         this.name = XX, this.worldAxisForNormal = RX, this.worldAxisForFileX = CX, this.worldAxisForFileY = fX
-       }
+     var ZC = lC(2186),
+       UC = lC(1929),
+       TC = lC(1431);
+ 
+     function dC(CC) {
+       let {
+         status: DC
+       } = CC;
+       return (0, TC.jsx)("span", {
+         className: hC()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !DC.ok
+         }),
+         children: (0, TC.jsx)(ZC.b, {
+           text: DC.text
+         })
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L217-L244` → after: `L77-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L77-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L77-L111) · [Before (L217-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L217-L244)

```diff
-     class LX {
-       static _NearestPow2Floor(XX) {
-         return XX <= 1 ? 1 : 1 << Math.floor(Math.log2(XX))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(XX) {
-         if (!XX.isCube) return null;
-         XX.Bx()?.gG().flushFramebuffer();
-         const RX = XX.getSize().width,
-           CX = XX._sphericalPolynomialTargetSize,
-           fX = CX > 0 ? this._NearestPow2Floor(CX) : 0,
-           aX = !XX.noMipmap && !0 === XX._texture?.generateMipMaps,
-           nX = fX > 0 && fX < RX && aX,
-           AX = nX ? Math.max(0, Math.round(Math.log2(RX / fX))) : 0,
-           oX = nX ? Math.max(1, Math.floor(RX / Math.pow(2, AX))) : RX,
-           iX = XX.readPixels(0, AX, void 0, !1),
-           LX = XX.readPixels(1, AX, void 0, !1);
- ... (12 more removed lines; see GitHub link above)
+ 
+     function MC(CC) {
+       let {
+         names: DC,
+         cap: lC,
+         filterFrom: aC,
+         moreLabel: PC,
+         reveal: AC = null,
+         renderRow: KC
+       } = CC;
+       const {
+         t: LC
+       } = (0, kC.E)(), [vC, bC] = (0, oC.useState)(!1), [cC, hC] = (0, oC.useState)(""), rC = vC || null !== AC && DC.indexOf(AC) >= lC, iC = (rC || DC.length <= lC) && null !== aC && DC.length > aC, XC = cC.trim().toLowerCase();
+       let RC = rC ? DC : DC.slice(0, lC);
+       return iC && "" !== XC && (RC = RC.filter((CC => CC.toLowerCase().includes(XC)))), (0, TC.jsxs)(TC.Fragment, {
+         children: [iC && (0, TC.jsx)(UC.c, {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L246-L259` → after: `L113-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L113-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L113-L142) · [Before (L246-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L246-L259)

```diff
-             const hX = {
-               size: dX,
-               right: nX,
-               left: aX,
-               up: AX,
-               down: iX,
-               front: LX,
-               back: cX,
-               format: 5,
-               type: aX instanceof Float32Array ? 1 : 0,
-               gammaSpace: GX
-             };
-             XX(this.ConvertCubeMapToSphericalPolynomial(hX))
-           }))
+           })
+         })]
+       })
+     }
+ 
+     function IC(CC) {
+       let {
+         value: DC,
+         placeholder: lC,
+         ariaLabel: aC,
+         maxLength: PC,
+         wide: AC = !1,
+         onSave: KC
+       } = CC;
+       const LC = (0, oC.useRef)(null),
+         [vC, bC] = (0, oC.useState)(0),
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L261-L342` → after: `L144-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L144-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L144-L165) · [Before (L261-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L261-L342)

```diff
-       }
-       static _AreaElement(XX, RX) {
-         return Math.atan2(XX * RX, Math.sqrt(XX * XX + RX * RX + 1))
-       }
-       static _DownsampleFace(XX, RX, CX, fX) {
-         const aX = XX instanceof Float32Array ? XX : Float32Array.from(XX),
-           nX = CX * CX * fX,
-           AX = new Float32Array(nX),
-           oX = RX / CX,
-           iX = 1 / (oX * oX);
-         for (let cX = 0; cX < CX; cX++) {
-           const XX = Math.floor(cX * oX),
-             nX = Math.floor((cX + 1) * oX);
-           for (let LX = 0; LX < CX; LX++) {
-             const dX = Math.floor(LX * oX),
-               hX = Math.floor((LX + 1) * oX),
- ... (66 more removed lines; see GitHub link above)
+       };
+       return (0, oC.useEffect)((() => {
+         null === kC.current && LC.current && (LC.current.value = DC)
+       }), [DC, vC]), (0, oC.useEffect)((() => () => {
+         cC.current = !1, rC()
+       }), []), (0, TC.jsx)("div", {
+         className: hC()("LobbyManageRuleInput", {
+           LobbyManageRuleInputWide: AC
+         }),
+         onBlur: rC,
+         children: (0, TC.jsx)(UC.c, {
+           domRef: LC,
+           defaultValue: DC,
+           placeholderText: lC,
+           ariaLabel: aC,
+           maxLength: PC,
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L344-L359` → after: `L167-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L167-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L167-L383) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L344-L359)

```diff
-     LX._FileFaces = [new iX("right", new fX.r(1, 0, 0), new fX.r(0, 0, -1), new fX.r(0, -1, 0)), new iX("left", new fX.r(-1, 0, 0), new fX.r(0, 0, 1), new fX.r(0, -1, 0)), new iX("up", new fX.r(0, 1, 0), new fX.r(1, 0, 0), new fX.r(0, 0, 1)), new iX("down", new fX.r(0, -1, 0), ne … [truncated]
-   },
-   54019: (XX, RX, CX) => {
-     CX.d(RX, {
-       e: () => fX.j,
-       g: () => fX.r
-     });
-     var fX = CX(42016);
-     (0, fX.u)()
-   },
-   39424: (XX, RX, CX) => {
-     function fX() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
-         const RX = 16 * Math.random() | 0;
-         return ("x" === XX ? RX : 3 & RX | 8).toString(16)
-       }))
+     const eC = ["mod", "coOwner"],
+       qC = {
+         coOwner: "lobbyManage:roleCanCoOwner",
+         mod: "lobbyManage:roleCanMod",
+         coder: "lobbyManage:roleCanCoder",
+         builder: "lobbyManage:roleCanBuilder"
+       };
+ 
+     function tC(CC) {
+       var DC, lC, PC;
+       let {
+         name: AC,
+         place: KC,
+         openedIn: LC,
+         isYou: vC,
+         manage: cC,
+ ... (201 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L361-L407` → after: `L385-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L385-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L385-L509) · [Before (L361-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L361-L407)

```diff
-     CX.d(RX, {
-       e: () => fX
-     })
-   },
-   54202: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => nX
-     });
-     var fX = CX(54192),
-       aX = CX(54209);
-     class nX {
-       static ExpandRGBDTexture(XX) {
-         const RX = XX._texture;
-         if (!RX || !XX.isRGBD) return;
-         const aX = RX.gG(),
-           nX = aX.getCaps(),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function FC(CC) {
+       var DC, lC, aC, PC;
+       let {
+         manage: AC,
+         focusRequest: KC,
+         onFocused: LC
+       } = CC;
+       const {
+         t: vC
+       } = (0, kC.E)(), bC = (0, RC.g)("players"), cC = (0, RC.g)("hiddenPlayerNames"), hC = (0, oC.useRef)(null), {
+         state: rC
+       } = AC, iC = null === bC.localId ? null : null !== (DC = null === (lC = bC.byId[bC.localId]) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : null, [XC] = (0, oC.useState)((() => (0, xC.o)(rC, iC))), nC = (0, xC.m)(XC, rC, iC), [wC, uC] = (0, oC.useState)(!1), j … [truncated]
+       (0, oC.useEffect)((() => {
+         var CC, DC;
+         if (null === KC) return;
+ ... (109 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L409-L452` → after: `L511-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L511-L524) · [Before (L409-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L409-L452)

```diff
-   },
-   64765: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       AsyncLoop: () => fX.b,
-       RegisterTools: () => fX.f,
-       Tools: () => fX.h,
-       className: () => fX.l
-     });
-     var fX = CX(42064);
-     (0, fX.f)()
-   },
-   54251: (XX, RX, CX) => {
-     CX.d(RX, {
-       c: () => aX
-     });
-     class fX {
- ... (28 more removed lines; see GitHub link above)
+     var JC = lC(5671),
+       OC = lC(1887),
+       VC = lC(38824),
+       HC = lC(38839),
+       WC = lC(38836),
+       mC = lC(38829),
+       fC = lC(38855),
+       GC = lC(38847),
+       gC = lC(38849);
+ 
+     function zC(CC) {
+       const DC = new Set;
+       for (const lC of CC) DC.add(lC.toLowerCase());
+       return DC
```

#### 13. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L454-L480` → after: `L526-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L526-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L526-L638) · [Before (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L454-L480)

```diff
-     class aX extends fX {
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aX.DefaultOptions;
-         super([]), this._maxWorkers = XX, this._createWorkerAsync = RX, this._options = CX
-       }
-       push(XX) {
-         if (!this._executeOnIdleWorker(XX))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const RX = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(RX), this._execute(RX, XX)
-           } else this._pendingActions.push(XX)
-       }
-       _execute(XX, RX) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function YC(CC) {
+       var DC, lC;
+       let {
+         state: aC,
+         lobbyName: PC,
+         listed: AC,
+         isListed: KC,
+         uE: LC,
+         bZ: vC,
+         statusOf: bC
+       } = CC;
+       const {
+         t: cC,
+         selectedLanguage: hC
+       } = (0, kC.E)(), QC = (0, OC.i)(), rC = (0, RC.g)("players"), iC = null === rC.localId ? null : null !== (DC = null === (lC = rC.byId[rC.localId]) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : null, XC = (0, oC.useMemo)((() => (0, mC.l)(QC.friends, PC, aC.her … [truncated]
+ ... (97 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L482-L483` → after: `L640-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L640-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L640-L702) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L482-L483)

```diff
-     aX.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+ 
+     function NC(CC) {
+       let {
+         manage: DC,
+         listing: lC
+       } = CC;
+       const {
+         t: oC
+       } = (0, kC.E)(), PC = (CC, lC) => ((0, aC.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: CC
+       }), DC.send({
+         type: "setListing",
+         field: CC,
+         value: lC
+       }, `listing:${CC}`)), AC = CC => {
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L485-L669` → after: `L704-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L704-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L704-L745) · [Before (L485-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L485-L669)

```diff
-   },
-   64803: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       AbstractThreeMfSerializer: () => ro,
-       BVHExporter: () => MA,
-       ContentTypeFileName: () => To,
-       DefaultXmlSerializerFormatOptions: () => HA,
-       DefaultXmlSerializerNumberOptions: () => wA,
-       EXT_lights_area: () => Qa,
-       EXT_mesh_gpu_instancing: () => qf,
-       EXT_texture_avif: () => LA,
-       EXT_texture_webp: () => nA,
-       GLTF2Export: () => mf,
-       GLTFData: () => LX,
-       GetXmlFieldMeta: () => qA,
-       GetXmlName: () => lA,
- ... (169 more removed lines; see GitHub link above)
+ 
+     function pC(CC) {
+       let {
+         value: DC,
+         ariaLabel: lC,
+         onSave: aC
+       } = CC;
+       const PC = (0, oC.useRef)(null),
+         AC = (0, oC.useRef)({
+           value: DC,
+           onSave: aC
+         });
+       AC.current = {
+         value: DC,
+         onSave: aC
+       };
+ ... (26 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L671-L680` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L747) · [Before (L671-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L671-L680)

```diff
-         return oX.join("\n")
-       }
-       static MTL(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
-         const CX = [],
-           fX = XX.material;
-         CX.push("newmtl " + RX), CX.push("  Ns " + fX.specularPower.toFixed(4)), CX.push("  Ni 1.5000"), CX.push("  d " + fX.alpha.toFixed(4)), CX.push("  Tr 0.0000"), CX.push("  Tf 1.0000 1.0000 1.0000"), CX.push("  illum 2"), CX.push("  Ka " + fX.ambientColor.r.toFixed(4) + " " … [truncated]
-         fX.ambientTexture && CX.push("  map_Ka " + fX.ambientTexture.name), fX.diffuseTexture && CX.push("  map_Kd " + fX.diffuseTexture.name), fX.specularTexture && CX.push("  map_Ks " + fX.specularTexture.name), fX.bumpTexture && CX.push("  map_bump -imfchan z " + fX.bumpTextur … [truncated]
-         return CX.join("\n")
-       }
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L682-L699` → after: `L749-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L749-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L749-L765) · [Before (L682-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L682-L699)

```diff
-     var oX = 0,
-       iX = CX(54019);
-     class LX {
-       constructor() {
-         this.files = {}
-       }
-       get glTFFiles() {
-         return this.files
-       }
-       downloadFiles() {
-         for (const XX in this.files) {
-           const RX = this.files[XX],
-             CX = new Blob([RX], {
-               type: (0, iX.e)(XX)
-             });
-           aX.Tools.Download(CX, XX)
- ... (2 more removed lines; see GitHub link above)
+ 
+     function CD(CC) {
+       let {
+         manage: DC
+       } = CC;
+       const {
+         lobbyName: lC,
+         shownLobbyName: oC
+       } = (0, RC.g)("connectedGame");
+       return DC.state.you.canSetVisibility && null !== lC ? (0, TC.jsx)(lD, {
+         manage: DC,
+         lobbyName: lC,
+         worldCode: null !== oC && void 0 !== oC ? oC : lC
+       }, lC) : (0, TC.jsx)(oD, {
+         manage: DC,
+         lobbyName: null !== lC && void 0 !== lC ? lC : ""
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L701-L763` → after: `L767-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L767-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L767-L769) · [Before (L701-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L701-L763)

```diff
-     var cX = CX(43178),
-       dX = CX(43121),
-       hX = CX(54006),
-       PX = CX(43131),
-       GX = CX(41789),
-       NX = CX(38574),
-       eX = CX(38657),
-       bX = CX(38584);
-     const QX = bX.HighestCommonFactor,
-       TX = {
-         ...bX,
-         TwoPi: 2 * Math.PI,
-         Sign: Math.sign,
-         Log2: Math.log2,
-         HCF: QX
-       };
- ... (47 more removed lines; see GitHub link above)
+ 
+     function DD(CC) {
+       return CC.map((CC => CC.toLowerCase())).sort().join(",")
```

#### 19. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L765-L844` → after: `L771-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L771-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L771-L827) · [Before (L765-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L765-L844)

```diff
-     let DX = (() => {
-       var XX, RX, CX, fX, aX, nX, AX, oX, iX, LX;
-       let cX, dX, hX, PX, GX, NX, eX, bX, QX, TX = lX.d,
-         uX = [],
-         jX = [],
-         SX = [],
-         zX = [],
-         WX = [],
-         pX = [],
-         BX = [],
-         VX = [],
-         MX = [],
-         UX = [],
-         FX = [],
-         xX = [],
-         yX = [],
- ... (64 more removed lines; see GitHub link above)
+ 
+     function lD(CC) {
+       var DC;
+       let {
+         manage: lC,
+         lobbyName: PC,
+         worldCode: AC
+       } = CC;
+       const {
+         t: KC
+       } = (0, kC.E)(), {
+         settings: LC,
+         loading: vC,
+         change: bC,
+         retry: cC,
+         refresh: hC
+ ... (41 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L846-L947` → after: `L829-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L829-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L829-L880) · [Before (L846-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L846-L947)

```diff
-         }
-         constructor(cX) {
-           let dX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           super(cX, "PBRBRDF", 90, new YX, dX), this._useEnergyConservation = XX.DEFAULT_USE_ENERGY_CONSERVATION, RX.set(this, (0, ZX.k)(this, uX, XX.DEFAULT_USE_ENERGY_CONSERVATION)), this._useSmithVisibilityHeightCorrelated = ((0, ZX.k)(this, jX), XX.DEFAULT_USE_SMITH_VISIBILIT … [truncated]
-         }
-         prepareDefines(XX) {
-           XX.BRDF_V_HEIGHT_CORRELATED = this._useSmithVisibilityHeightCorrelated, XX.MS_BRDF_ENERGY_CONSERVATION = this._useEnergyConservation && this._useSmithVisibilityHeightCorrelated, XX.SPHERICAL_HARMONICS = this._useSphericalHarmonics, XX.SPECULAR_GLOSSINESS_ENERGY_CONSERVA … [truncated]
-         }
-         getClassName() {
-           return "PBRBRDFConfiguration"
-         }
-       }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, aX = new WeakMap, nX = new WeakMap, AX = new WeakMap, oX = new WeakMap, iX = new WeakMap, LX = new WeakMap, (() => {
-         const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(TX[Symbol.metadata] ?? null) : void 0;
-         cX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], dX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], hX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], PX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsMiscDirty")], GX = [(0, JX.H)(), ( … [truncated]
-           kind: "accessor",
-           name: "useEnergyConservation",
- ... (86 more removed lines; see GitHub link above)
+         })(DC)
+       }, jC = (0, oC.useMemo)((() => {
+         var CC;
+         if (null === LC) return [];
+         const DC = null !== (CC = iC.whitelist) && void 0 !== CC ? CC : [];
+         return [...DC.filter((CC => (0, mC.o)(LC.whitelist, CC))), ...LC.whitelist.filter((CC => !(0, mC.o)(DC, CC)))]
+       }), [LC, iC.whitelist]), SC = lC.statusOf("mode");
+       return (0, TC.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, TC.jsxs)("div", {
+           className: "LobbyManageBox",
+           children: [(0, TC.jsx)(yC.c, {
+             label: KC("worldSocial:whoCanJoin")
+           }), null === LC && vC && (0, TC.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, TC.jsx)(rC.e, {})
+ ... (36 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L949-L959` → after: `L882-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L882-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L882-L902) · [Before (L949-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L949-L959)

```diff
-           metadata: RX
-         }, yX, kX), (0, ZX.j)(XX, null, bX, {
-           kind: "accessor",
-           name: "dielectricSpecularModel",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "dielectricSpecularModel" in XX,
-             get: XX => XX.dielectricSpecularModel,
-             set: (XX, RX) => {
-               XX.dielectricSpecularModel = RX
+           bZ: async CC => {
+             (0, aC.reportAnalyticsClick)({
+               id: "lobby_manage.whitelist_add",
+               value: "field"
+             });
+             const DC = await nC({
+               whitelistAdd: [CC]
+             }, (DC => (0, mC.u)(DC, [CC], !0)));
+             return null === DC ? {
+               ok: !1,
+               error: KC("worldSocial:changeFailed")
+             } : "error" in DC ? {
+               ok: !1,
+               error: KC(DC.error)
+             } : (0, mC.o)(DC.notFound, CC) ? {
+               ok: !1,
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L962-L972` → after: `L905-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L905-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L905-L973) · [Before (L962-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L962-L972)

```diff
-           metadata: RX
-         }, mX, vX), (0, ZX.j)(XX, null, QX, {
-           kind: "accessor",
-           name: "conductorSpecularModel",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "conductorSpecularModel" in XX,
-             get: XX => XX.conductorSpecularModel,
-             set: (XX, RX) => {
-               XX.conductorSpecularModel = RX
+           statusOf: CC => lC.statusOf(`whitelist:${CC.toLowerCase()}`)
+         }), "public" === (null === LC || void 0 === LC ? void 0 : LC.visibility) && null !== iC.listing && (0, TC.jsx)(NC, {
+           manage: lC,
+           listing: iC.listing
+         })]
+       })
+     }
+ 
+     function oD(CC) {
+       var DC;
+       let {
+         manage: lC,
+         lobbyName: oC
+       } = CC;
+       const {
+         t: PC
+ ... (53 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L975-L980` → after: `L976-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L976-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L976-L1011) · [Before (L975-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L975-L980)

```diff
-           metadata: RX
-         }, KX, qX), RX && Object.defineProperty(XX, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: RX
+           statusOf: CC => lC.statusOf(`whitelist:${CC.toLowerCase()}`)
+         }), "public" === AC.visibility && null !== AC.listing && (0, TC.jsx)(NC, {
+           manage: lC,
+           listing: AC.listing
+         })]
+       })
+     }
+     var aD = lC(6157),
+       PD = lC(1621);
+     const AD = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const KD = (0, oC.memo)((function(CC) {
+       var DC;
+       let {
+         rule: lC,
+         value: oC,
+         status: aC,
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L982-L995` → after: `L1013-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1013-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1013-L1147) · [Before (L982-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L982-L995)

```diff
-       })(), XX.DEFAULT_USE_ENERGY_CONSERVATION = !0, XX.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED = !0, XX.DEFAULT_USE_SPHERICAL_HARMONICS = !0, XX.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION = !0, XX.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, XX.DEFAULT_US … [truncated]
-     })();
-     var IX = CX(42246),
-       wX = CX(38664),
-       HX = CX(42254),
-       sX = CX(42079),
-       OX = CX(42316),
-       gX = CX(42308),
-       EX = CX(42322),
-       tX = CX(42297);
-     class rX extends qX.c {
-       constructor() {
-         super(...arguments), this.CLEARCOAT = !1, this.CLEARCOAT_DEFAULTIOR = !1, this.CLEARCOAT_TEXTURE = !1, this.CLEARCOAT_TEXTURE_ROUGHNESS = !1, this.CLEARCOAT_TEXTUREDIRECTUV = 0, this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV = 0, this.CLEARCOAT_BUMP = !1, this.CLEARCOAT_BUMPDIR … [truncated]
-       }
+       }), RC = (0, TC.jsxs)("div", {
+         className: "SliderText",
+         children: [hC, void 0 !== QC && (0, TC.jsx)(PD.d, {
+           className: "SettingsTextInputCircleInfo",
+           hoverInfo: QC
+         })]
+       });
+       return "toggle" === lC.kind ? (0, TC.jsxs)(TC.Fragment, {
+         children: [(0, TC.jsx)(aD.c, {
+           label: hC,
+           checked: !0 === oC,
+           circleInfoText: QC,
+           disabled: PC,
+           onClick: bC
+         }), XC]
+       }) : "choice" === lC.kind && yC.length <= 3 ? (0, TC.jsxs)(TC.Fragment, {
+ ... (119 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L997-L1145` → after: `L1149-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1149-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1149-L1164) · [Before (L997-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L997-L1145)

```diff
-     let XR = (() => {
-       var XX, RX, CX, fX, aX, nX, AX, oX, iX, LX;
-       let cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX = lX.d,
-         pX = [],
-         BX = [],
-         VX = [],
-         MX = [],
-         UX = [],
-         FX = [],
-         xX = [],
-         yX = [],
-         kX = [],
-         mX = [],
-         vX = [],
-         KX = [],
-         qX = [],
- ... (133 more removed lines; see GitHub link above)
+     const vD = [{
+       group: "gameplay",
+       title: "lobbyManage:gameplay"
+     }, {
+       group: "world",
+       title: "lobbyManage:world"
+     }];
+ 
+     function bD(CC, DC) {
+       return vD.map((lC => {
+         let {
+           group: oC,
+           title: aC
+         } = lC;
+         const PC = CC.filter((CC => CC.group === oC && void 0 === CC.parent)).map((lC => {
+           const oC = !0 === DC(lC) ? CC.filter((CC => CC.parent === lC.key)) : [];
```

#### 26. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1147-L1195` → after: `L1166-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1166-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1166-L1167) · [Before (L1147-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L1147-L1195)

```diff
-             ubo: [{
-               name: "vClearCoatParams",
-               size: 2,
-               type: "vec2"
-             }, {
-               name: "vClearCoatRefractionParams",
-               size: 4,
-               type: "vec4"
-             }, {
-               name: "vClearCoatInfos",
-               size: 4,
-               type: "vec4"
-             }, {
-               name: "clearCoatMatrix",
-               size: 16,
-               type: "mat4"
- ... (33 more removed lines; see GitHub link above)
+             rule: lC,
+             children: oC
```

#### 27. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1198-L1385` → after: `L1175-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1175-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1175-L1214) · [Before (L1198-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L1198-L1385)

```diff
-       }, RX = new WeakMap, CX = new WeakMap, fX = new WeakMap, aX = new WeakMap, nX = new WeakMap, AX = new WeakMap, oX = new WeakMap, iX = new WeakMap, LX = new WeakMap, (() => {
-         const RX = "function" === typeof Symbol && Symbol.metadata ? Object.create(WX[Symbol.metadata] ?? null) : void 0;
-         cX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], dX = [(0, JX.H)()], hX = [(0, JX.H)()], PX = [(0, JX.H)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], GX = [(0, JX.C)(), (0, JX.f)("_markAllSubMeshesAsTexturesDirty")], NX = [(0, JX.H)(), (0, JX.f)("_ … [truncated]
-           kind: "accessor",
-           name: "isEnabled",
-           static: !1,
-           private: !1,
-           access: {
-             has: XX => "isEnabled" in XX,
-             get: XX => XX.isEnabled,
-             set: (XX, RX) => {
-               XX.isEnabled = RX
-             }
-           },
-           metadata: RX
-         }, pX, BX), (0, ZX.j)(XX, null, PX, {
- ... (172 more removed lines; see GitHub link above)
+       }))
+     }
+ 
+     function cD(CC) {
+       return CC.flatMap((CC => {
+         let {
+           items: DC
+         } = CC;
+         return DC.flatMap((CC => {
+           let {
+             rule: DC,
+             children: lC
+           } = CC;
+           return [DC, ...lC]
+         }))
+       }))
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1388-L1392` → after: `L1319-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1319-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1319-L1497) · [Before (L1388-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L1388-L1392)

```diff
-       })(), XX._DefaultIndexOfRefraction = 1.5, XX
-     })();
-     class RR extends qX.c {
-       constructor() {
-         super(...arguments), this.IRIDESCENCE = !1, this.IRIDESCENCE_TEXTURE = !1, this.IRIDESCENCE_TEXTUREDIRECTUV = 0, this.IRIDESCENCE_THICKNESS_TEXTURE = !1, this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV = 0
+       }));
+ 
+     function yD(CC) {
+       let {
+         page: DC
+       } = CC;
+       const {
+         t: lC
+       } = (0, kC.E)(), oC = kD[DC];
+       return (0, TC.jsxs)(TC.Fragment, {
+         children: [(0, TC.jsx)(QC.b, {
+           name: oC.icon
+         }), " ", (0, TC.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: lC(oC.title)
+         })]
+ ... (163 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L14367-L15888` → after: `L1502-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1502-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1502-L1555) · [Before (L14367-L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L14367-L15888)

```diff
-       return "number" === typeof XX || "boolean" === typeof XX || "bigint" === typeof XX || EA(XX)
-     }
-     class Ro {
-       constructor(XX, RX) {
-         this._ns = new Map, this._prefixCount = 0, this._builder = XX, this._format = OA(RX), this._nFmt = new gA(this._format)
-       }
-       withNamespace() {
-         for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-         for (const fX of RX) this._assignNamespace(fX);
-         return this
-       }
-       serialize(XX, RX) {
-         if (!(RX = RX ?? lA(XX))) throw new Error("can not find name for given object");
-         const CX = DA(RX);
-         CX.ns && this._assignNamespace(CX.ns, "xmlns"), this._gatherNamespaces(XX, new WeakSet);
-         const fX = this._builder.ele(null, CX.name);
- ... (1506 more removed lines; see GitHub link above)
+       let {
+         leaderboard: DC
+       } = CC;
+       const lC = function() {
+           const CC = (0, LC.h)("lobbyManage"),
+             [DC, lC] = (0, oC.useReducer)((CC => CC + 1), 0),
+             [aC] = (0, oC.useState)((() => new vC.b(lC)));
+           return (0, oC.useEffect)((() => {
+             const CC = aC.nextDeadline();
+             if (null === CC) return;
+             const DC = setTimeout((() => {
+               aC.expire(Date.now()), lC()
+             }), Math.max(0, CC - Date.now()));
+             return () => {
+               clearTimeout(DC)
+             }
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15890-L15896` → after: `L1557-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1557-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1557-L1592) · [Before (L15890-L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15890-L15896)

```diff
-     class so extends Ho {
-       constructor(XX) {
-         super(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : co.model), this._object.content = new Ko
-       }
-       withComponent(XX, RX) {
-         return this._object.content.component.push(new qo(XX, RX)), this
-       }
+   },
+   38714: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => bC,
+       c: () => LC
+     });
+     var oC = lC(1727),
+       aC = lC(2238),
+       PC = lC(2215);
+     const AC = 1e4;
+     let KC = 0;
+ 
+     function LC(CC) {
+       const DC = ++KC;
+       return new Promise((lC => {
+         const KC = DC => {
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15898` → after: `L1594-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1594-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1594-L1597) · [Before (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15898)

```diff
-     class Oo extends Ho {
+     const vC = [{
+       translationKey: "lobbyManageEntry:noAnswer"
+     }];
+     class bC {
```

#### 32. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15900` → after: `L1599-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1599-L1600) · [Before (L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15900)

```diff
-         super(XX, co.model)
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LC;
+         this.onChange = CC, this.sendAction = DC, this.pending = new Map, this.statuses = new Map
```

#### 33. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15902-L15909` → after: `L1602-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1602-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1602-L1619) · [Before (L15902-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15902-L15909)

```diff
-       withPostProcessHandlers(XX, RX) {
-         return this._vh = XX, this._th = RX, this
-       }
-       withData(XX) {
-         return this._object.content = this._buildMesh(XX), this
-       }
-       withMaterial(XX, RX) {
-         return this._object.pid = XX, this._object.pindex = RX, this
+       send(CC, DC, lC) {
+         var oC;
+         return this.statuses.delete(DC), this.pending.set(DC, (null !== (oC = this.pending.get(DC)) && void 0 !== oC ? oC : 0) + 1), this.sendAction(CC).then((CC => {
+           var oC;
+           const aC = null !== CC && void 0 !== CC ? CC : {
+               requestId: -1,
+               ok: !1,
+               message: vC
+             },
+             PC = (null !== (oC = this.pending.get(DC)) && void 0 !== oC ? oC : 1) - 1;
+           PC > 0 ? this.pending.set(DC, PC) : this.pending.delete(DC);
+           const AC = !aC.ok || aC.message.length > 0 ? aC.message : null === lC ? null : [lC];
+           return null !== AC && this.statuses.set(DC, {
+             ok: aC.ok,
+             text: AC,
+             until: Date.now() + 4e3
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15911-L15914` → after: `L1621-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1621-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1621-L1625) · [Before (L15911-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15911-L15914)

```diff
-       _buildMesh(XX) {
-         const RX = this._buildVertices(XX.positions),
-           CX = this._buildTriangle(XX.indices);
-         return new xo(RX, CX)
+       show(CC, DC) {
+         this.statuses.set(CC, {
+           ...DC,
+           until: Date.now() + 4e3
+         }), this.onChange()
```

#### 35. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15916-L15926` → after: `L1627-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1627-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1627-L1628) · [Before (L15916-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15916-L15926)

```diff
-       _buildVertices(XX) {
-         const RX = new yo;
-         if (XX)
-           for (let CX = 0; CX < XX.length;) {
-             const fX = XX[CX++],
-               aX = XX[CX++],
-               nX = XX[CX++];
-             let AX = new ko(fX, aX, nX);
-             this._vh && (AX = this._vh(AX)), RX.vertex.push(AX)
-           }
-         return RX
+       expire(CC) {
+         for (const [DC, lC] of this.statuses) lC.until <= CC && this.statuses.delete(DC)
```

#### 36. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15928-L15937` → after: `L1630-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1630-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1630-L1635) · [Before (L15928-L15937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15928-L15937)

```diff
-       _buildTriangle(XX) {
-         const RX = new mo;
-         if (XX)
-           for (let CX = 0; CX < XX.length;) {
-             const fX = XX[CX++],
-               aX = XX[CX++],
-               nX = XX[CX++];
-             let AX = new vo(fX, aX, nX);
-             this._th && (AX = this._th(AX)), RX.triangle.push(AX)
-           }
+       nextDeadline() {
+         let CC = null;
+         for (const lC of this.statuses.values()) {
+           var DC;
+           CC = Math.min(null !== (DC = CC) && void 0 !== DC ? DC : 1 / 0, lC.until)
+         }
```

#### 37. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15940-L15959` → after: `L1638-L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1638-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1638-L1642) · [Before (L15940-L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15940-L15959)

```diff
-     }
-     class go {
-       constructor(XX) {
-         this._m = new Yo(XX)
-       }
-       withColor(XX, RX) {
-         this._m.base = this._m.base ?? [];
-         let CX = this._m.base.find((RX => RX.name.toLowerCase() === XX.toLowerCase()));
-         return CX ? (CX.displaycolor = this._rgbaToHex(RX), this) : (CX = new Do(XX, this._rgbaToHex(RX)), this._m.base.push(CX), this)
-       }
-       build() {
-         return this._m
-       }
-       _rgbaToHex(XX) {
-         const RX = XX => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(XX, 1 / 2.2)))),
-           CX = RX(XX.r).toString(16).padStart(2, "0").toUpperCase(),
- ... (4 more removed lines; see GitHub link above)
+       statusOf(CC, DC) {
+         const lC = this.statuses.get(CC);
+         return !lC || lC.until <= DC ? null : {
+           ok: lC.ok,
+           text: lC.text
```

#### 38. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15980-L15992` → after: `L1645-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1645-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1645-L1646) · [Before (L15980-L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15980-L15992)

```diff
-       withBuild(XX, RX, CX) {
-         return this._model.build = this._model.build ?? new Io, this._model.build.item?.push(new wo(XX, RX, CX)), this
-       }
-       withUnit(XX) {
-         return this._model.unit = XX, this
-       }
-       reset() {
-         return this._model = new Bo, this._objects = new Map, this
-       }
-       build() {
-         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
-         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
-         return this._model
+       isPending(CC) {
+         return this.pending.has(CC)
```

#### 39. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L15995-L16018` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1649-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1649-L1666) · [Before (L15995-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L15995-L16018)

```diff
-     Eo.KnownMetaSet = new Set(Bo.KnownMeta.map((XX => XX.toLowerCase())));
-     class to {
-       withContentType(XX) {
-         this._cts || (this._cts = new jo);
-         const RX = this._cts.items;
-         return RX.some((RX => RX.ext === XX.ext && RX.ct === XX.ct)) || RX.push(XX), this
-       }
-       withRelationship(XX) {
-         this._rs || (this._rs = new zo);
-         const RX = this._rs.items;
-         return RX.some((RX => RX.id === XX.id)) || RX.push(XX), this.withContentType(new So("rels", Go.Relationships)), this
-       }
-       withModel(XX) {
-         return XX instanceof Eo && (XX = XX.build()), this._m = XX, this.withContentType(new So("model", Go.Model)), this
-       }
-       build() {
- ... (8 more removed lines; see GitHub link above)
+   },
+   38723: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       g: () => cC,
+       h: () => bC,
+       i: () => vC,
+       m: () => AC,
+       n: () => oC,
+       o: () => PC
+     });
+     const oC = 2;
+ 
+     function aC(CC, DC, lC) {
+       const oC = CC.filter((CC => CC.name !== DC)),
+         aC = oC.filter((CC => "none" === CC.role)).sort(((CC, DC) => DC.at - CC.at)),
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16020-L16025` → after: `L1668-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1668-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1668-L1675) · [Before (L16020-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16020-L16025)

```diff
-     class ro {
-       constructor(XX) {
-         this._o = XX
-       }
-       get options() {
-         return this._o
+ 
+     function PC(CC, DC) {
+       const lC = CC.banned.map((CC => CC.name)),
+         oC = new Set(lC);
+       return {
+         here: aC(CC.here, DC, CC.roles.map((CC => CC.role))),
+         away: CC.away.filter((CC => !oC.has(CC.name))).map((CC => CC.name)),
+         banned: lC
```

#### 41. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16027-L16045` → after: `L1677-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1677-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1677-L1685) · [Before (L16027-L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16027-L16045)

```diff
-       async serializeAsync(XX) {
-         const RX = await this.ensureZipLibReadyAsync();
-         if (!RX) return;
-         const CX = RX.Zip,
-           fX = RX.ZipDeflate;
-         if (!CX || !fX) throw new Error("fflate Zip / ZipDeflate not available");
-         const aX = function(XX, RX, CX) {
-           const aX = new fX(RX, {
-             level: 6
-           });
-           XX.add(aX);
-           const nX = function(XX) {
-               return {
-                 push: (RX, CX) => XX.push(RX, CX)
-               }
-             }(aX),
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function AC(CC, DC, lC) {
+       const oC = new Set([...CC.here, ...CC.away, ...CC.banned]),
+         aC = PC(DC, lC),
+         AC = DC => {
+           const lC = aC[DC].filter((CC => !oC.has(CC)));
+           for (const CC of lC) oC.add(CC);
+           return [...CC[DC], ...lC]
```

#### 42. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16047-L16058` → after: `L1687-L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1687-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1687-L1690) · [Before (L16047-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16047-L16058)

```diff
-         for (var nX = arguments.length, AX = new Array(nX > 1 ? nX - 1 : 0), oX = 1; oX < nX; oX++) AX[oX - 1] = arguments[oX];
-         const iX = this.toDocument(...AX);
-         if (!iX) return;
-         const LX = new CX(XX);
-         aX(LX, To, iX.contentTypes), aX(LX, `${No}${Qo}`, iX.relationships), aX(LX, `${eo}${bo}`, iX.model), LX.end()
-       }
-       toDocument() {
-         const XX = (new Eo).withUnit(this._o?.unit ?? Lo.millimeter);
-         if (this.options.metadata)
-           for (const aX in this.options.metadata) XX.withMetaData(aX, this.options.metadata[aX]);
-         for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
-         return (new to).withModel(this.toModel(XX, ...CX)).build()
+       return {
+         here: AC("here"),
+         away: AC("away"),
+         banned: AC("banned")
```

#### 43. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16061-L16072` → after: `L1693-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1693-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1693-L1710) · [Before (L16061-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16061-L16072)

```diff
-     class Xi {
-       static async SerializeToMemoryAsync(XX) {
-         const RX = new Array;
-         let CX = 0;
-         for (var fX = arguments.length, aX = new Array(fX > 1 ? fX - 1 : 0), nX = 1; nX < fX; nX++) aX[nX - 1] = arguments[nX];
-         if (await XX.serializeAsync((function(XX, fX, aX) {
-             RX.push(fX), CX += fX.length
-           }), ...aX), !CX) return;
-         const AX = new Uint8Array(CX);
-         let oX = 0;
-         for (const iX of RX) AX.set(iX, oX), oX += iX.length;
-         return AX
+ 
+     function KC(CC, DC) {
+       const lC = CC.here.find((CC => CC.name === DC));
+       if (lC) return {
+         section: "here",
+         player: lC
+       };
+       const oC = CC.banned.find((CC => CC.name === DC));
+       if (oC) return {
+         section: "banned",
+         bannedAt: oC.at
+       };
+       const aC = CC.away.find((CC => CC.name === DC));
+       return aC ? {
+         section: "away",
+         player: aC
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16075-L16090` → after: `L1713-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1713-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1713-L1742) · [Before (L16075-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16075-L16090)

```diff
-     class Ri {}
-     Ri.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class Ci {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = XX, this._to = RX, this._step = CX, this._i = XX
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const XX = this._i;
-         return this._i += this._step, XX
-       }
-       reset() {
-         return this._i = this._from, this
+     const LC = {
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
+ 
+     function vC(CC) {
+       const DC = CC.can.roles.filter((DC => "none" !== DC || "none" !== CC.role));
+       return DC.some((DC => DC !== CC.role)) ? DC : []
+     }
+ 
+     function bC(CC, DC) {
+       if ("banned" === CC.section) return {
+ ... (14 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16093-L16098` → after: `L1745-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1745-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1745-L1940) · [Before (L16093-L16098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16093-L16098)

```diff
-     class fi extends ro {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         super({
-           ...fi.DefaultOptions,
-           ...XX
+ 
+     function cC(CC, DC) {
+       return CC.here.filter((CC => CC.name !== DC && "none" === CC.role && CC.can.kick)).length
+     }
+   },
+   38849: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => cC
+     });
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(1929),
+       KC = lC(1700),
+       LC = lC(1572),
+       vC = lC(1581),
+ ... (180 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16100-L16140` → after: `L1942-L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L1942-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L1942-L2010) · [Before (L16100-L16140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16100-L16140)

```diff
-       }
-       toModel(XX) {
-         for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
-         CX = CX.filter((XX => XX instanceof df.d || XX instanceof PX.b));
-         const aX = new Ci,
-           nX = XX,
-           AX = new Map,
-           oX = this.options.exportInstances ? [] : null;
-         for (let iX = 0; iX < CX.length; iX++) {
-           const XX = CX[iX];
-           if (XX instanceof PX.b) {
-             oX?.push(XX);
-             continue
-           }
-           const RX = XX.name || `mesh${iX}`,
-             fX = XX.getWorldMatrix(),
- ... (25 more removed lines; see GitHub link above)
+       })
+     }
+   },
+   38836: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => QC
+     });
+     var oC = lC(81),
+       aC = lC(1312),
+       PC = lC(2139),
+       AC = lC(125),
+       KC = lC(22),
+       LC = lC(1727),
+       vC = lC(3963),
+       bC = lC(35711),
+       cC = lC(1700),
+ ... (53 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16146-L16177` → after: `L2049-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2049-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L2049-L2211) · [Before (L16146-L16177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16146-L16177)

```diff
-       async ensureZipLibReadyAsync() {
-         return this._fflateReadyPromise || (this._fflateReadyPromise = (async () => {
-           const XX = globalThis;
-           return XX.fflate || await aX.Tools.LoadScriptAsync(Ri.FFLATEUrl), XX.fflate
-         })()), await this._fflateReadyPromise
-       }
-       _extractSubMesh(XX, RX) {
-         const CX = XX.laX();
-         if (!CX) return;
-         const fX = XX.getVerticesData(fi._PositionKind);
-         if (!fX) return;
-         if (0 == RX.indexStart && RX.indexCount == CX.length) return {
-           positions: fX,
-           indices: CX
-         };
-         const aX = RX.indexStart,
- ... (16 more removed lines; see GitHub link above)
+     }
+ 
+     function hC(CC) {
+       let {
+         player: DC,
+         isFriend: lC = !1,
+         status: oC,
+         showLocation: LC = void 0 === oC,
+         jc: cC,
+         onSendFriendRequest: hC,
+         actions: kC,
+         zIndex: QC
+       } = CC;
+       const {
+         t: rC
+       } = (0, aC.E)();
+ ... (147 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16180-L16185` → after: `L2214-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2214-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L2214-L2287) · [Before (L16180-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16180-L16185)

```diff
-       _groupBy(XX, RX) {
-         const CX = new Map;
-         for (const fX of XX) {
-           const XX = RX(fX),
-             aX = CX.get(XX);
-           aX ? aX.push(fX) : CX.set(XX, [fX])
+     }
+   },
+   38855: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC,
+       h: () => PC
+     });
+     var oC = lC(191);
+     const aC = new Map;
+ 
+     function PC(CC, DC) {
+       var lC;
+       const oC = null !== (lC = aC.get(CC)) && void 0 !== lC ? lC : new Map;
+       oC.set(DC, Date.now()), aC.set(CC, oC)
+     }
+ 
+ ... (58 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16189-L16191` → after: `L2290-L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2290-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L2290-L2292) · [Before (L16189-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16189-L16191)

```diff
-       _handleBabylonTo3mfMatrixTransformToRef(XX, RX) {
-         const CX = XX.multiplyToRef(fi._R_BJS_TO_3MF, vX.b.Zero()).m;
-         return RX.values = [CX[0], CX[1], CX[2], CX[4], CX[5], CX[6], CX[8], CX[9], CX[10], CX[12], CX[13], CX[14]], RX
+       return {
+         ...CC,
+         whitelist: CC.whitelist.filter((CC => !oC(DC, CC)))
```

#### 50. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L16194-L16197` → after: `L2295-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2295-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/263.js#L2295-L2332) · [Before (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/263.js#L16194-L16197)

```diff
-     fi.DefaultOptions = {
-       unit: Lo.meter,
-       exportInstances: !1
-     }, fi._PositionKind = "position", fi._R_BJS_TO_3MF = vX.b.RotationX(Math.PI / 2).multiply(vX.b.Scaling(1, -1, 1))
+ 
+     function vC(CC, DC) {
+       const lC = [];
+       for (let oC = 0; oC < CC.length; oC += DC) lC.push(CC.slice(oC, oC + DC));
+       return lC
+     }
+     lC.d(DC, {
+       e: () => KC,
+       i: () => PC,
+       l: () => aC,
+       o: () => oC,
+       r: () => vC,
+       t: () => AC,
+       u: () => LC
+     })
+   },
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   38574: (XX, RX, CX) => {
+   38983: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L6-L1905` → after: `L6-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L6-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L6-L35) · [Before (L6-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L6-L1905)

```diff
-       b: () => aX
-     });
-     var fX = CX(38580);
-     class aX {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     aX.Instances = [], aX.OnEnginesDisposedObservable = new fX.d, aX._LastCreatedScene = null, aX.UseFallbackTexture = !0, aX.FallbackTexture = ""
-   },
-   38570: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => fX
- ... (1884 more removed lines; see GitHub link above)
+       d: () => xC,
+       h: () => EC
+     });
+     var oC = lC(3333),
+       aC = lC(1692),
+       PC = lC(81),
+       AC = lC(7668),
+       KC = lC(3183),
+       LC = lC(1438),
+       vC = lC(2215),
+       bC = lC(2186),
+       cC = lC(1700),
+       hC = lC(1312),
+       kC = lC(38991),
+       QC = lC(1214),
+       rC = lC.n(QC),
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1908` → after: `L141-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L141-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L141-L187) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L1908)

```diff
-     GX._V8PerformanceHack = new GX(.5, .5, .5, .5);
+     const nC = (0, PC.memo)((function(CC) {
+       let {
+         children: DC,
+         restedEffect: lC,
+         WK: oC,
+         setChosenRestedEffect: aC
+       } = CC;
+       return lC === oC ? (0, RC.jsx)(cC.k, {
+         onClick: CC => {
+           CC.stopPropagation()
+         },
+         children: DC
+       }) : (0, RC.jsx)(cC.h, {
+         onClick: CC => {
+           aC(lC), CC.stopPropagation()
+         },
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1926-L1964` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L190) · [Before (L1926-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L1926-L1964)

```diff
-         this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, nX.b.MatrixTrackPrecisionChange && nX.b.MatrixTrackedMatrices.push(this), this._m = new nX.b.MatrixCurrentType(16), this.markAsUpdated()
-       }
-       isIdentity() {
-         if (this._isIdentityDirty) {
-           this._isIdentityDirty = !1;
-           const XX = this._m;
-           this._isIdentity = 1 === XX[0] && 0 === XX[1] && 0 === XX[2] && 0 === XX[3] && 0 === XX[4] && 1 === XX[5] && 0 === XX[6] && 0 === XX[7] && 0 === XX[8] && 0 === XX[9] && 1 === XX[10] && 0 === XX[11] && 0 === XX[12] && 0 === XX[13] && 0 === XX[14] && 1 === XX[15]
-         }
-         return this._isIdentity
-       }
-       isIdentityAs3x2() {
-         return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 != … [truncated]
-       }
-       determinant() {
-         if (!0 === this._isIdentity) return 1;
-         const XX = this._m,
- ... (23 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1966-L1999` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L192-L193) · [Before (L1966-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L1966-L1999)

```diff
-       toString() {
-         return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
-       }
-       toArray() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (!XX) return this._m;
-         const CX = this._m;
-         for (let fX = 0; fX < 16; fX++) XX[RX + fX] = CX[fX];
-         return this
-       }
-       CaX() {
-         return this._m
-       }
-       Qd(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
- ... (18 more removed lines; see GitHub link above)
+       update(CC, DC) {
+         return CC ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= DC, DC - this.lostAtMs >= 250)
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2002-L2052` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L196) · [Before (L2002-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2002-L2052)

```diff
-         return NX.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
-       }
-       add(XX) {
-         const RX = new NX;
-         return this.addToRef(XX, RX), RX
-       }
-       addToRef(XX, RX) {
-         const CX = this._m,
-           fX = RX._m,
-           aX = XX.m;
-         for (let nX = 0; nX < 16; nX++) fX[nX] = CX[nX] + aX[nX];
-         return RX.markAsUpdated(), RX
-       }
-       addToSelf(XX) {
-         const RX = this._m,
-           CX = XX.m;
- ... (35 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2054-L2224` → after: `L198-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L198-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L198-L201) · [Before (L2054-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2054-L2224)

```diff
-       subtractFromFloatsToRef() {
-         for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-         const fX = RX.pop(),
-           aX = this._m,
-           nX = fX._m,
-           AX = RX;
-         for (let oX = 0; oX < 16; oX++) nX[oX] = aX[oX] - AX[oX];
-         return fX.markAsUpdated(), fX
-       }
-       invertToRef(XX) {
-         return !0 === this._isIdentity ? (NX.IdentityToRef(XX), XX) : ((0, iX.f)(this, XX.CaX()) ? XX.markAsUpdated() : XX.YV(this), XX)
-       }
-       addAtIndex(XX, RX) {
-         return this._m[XX] += RX, this.markAsUpdated(), this
-       }
-       multiplyAtIndex(XX, RX) {
- ... (155 more removed lines; see GitHub link above)
+     }
+     class BC {
+       constructor(CC, DC) {
+         this.press = CC, this.release = DC, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2226-L2227` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L203-L205) · [Before (L2226-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2226-L2227)

```diff
-       getClassName() {
-         return "Matrix"
+       update(CC, DC, lC, oC) {
+         if (CC && null === this.downAtMs) return this.downAtMs = lC, this.latched = oC, void(this.token = this.press(oC));
+         null !== this.downAtMs && (this.latched ? CC && this.end() : !DC && lC - this.downAtMs >= 40 && this.end())
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2229-L2232` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L207-L208) · [Before (L2229-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2229-L2232)

```diff
-       getHashCode() {
-         let XX = cX(this._m[0]);
-         for (let RX = 1; RX < 16; RX++) XX = 397 * XX ^ cX(this._m[RX]);
-         return XX
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2234-L2235` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L210-L211) · [Before (L2234-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2234-L2235)

```diff
-       decomposeToTransformNode(XX) {
-         return XX.rotationQuaternion = XX.rotationQuaternion || new GX, this.decompose(XX.qd, XX.rotationQuaternion, XX.position)
+       unlatch() {
+         this.latched = !1
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2237-L2254` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L213-L214) · [Before (L2237-L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2237-L2254)

```diff
-       decompose(XX, RX, CX, fX) {
-         let aX = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         if (this._isIdentity) return CX && CX.v_(0), XX && XX.v_(1), RX && RX.LXX(0, 0, 0, 1), !0;
-         const nX = this._m;
-         if (CX && CX.LXX(nX[12], nX[13], nX[14]), (XX = XX || eX.tG[0]).x = Math.sqrt(nX[0] * nX[0] + nX[1] * nX[1] + nX[2] * nX[2]), XX.y = Math.sqrt(nX[4] * nX[4] + nX[5] * nX[5] + nX[6] * nX[6]), XX.z = Math.sqrt(nX[8] * nX[8] + nX[9] * nX[9] + nX[10] * nX[10]), fX) {
-           const RX = (aX ? fX.absoluteScaling.x : fX.qd.x) < 0 ? -1 : 1,
-             CX = (aX ? fX.absoluteScaling.y : fX.qd.y) < 0 ? -1 : 1,
-             nX = (aX ? fX.absoluteScaling.z : fX.qd.z) < 0 ? -1 : 1;
-           XX.x *= RX, XX.y *= CX, XX.z *= nX
-         } else this.determinant() <= 0 && (XX.y *= -1);
-         if (0 === XX._x || 0 === XX._y || 0 === XX._z) return RX && RX.LXX(0, 0, 0, 1), !1;
-         if (RX) {
-           const CX = 1 / XX._x,
-             fX = 1 / XX._y,
-             aX = 1 / XX._z;
-           NX.FromValuesToRef(nX[0] * CX, nX[1] * CX, nX[2] * CX, 0, nX[4] * fX, nX[5] * fX, nX[6] * fX, 0, nX[8] * aX, nX[9] * aX, nX[10] * aX, 0, 0, 0, 0, 1, eX.Matrix[0]), GX.FromRotationMatrixToRef(eX.Matrix[0], RX)
- ... (2 more removed lines; see GitHub link above)
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2256-L2259` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L216-L218) · [Before (L2256-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2256-L2259)

```diff
-       getRow(XX) {
-         if (XX < 0 || XX > 3) return null;
-         const RX = 4 * XX;
-         return new PX(this._m[RX + 0], this._m[RX + 1], this._m[RX + 2], this._m[RX + 3])
+       end() {
+         const CC = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(CC)
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2261-L2264` → after: `L220-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L220-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L220-L287) · [Before (L2261-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2261-L2264)

```diff
-       getRowToRef(XX, RX) {
-         if (XX >= 0 && XX <= 3) {
-           const CX = 4 * XX;
-           RX.x = this._m[CX + 0], RX.y = this._m[CX + 1], RX.z = this._m[CX + 2], RX.w = this._m[CX + 3]
+     }
+     const sC = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       ZC = CC => {
+         let DC = null;
+         const lC = new jC.b,
+           oC = () => {
+             DC && (((CC, DC, lC) => {
+               switch (lC.kind) {
+                 case "reload":
+                   return void DC.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void DC.specialActionUp(lC.action);
+                 case "customButton":
+ ... (52 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2266-L2416` → after: `L289-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L289-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L289-L305) · [Before (L2266-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2266-L2416)

```diff
-         return RX
-       }
-       setRow(XX, RX) {
-         return this.setRowFromFloats(XX, RX.x, RX.y, RX.z, RX.w)
-       }
-       transpose() {
-         const XX = new NX;
-         return NX.TransposeToRef(this, XX), XX
-       }
-       transposeToRef(XX) {
-         return NX.TransposeToRef(this, XX), XX
-       }
-       setRowFromFloats(XX, RX, CX, fX, aX) {
-         if (XX < 0 || XX > 3) return this;
-         const nX = 4 * XX;
-         return this._m[nX + 0] = RX, this._m[nX + 1] = CX, this._m[nX + 2] = fX, this._m[nX + 3] = aX, this.markAsUpdated(), this
- ... (135 more removed lines; see GitHub link above)
+       };
+     var UC = lC(9569);
+     var TC = lC(43082),
+       dC = lC(10139),
+       MC = lC(3597),
+       IC = lC(9608),
+       eC = lC(10232);
+     var qC = lC(43075),
+       tC = lC(10238),
+       FC = lC(43097),
+       JC = lC(10216),
+       OC = lC(10141),
+       VC = lC(10145),
+       HC = lC(10154);
+     class WC {
+       constructor(CC) {
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2418-L2421` → after: `L307-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L307-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L307-L311) · [Before (L2418-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2418-L2421)

```diff
-       static RotationZToRef(XX, RX) {
-         const CX = Math.sin(XX),
-           fX = Math.cos(XX);
-         return NX.FromValuesToRef(fX, CX, 0, 0, -CX, fX, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, RX), RX._updateIdentityStatus(1 === fX && 0 === CX), RX
+       update(CC, DC, lC, oC, aC) {
+         if (!aC) return this.release(), CC.wasPressed(DC);
+         if (null !== this.zoomBodies) return CC.isHeld(DC) || this.endZoom(), !1;
+         const PC = this.gesture.update(CC.wasPressed(DC), CC.isHeld(DC), lC, oC);
+         return "hold" === PC && CC.isHeld(DC) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === PC
```

#### 16. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2423-L2425` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L313-L314) · [Before (L2423-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2423-L2425)

```diff
-       static RotationAxis(XX, RX) {
-         const CX = new NX;
-         return NX.RotationAxisToRef(XX, RX, CX), CX
+       release() {
+         this.gesture.release(), this.endZoom()
```

#### 17. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2427-L2433` → after: `L316-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L316-L318) · [Before (L2427-L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2427-L2433)

```diff
-       static RotationAxisToRef(XX, RX, CX) {
-         const fX = Math.sin(-RX),
-           aX = Math.cos(-RX),
-           nX = 1 - aX;
-         XX = XX.normalizeToRef(eX.tG[0]);
-         const AX = CX._m;
-         return AX[0] = XX._x * XX._x * nX + aX, AX[1] = XX._x * XX._y * nX - XX._z * fX, AX[2] = XX._x * XX._z * nX + XX._y * fX, AX[3] = 0, AX[4] = XX._y * XX._x * nX + XX._z * fX, AX[5] = XX._y * XX._y * nX + aX, AX[6] = XX._y * XX._z * nX - XX._x * fX, AX[7] = 0, AX[8] = XX._z … [truncated]
+       endZoom() {
+         var CC;
+         null === (CC = this.zoomBodies) || void 0 === CC || CC.zoom(!1), this.zoomBodies = null
```

#### 18. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2435-L2443` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L320-L329) · [Before (L2435-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2435-L2443)

```diff
-       static RotationAlignToRef(XX, RX, CX) {
-         let aX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const nX = hX.Dot(RX, XX),
-           AX = CX._m;
-         if (nX < -1 + fX.b) AX[0] = -1, AX[1] = 0, AX[2] = 0, AX[3] = 0, AX[4] = 0, AX[5] = aX ? 1 : -1, AX[6] = 0, AX[7] = 0, AX[8] = 0, AX[9] = 0, AX[10] = aX ? -1 : 1, AX[11] = 0;
-         else {
-           const CX = hX.Cross(RX, XX),
-             fX = 1 / (1 + nX);
-           AX[0] = CX._x * CX._x * fX + nX, AX[1] = CX._y * CX._x * fX - CX._z, AX[2] = CX._z * CX._x * fX + CX._y, AX[3] = 0, AX[4] = CX._x * CX._y * fX + CX._z, AX[5] = CX._y * CX._y * fX + nX, AX[6] = CX._z * CX._y * fX - CX._x, AX[7] = 0, AX[8] = CX._x * CX._z * fX - CX._y, AX … [truncated]
+     }
+     var mC = lC(10057),
+       fC = lC(10118);
+     const GC = () => mC.c[(0, hC.k)().tapHoldTime].wheelMs,
+       gC = () => ((0, bC.e)(), (0, fC.e)("controllerMenuKey")),
+       zC = (CC, DC, lC) => new BC((lC => {
+         const oC = CC.bodies();
+         return {
+           bodies: oC,
+           press: DC(oC, lC)
```

#### 19. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2445-L2591` → after: `L331-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L331-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L331-L363) · [Before (L2445-L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2445-L2591)

```diff
-         return AX[12] = 0, AX[13] = 0, AX[14] = 0, AX[15] = 1, CX.markAsUpdated(), CX
-       }
-       static RotationYawPitchRoll(XX, RX, CX) {
-         const fX = new NX;
-         return NX.RotationYawPitchRollToRef(XX, RX, CX, fX), fX
-       }
-       static RotationYawPitchRollToRef(XX, RX, CX, fX) {
-         return GX.RotationYawPitchRollToRef(XX, RX, CX, eX.Quaternion[0]), eX.Quaternion[0].toRotationMatrix(fX), fX
-       }
-       static Scaling(XX, RX, CX) {
-         const fX = new NX;
-         return NX.ScalingToRef(XX, RX, CX, fX), fX
-       }
-       static ScalingToRef(XX, RX, CX, fX) {
-         return NX.FromValuesToRef(XX, 0, 0, 0, 0, RX, 0, 0, 0, 0, CX, 0, 0, 0, 0, 1, fX), fX._updateIdentityStatus(1 === XX && 1 === RX && 1 === CX), fX
-       }
- ... (131 more removed lines; see GitHub link above)
+       }), (CC => {
+         let {
+           bodies: DC,
+           press: oC
+         } = CC;
+         lC(DC, oC)
+       })),
+       YC = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       NC = CC => {
+         const DC = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2593-L2704` → after: `L365-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L365-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L365-L513) · [Before (L2593-L2704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2593-L2704)

```diff
-           oX = 2 * CX / XX,
-           iX = 2 * CX / RX,
-           LX = (fX + CX) / (fX - CX),
-           cX = -2 * fX * CX / (fX - CX),
-           dX = Math.tan(nX);
-         return NX.FromValuesToRef(oX, 0, 0, 0, 0, iX, 0, dX, 0, 0, LX, 1, 0, 0, cX, 0, AX), aX && AX.multiplyToRef(QX, AX), AX._updateIdentityStatus(!1), AX
-       }
-       static PerspectiveFovLH(XX, RX, CX, fX, aX) {
-         let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           AX = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         const oX = new NX;
-         return NX.PerspectiveFovLHToRef(XX, RX, CX, fX, oX, !0, aX, nX, AX), oX
-       }
-       static PerspectiveFovLHToRef(XX, RX, CX, fX, aX) {
-         let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           AX = arguments.length > 6 ? arguments[6] : void 0,
- ... (96 more removed lines; see GitHub link above)
+           NC = CC.look,
+           pC = new jC.b,
+           CD = new jC.b,
+           DD = ZC(CC),
+           lD = aC.h.subscribe(EC.k, (DC => {
+             DD.pressPicked(CC.bodies(), DC)
+           })),
+           oD = zC(CC, ((CC, DC) => CC.primaryFireDown(!DC)), ((CC, DC) => {
+             CC.primaryFireUp(DC)
+           })),
+           aD = zC(CC, (CC => CC.altFireDown()), ((CC, DC) => {
+             CC.altFireUp(DC)
+           }));
+         let PD = !1,
+           AD = -1 / 0,
+           KD = !1,
+ ... (133 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2706-L2708` → after: `L515-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L515-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L515-L546) · [Before (L2706-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2706-L2708)

```diff
-       static Reflection(XX) {
-         const RX = new NX;
-         return NX.ReflectionToRef(XX, RX), RX
+   },
+   43082: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => QC,
+       e: () => yC,
+       g: () => kC
+     });
+     var oC = lC(1438),
+       aC = lC(5218),
+       PC = lC(10181),
+       AC = lC(38983),
+       KC = lC(1980),
+       LC = lC(1304),
+       vC = lC(9628),
+       bC = lC(10107),
+       cC = lC(10198);
+ ... (16 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2710-L2718` → after: `L548-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L548-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L548-L563) · [Before (L2710-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2710-L2718)

```diff
-       static ReflectionToRef(XX, RX) {
-         XX.normalize();
-         const CX = XX.normal.x,
-           fX = XX.normal.y,
-           aX = XX.normal.z,
-           nX = -2 * CX,
-           AX = -2 * fX,
-           oX = -2 * aX;
-         return NX.FromValuesToRef(nX * CX + 1, AX * CX, oX * CX, 0, nX * fX, AX * fX + 1, oX * fX, 0, nX * aX, AX * aX, oX * aX + 1, 0, nX * XX.d, AX * XX.d, oX * XX.d, 1, RX), RX
+   },
+   43075: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => aC,
+       g: () => LC,
+       h: () => KC,
+       i: () => bC,
+       l: () => AC,
+       n: () => PC,
+       o: () => vC,
+       p: () => cC
+     });
+     var oC = lC(9572);
+     class aC {
+       constructor() {
+         this.fullTiltSinceMs = null
```

#### 23. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2720-L2721` → after: `L565-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L565-L571) · [Before (L2720-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2720-L2721)

```diff
-       static FromXYZAxesToRef(XX, RX, CX, fX) {
-         return NX.FromValuesToRef(XX._x, XX._y, XX._z, 0, RX._x, RX._y, RX._z, 0, CX._x, CX._y, CX._z, 0, 0, 0, 0, 1, fX), fX
+       update(CC, DC, lC) {
+         const aC = (0, oC.m)(CC, DC.lookDeadzone);
+         if (Math.hypot(aC.x, aC.y) < .9 || Math.abs(aC.x) < Math.abs(aC.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = lC);
+         const PC = (AC = DC.lookSensitivityX, Math.min(1, 100 / AC));
+         var AC;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (lC - this.fullTiltSinceMs - 250 * PC) / (200 * PC)))
```

#### 24. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2723-L2733` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/264.js#L573-L574) · [Before (L2723-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/264.js#L2723-L2733)

```diff
-       static FromQuaternionToRef(XX, RX) {
-         const CX = XX._x * XX._x,
-           fX = XX._y * XX._y,
-           aX = XX._z * XX._z,
-           nX = XX._x * XX._y,
-           AX = XX._z * XX._w,
-           oX = XX._z * XX._x,
-           iX = XX._y * XX._w,
-           LX = XX._y * XX._z,
-           cX = XX._x * XX._w;
-         return RX._m[0] = 1 - 2 * (fX + aX), RX._m[1] = 2 * (nX + AX), RX._m[2] = 2 * (oX - iX), RX._m[3] = 0, RX._m[4] = 2 * (nX - AX), RX._m[5] = 1 - 2 * (aX + CX), RX._m[6] = 2 * (LX + cX), RX._m[7] = 0, RX._m[8] = 2 * (oX + iX), RX._m[9] = 2 * (LX - cX), RX._m[10] = 1 - 2 * ( … [truncated]
+       reset() {
+         this.fullTiltSinceMs = null
```
