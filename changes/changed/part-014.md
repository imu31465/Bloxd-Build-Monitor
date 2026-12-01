# Changed — Bundle Modifications Report (Part 014 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `14 / 73` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 30. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1162` → after: `L634-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L634-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L634-L641) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1162)

```diff
-             (dx.current[xx] = Hx, null !== Ax && void 0 !== Ax && Ax[xx]) || (null === (Ox = ux.current) || void 0 === Ox || Ox.setCosmetic(xx, Hx), Rx())
+             return null === ee.chest ? ee : ((null === (Pe = Me) || void 0 === Pe ? void 0 : Pe.from) === ee && Me.chestVersion === (0, de.e)() || (Me = {
+               from: ee,
+               chestVersion: (0, de.e)(),
+               view: {
+                 ...ee,
+                 chest: (0, de.l)(ee.chest)
+               }
+             }), Me.view)
```

#### 31. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1165-L1230` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L644-L646) · [Before (L1165-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1165-L1230)

```diff
-             updateCosmetic: xx,
-             setAllCosmetics(Hx) {
-               for (const rx of hx.x) {
-                 var Ox;
-                 xx(rx, null !== (Ox = Hx[rx]) && void 0 !== Ox ? Ox : (0, cx.d)(rx))
-               }
-             },
-             isReady() {
-               var xx, Hx;
-               return null !== (xx = null === (Hx = ux.current) || void 0 === Hx ? void 0 : Hx.isReady()) && void 0 !== xx && xx
-             },
-             resetCamera() {
-               var xx;
-               null === (xx = ux.current) || void 0 === xx || xx.resetCamera()
-             },
-             setOrbit(xx) {
- ... (50 more removed lines; see GitHub link above)
+             current: () => Pe(ee.current()),
+             watch: Me => ee.watch((ee => {
+               Me(Pe(ee))
```

#### 32. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1233-L1249` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L676-L680) · [Before (L1233-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1233-L1249)

```diff
-           Ox(!1);
-           const rx = {
-             reopen: () => {
-               Ox(!0)
-             }
-           };
-           return ox.push(rx), () => {
-             Hx = !1, xx();
-             const Ox = ux.current;
-             Dx === Ox && (Ox.resetCamera(), Dx = null), Ox.close(), ux.current = null;
-             const Kx = ox.indexOf(rx);
-             if (ox.splice(Kx, 1), Kx === ox.length && Kx > 0) {
-               const xx = ox[Kx - 1];
-               queueMicrotask((() => {
-                 ox.at(-1) === xx && null === Dx && Jx.h.sharesCharacter() && xx.reopen()
-               }))
- ... (1 more removed lines; see GitHub link above)
+           return {
+             current: Me,
+             watch: Pe => (0, Ne.s)((Be => {
+               Be.some(Se) && (ee = null, Pe(Me()))
+             }))
```

#### 33. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1251-L1259` → after: `L682-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L682-L690) · [Before (L1251-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1251-L1259)

```diff
-         }), []), (0, rx.useEffect)((() => {
-           Wx <= 0 || Yx <= 0 || ux.current.resize(Wx, Yx)
-         }), [Wx, Yx]), (0, rx.useEffect)((() => {
-           if (!bx) return;
-           const xx = Gx.current;
-           for (const Hx of hx.x) {
-             const Ox = null === Ax || void 0 === Ax ? void 0 : Ax[Hx],
-               rx = xx[Hx];
-             Ox && Ox !== rx ? ux.current.setCosmetic(Hx, Ox) : !Ox && rx && dx.current[Hx] && ux.current.setCosmetic(Hx, dx.current[Hx])
+         }(),
+         creativeVisibility: (0, Ne.n)((function() {
+           const ee = {};
+           for (const fe of null !== (Me = null === (Pe = Oe) || void 0 === Pe ? void 0 : Pe.creativeItemIds()) && void 0 !== Me ? Me : []) {
+             var Me, Pe, Ne, Fe;
+             const ge = (0, Qe.h)(fe);
+             if (void 0 === ge) continue;
+             const Ue = null !== (Ne = Ee.e.get((0, Be.e)(ge, "showInCreativeInven"))) && void 0 !== Ne ? Ne : null === (Fe = Oe) || void 0 === Fe ? void 0 : Fe.showInCreativeInvenOf(fe);
+             "boolean" === typeof Ue && (ee[ge] = Ue)
```

#### 34. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1261-L1292` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L692-L694) · [Before (L1261-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1261-L1292)

```diff
-           Gx.current = {
-             ...Ax
-           }, Ex.current = !0, Rx()
-         }), [Ax, bx, Rx]), (0, rx.useEffect)((() => {
-           bx && ux.current.playEmote(null !== fx && void 0 !== fx ? fx : null)
-         }), [fx, Tx, bx]), (0, rx.useEffect)((() => {
-           bx && px.current && ux.current.setNametag(null !== Px && void 0 !== Px ? Px : null)
-         }), [Px, bx]), (0, rx.useEffect)((() => {
-           if (!bx || null === ax) return;
-           const xx = ux.current,
-             {
-               pitch: Hx,
-               radius: Ox
-             } = Jx.b[Nx];
-           if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return xx.setOrbit({
-             yaw: ax + ix,
- ... (16 more removed lines; see GitHub link above)
+           return {
+             publicLobby: (0, fe.C)((0, ge.c)().lobbyName),
+             shownInGame: ee
```

#### 35. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1294-L1298` → after: `L696-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L696-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L696-L744) · [Before (L1294-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1294-L1298)

```diff
-         }), [bx, ax]), (0, Sx.jsx)("div", {
-           className: "CharCustomisationPreview",
-           ref: zx
-         })
-       })))
+         }), ["connectedGameChanged"], (0, Ne.g)("ShowInCreativeInven")),
+         fullInventory: (0, Ne.n)(re, [], (0, Ne.j)("useInventory", "useFullInventory"))
+       },
+       be = {
+         inventoryDropRequested: me.b.events.inventoryDropRequested,
+         chestToggled: me.b.events.chestToggled,
+         chestRefreshed: me.b.events.chestRefreshed,
+         inventorySynced: me.b.events.inventorySynced,
+         enchantingTableOpened: me.b.events.enchantingTableOpened
+       },
+       ve = {
+         removeInventoryItem: me.b.commands.removeInventoryItem,
+         swapInventorySlots: me.b.commands.swapInventorySlots,
+         moveInventoryItem: me.b.commands.moveInventoryItem,
+         quickMoveInventoryItem: me.b.commands.quickMoveInventoryItem,
+         closeChest: me.b.commands.closeChest,
+ ... (33 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1300` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L746) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1300)

```diff
-   38744: (xx, Hx, Ox) => {
+   38676: (ee, Me, Pe) => {
```

#### 37. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1302` → after: `L748-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L748-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L748-L753) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1302)

```diff
-       d: () => cx
+       d: () => Be,
+       g: () => Ue,
+       k: () => Ne,
+       m: () => fe,
+       o: () => Qe,
+       p: () => ge
```

#### 38. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1304-L1306` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L755) · [Before (L1304-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1304-L1306)

```diff
-     var rx = Ox(2318),
-       Kx = Ox(1824);
-     const hx = new class {
+     class Be extends Error {
```

#### 39. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1308` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L757) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1308)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         super(...arguments), this.name = "CoreCorruption"
```

#### 40. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1310-L1319` → after: `L759-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L759-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L759-L804) · [Before (L1310-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1310-L1319)

```diff
-       save(xx, Hx) {
-         xx !== this.userContext && this.sendHeld(), this.userContext = xx;
-         for (const [rx, Kx] of Hx) this.pending.set(rx, Kx);
-         if (null !== this.timer) return;
-         const Ox = this.lastSentAt + 1100 - Date.now();
-         Ox <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Ox), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+     }
+ 
+     function fe(ee) {
+       return ee instanceof RangeError && /call stack/i.test(ee.message) || ee instanceof Error && "InternalError" === ee.name && /recursion/i.test(ee.message)
+     }
+     const Ee = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function Ne(ee) {
+       var Me;
+       return ee instanceof WebAssembly.RuntimeError || ee instanceof Be || fe(ee) && Ee.test(null !== (Me = ee.stack) && void 0 !== Me ? Me : "")
+     }
+ 
+     function Qe(ee, Me) {
+       if (Ne(ee)) throw ee;
+       console.error(Me, ee)
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1321-L1322` → after: `L806-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L806-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L806-L817) · [Before (L1321-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1321-L1322)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+     }
+     let fe = null,
+       Ee = null,
+       Ne = null;
+     const Qe = [];
+     let Fe = null;
+ 
+     function ge(ee, Me) {
+       try {
+         ee(Me)
+       } catch (Pe) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Pe)
```

#### 42. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1324-L1334` → after: `L819-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L819-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L819-L843) · [Before (L1324-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1324-L1334)

```diff
-       send(xx) {
-         const Hx = Array.from(this.pending, (xx => {
-           let [Hx, Ox] = xx;
-           return {
-             sH: Hx,
-             nH: Ox
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), Kx.b.updateCosmetics(xx, Hx).catch((xx => {
-           console.error("Failed to update cosmetics", xx)
-         }))
+     }
+ 
+     function Ue() {
+       return Fe
+     }
+ 
+     function Ke(ee) {
+       Qe.push(ee), null !== Fe && ge(ee, Fe)
+     }
+ 
+     function ke(ee) {
+       return fe ??= Promise.all([Pe.e(89), Pe.e(119), Pe.e(92), Pe.e(177), Pe.e(95), Pe.e(236), Pe.e(267), Pe.e(118), Pe.e(256), Pe.e(136), Pe.e(98), Pe.e(319), Pe.e(97), Pe.e(235), Pe.e(53), Pe.e(190), Pe.e(222), Pe.e(224), Pe.e(292), Pe.e(137), Pe.e(110), Pe.e(73)]).then((() => … [truncated]
+         Me.loadAudio(ee), Fe = Me;
+         for (const ee of Qe) ge(ee, Me);
+         return Me
+       })).catch((ee => {
+ ... (9 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1336` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L845) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1336)

```diff
-     };
+     }
```

#### 44. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1339-L1345` → after: `L848-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L848-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L848-L870) · [Before (L1339-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1339-L1345)

```diff
-       for (const [Ox, rx] of Hx) xx.setPlayerCosmetics(Ox, rx);
-       if (null === rx.gameBridge.latest("connectedGame").websocketUrl) hx.save(xx, Hx);
-       else
-         for (const [Ox, Kx] of Hx) rx.gameBridge.send("updateMyCosmetic", {
-           sH: Ox,
-           nH: Kx
-         })
+       Ee = {
+         running: ee,
+         shell: Me
+       }
+     }
+ 
+     function me() {
+       return Ne
+     }
+     async function Oe(ee) {
+       const Me = Ee;
+       if ((null === Me || void 0 === Me ? void 0 : Me.running) !== ee) throw new Error("the core's session has ended");
+       const Pe = await ke(Me.shell.audio).catch((ee => {
+         throw new Be(ee)
+       }));
+       if (null !== Ne) return Ne;
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   38749: (xx, Hx, Ox) => {
+   55274: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L6)

```diff
-       showInterestPopup: () => tx
+       d: () => Oe,
+       g: () => Qe,
+       h: () => Ne,
+       j: () => ge
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L8-L13` → after: `L11-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L11-L34) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L8-L13)

```diff
-     Ox(5731);
-     var rx = Ox(64),
-       Kx = Ox(1662),
-       hx = Ox(5735),
-       cx = Ox(5363),
-       Jx = Ox(1484);
+     var Be = Pe(39666),
+       fe = Pe(41314),
+       Ee = Pe(41309);
+ 
+     function Ne(ee, Me, Pe, Be) {
+       const fe = Ee.r;
+       Me.fill(0), ee.gravity.toArray(Me, fe.gravity), ee.colorDead.toArray(Me, fe.colorDead), Pe[fe.ramp] = ee.useRampGradients ? 1 : 0;
+       const Ne = ee.getColorGradients(),
+         Qe = ke(ee, Ne, "colour", Be);
+       Pe[fe.colorCount] = Qe;
+       for (let Ee = 0; Ee < Qe; Ee++) {
+         var Fe;
+         const ee = Ne[ie(Ne, Ee)];
+         Me[fe.colorPositions + Ee] = ee.gradient, ee.color1.toArray(Me, fe.color1 + 4 * Ee), (null !== (Fe = ee.color2) && void 0 !== Fe ? Fe : ee.color1).toArray(Me, fe.color2 + 4 * Ee)
+       }
+       const ge = ee.getVelocityGradients(),
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L17` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L128-L129) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L17)

```diff
-         saved: !1
+         urls: [...Me],
+         built: Pe()
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L19-L22` → after: `L131-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L131-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L131-L439) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L19-L22)

```diff
-       return Kx.NotificationProvider.showCustomPopup({
-         body: Hx => (0, Jx.jsx)(Sx, {
-           onSave: Ox => {
-             xx.saved = !0, (0, cx.n)(Ox), Hx()
+       return Qe.push(ge), ge.built.catch((() => {
+         Qe.splice(Qe.indexOf(ge), 1)
+       })), ge.built
+     }
+   },
+   55265: (ee, Me, Pe) => {
+     function Be() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
+       const Me = new Set;
+       return (Pe, Be) => {
+         Me.has(Pe) || (Me.add(Pe), console.warn(ee + Be))
+       }
+     }
+     Pe.d(Me, {
+       d: () => Be
+     })
+ ... (293 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L24` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L441-L443) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L24)

```diff
-           onSkip: Hx
+           format: "rgba8unorm",
+           mipLevelCount: ce(Pe, Be),
+           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L26-L30` → after: `L445-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L445-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L445-L713) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L26-L30)

```diff
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           xx.saved || (0, cx.q)("popup")
+         Qe = (Me, Pe, Be, Ee) => {
+           ee.queue.writeTexture({
+             texture: Ne,
+             mipLevel: Pe
+           }, Me, {
+             bytesPerRow: 4 * Be,
+             rowsPerImage: Ee
+           }, {
+             width: Be,
+             height: Ee,
+             depthOrArrayLayers: fe
+           })
+         };
+       Qe(Me, 0, Pe, Be);
+       let Fe = 1;
+       for (const ge of function*(ee, Me, Pe, Be) {
+ ... (253 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L32` → after: `L715-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L715-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L715-L792) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L32)

```diff
-       })
+         let Ee = 0;
+         Me.renderSelf && this.packRow(Ee++, ee, Me.row, Pe);
+         for (let Ne = 0; Ne < Me.rows.length; Ne++) this.packRow(Ee++, Me.instances[Ne], Me.rows[Ne], Pe);
+         this.resources.vertexBufferFloatsUpdated(this.matrixKey, this.matrices, 0, 16 * fe), this.attributes && this.resources.vertexBufferFloatsUpdated(this.attributesKey, this.attributes, 0, fe * this.rowStride)
+       }
+       packRow(ee, Me, Pe, Be) {
+         const fe = this.matrices;
+         if (Pe < 0) fe.set(Me.getWorldMatrix().m, 16 * ee);
+         else
+           for (let ge = 0; ge < 16; ge++) fe[16 * ee + ge] = Be[16 * Pe + ge];
+         const Ee = this.attributes;
+         if (!Ee) return;
+         const Ne = Me.VY,
+           Qe = this.layout;
+         for (let ge = 0; ge < Qe.length; ge++) {
+           var Fe;
+ ... (62 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L36-L45` → after: `L796-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L796-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/260.js#L796-L823) · [Before (L36-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/260.js#L36-L45)

```diff
-       let {
-         onSave: Hx,
-         onSkip: Ox
-       } = xx;
-       return (0, rx.useEffect)((() => {
-         (0, cx.j)()
-       }), []), (0, Jx.jsx)(hx.d, {
-         onSave: Hx,
-         onSkip: Ox,
-         padDefaultFocus: !0
+       return ee._device
+     }
+ 
+     function rM(ee) {
+       var Me, Pe;
+       return null !== (Me = null === (Pe = ee._frameGraph) || void 0 === Pe ? void 0 : Pe._tasks) && void 0 !== Me ? Me : []
+     }
+ 
+     function IM(ee) {
+       return ee._currentEncoder
+     }
+ 
+     function DM(ee) {
+       return ee.createBindGroupLayout({
+         label: "lite-scene-equivalent",
+         entries: [{
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L4-L7) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L4)

```diff
-   38772: (xx, Hx, Ox) => {
+   38774: (ee, Me, Pe) => {
+     function Be(ee) {
+       return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7-L9` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L10-L13) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L7-L9)

```diff
-       f: () => TH,
-       j: () => XH,
-       m: () => DH,
+       d: () => Fe,
+       g: () => Ue,
+       i: () => Qe,
+       k: () => Ne,
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L11-L14` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L15-L16) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L11-L14)

```diff
-       q: () => iH,
-       t: () => aH,
-       v: () => oH,
-       y: () => NH
+       p: () => Be,
+       q: () => Ee
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L16-L163` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L18) · [Before (L16-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L16-L163)

```diff
-     const rx = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       Kx = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       hx = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       cx = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       Jx = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       tx = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       Sx = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       Dx = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       ox = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       ix = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       Xx = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       Ix = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       jx = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Nx = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       Ax = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
-       fx = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (132 more removed lines; see GitHub link above)
+     const fe = "https://discord.gg/playbloxd";
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L166` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L21-L45) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L166)

```diff
-       return IH(xx).includes(Hx)
+       return "download" === ee ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === ee || "noContext" === ee || "graphicsLost" === ee ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${ee}Title`,
+         help: `wasmUnsupported:${ee}Help${Me?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L169-L171` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L48-L52) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L169-L171)

```diff
-     function IH(xx) {
-       if (!(xx in cH)) throw new Error(`Invalid sound group ${xx}`);
-       return Object.keys(cH[xx].sounds)
+     function Ne(ee, Me) {
+       return {
+         ...Ee(ee, Me),
+         help: Me ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L176-L177` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L56-L64) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L176-L177)

```diff
-       let Hx = jH.get(xx);
-       return void 0 === Hx && (Hx = [...JH.keys()].filter((Hx => Hx.startsWith(xx))), jH.set(xx, Hx)), Hx
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${ee}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L182-L191` → after: `L67-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L67-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L67-L77) · [Before (L182-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L182-L191)

```diff
-     function TH(xx) {
-       const Hx = NH(xx),
-         Ox = Hx[Math.floor(Math.random() * Hx.length)];
-       if (Hx.length > 1) {
-         const Hx = function(xx, Hx) {
-           const Ox = `${Hx}\n${xx}`;
-           let rx = fH.get(Ox);
-           return void 0 === rx && (rx = NH(xx).filter((xx => JH.get(xx).group === Hx)), fH.set(Ox, rx)), rx
-         }(xx, JH.get(Ox).group);
-         Hx.length > 1 ? AH.set(Ox, Hx) : AH.delete(Ox)
+     function Fe(ee, Me) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Me ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: ee.code
+         },
+         discordLink: Me,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L196-L197` → after: `L81-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L81-L90) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L196-L197)

```diff
-     function aH(xx) {
-       return AH.get(xx)
+     function ge() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L208-L218` → after: `L93-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L93-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/261.js#L93-L104) · [Before (L208-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/261.js#L208-L218)

```diff
-     function hx(xx, Hx) {
-       const Ox = () => {
-         if (function(xx) {
-             return "loaded" === xx.state() && !xx.playing() && !xx._playLock
-           }(xx)) {
-           for (const Hx of Kx) xx.off(Hx, Ox);
-           xx.unload(), null === Hx || void 0 === Hx || Hx()
-         }
-       };
-       for (const rx of Kx) xx.on(rx, Ox);
-       Ox()
+     function Ue(ee, Me, Pe) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: Pe ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: ee.reason
+         },
+         discordLink: null === ee.name,
+         confirm: Me ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L4-L7)

```diff
-   41476: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Jx,
-       f: () => hx
+   38785: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       CreateCustomLobby: () => oe
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L69` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L8-L34) · [Before (L9-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L9-L69)

```diff
-     var rx = Ox(3081);
-     let Kx = null;
- 
-     function hx(xx) {
-       return null !== Kx && xx === Kx
-     }
- 
-     function cx() {
-       this.X3 = !1, this.stopPropagation = !1, this.I3 = !1, this.disabled = !1
-     }
-     class Jx {
-       constructor(xx, Hx) {
-         this.version = "0.7.0";
-         var Ox = Object.assign({}, new cx, Hx || {});
-         this.element = xx || document, this.X3 = !!Ox.X3, this.stopPropagation = !!Ox.stopPropagation, this.I3 = !!Ox.I3, this.disabled = !!Ox.disabled, this.filterEvents = (xx, Hx) => !0, this.ignoreEvent = xx => !1, this.down = new rx.EventEmitter, this.up = new rx.EventEmitter … [truncated]
-           dx: 0,
- ... (45 more removed lines; see GitHub link above)
+     Pe(38787);
+     var Be = Pe(5607),
+       fe = Pe(59),
+       Ee = Pe(1951),
+       Ne = Pe(1251),
+       Qe = Pe.n(Ne),
+       Fe = Pe(4564),
+       ge = Pe(1276),
+       Ue = Pe(1363),
+       Ke = Pe(5564),
+       ke = Pe(1702),
+       ie = Pe(38790),
+       de = Pe(1355),
+       me = Pe(1564),
+       Oe = Pe(1769),
+       Re = Pe(24),
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L72-L74` → after: `L37-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L37-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L37-L62) · [Before (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L72-L74)

```diff
-       window.addEventListener("keydown", Nx.bind(null, xx, !0), !1), window.addEventListener("keyup", Nx.bind(null, xx, !1), !1);
-       var Hx = {
-         passive: !0
+       var Me, Pe, Ne, oe;
+       let {
+         gameNameWithVariation: we,
+         close: Je,
+         initialDefaultGamemode: Xe
+       } = ee;
+       const {
+         t: le
+       } = (0, de.A)(), Ge = (0, Oe.useNavigatePreserveSearch)(), [Ve, ye] = (0, fe.useState)("Enter"), [Le, Ce] = (0, fe.useState)(""), We = fe.useRef(null), Ye = null === (Me = re.d[we]) || void 0 === Me ? void 0 : Me.showWorldsInsteadOfCustomLobbies, Te = Ye ? 1 : null === (Pe  … [truncated]
+       Xe || (Xe = "classic_creative" === we || "classic_creativeFlat" === we ? "creative" : "classic" === we ? "peaceful" : "survival");
+       const qe = {
+         baseOptions: {
+           gameNameWithVariation: Ye ? "classic" : we,
+           name: "",
+           visibility: "unlisted"
+         },
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L76-L126` → after: `L64-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L64-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L64-L90) · [Before (L76-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L76-L126)

```diff
-       xx.element.addEventListener("touchstart", Xx.bind(void 0, xx), {
-         passive: !1
-       }), xx.element.addEventListener("touchend", jx.bind(void 0, xx), Hx), xx.element.addEventListener("mousedown", Ax.bind(null, xx, !0), Hx), window.document.addEventListener("mouseup", Ax.bind(null, xx, !1), Hx), xx.element.addEventListener("touchmove", fx.bind(null, xx), Hx) … [truncated]
-     }
-     var Dx = 0,
-       ox = 0,
-       ix = null;
- 
-     function Xx(xx, Hx) {
-       Hx.preventDefault(), Ix(Hx)
-     }
- 
-     function Ix(xx) {
-       let Hx = !1;
-       for (let Ox = 0; Ox < xx.touches.length; ++Ox)
-         if (xx.touches[Ox].identifier === ix) {
- ... (35 more removed lines; see GitHub link above)
+       Ye && (qe.worldOptions = {
+         defaultGamemode: Xe,
+         disableProtectors: !1,
+         spawnProtection: !0,
+         disableTpRequests: !1,
+         disableTribeCreation: !1,
+         disableLobbySpawn: !1,
+         voidDeathHeight: -1e4,
+         worldBorder: null,
+         disableFallDamage: !0,
+         disableMobs: !1,
+         worldGenSeed: "",
+         enableSmpMarketplace: !1,
+         enableSurvivalGuns: !1,
+         enableSpawnReset: !1,
+         enableDayNight: !0
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L130-L143` → after: `L93-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L93-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L93-L100) · [Before (L130-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L130-L143)

```diff
-     function fx(xx, Hx) {
-       var Ox = Hx.movementX || Hx.mozMovementX || 0,
-         rx = Hx.movementY || Hx.mozMovementY || 0;
-       if (Hx.touches && 0 === (Ox | rx)) {
-         var Kx = function(xx) {
-           Ix(xx);
-           for (let Hx = 0; Hx < xx.changedTouches.length; ++Hx)
-             if (xx.changedTouches[Hx].identifier == ix) {
-               const Ox = xx.changedTouches[Hx],
-                 rx = [Ox.clientX - Dx, Ox.clientY - ox];
-               return Dx = Ox.clientX, ox = Ox.clientY, rx
-             } return console.error(`Did not find touch id ${ix}`), [0, 0]
-         }(Hx);
-         Ox = Kx[0], rx = Kx[1]
+       function he(ee, Me) {
+         pe({
+           ...ze,
+           listedOptions: {
+             ...ze.listedOptions,
+             [ee]: Me
+           }
+         })
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L148-L159` → after: `L103-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L103-L110) · [Before (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L148-L159)

```diff
-     function Tx(xx, Hx) {
-       Yx(xx, Hx);
-       var Ox = 1;
-       switch (Hx.deltaMode) {
-         case 0:
-           Ox = 1;
-           break;
-         case 1:
-           Ox = 12;
-           break;
-         case 2:
-           Ox = xx.element.clientHeight || window.innerHeight
+       function te(ee, Me) {
+         pe({
+           ...ze,
+           worldOptions: {
+             ...ze.worldOptions,
+             [ee]: Me
+           }
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L196-L202` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L113-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L113-L140) · [Before (L196-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L196-L202)

```diff
-     function Yx(xx, Hx) {
-       var Ox = xx._modifiersHeldThroughBlur;
-       if (Ox && Hx.isTrusted && document.hasFocus())
-         for (var rx in Ox) delete Ox[rx], xx._keyStates[rx] && rx !== Hx.code && (zx(Hx, rx) || Fx(xx, rx))
-     }
- 
-     function Fx(xx, Hx) {
+       function eM(ee) {
+         pe({
+           ...ze,
+           mapOptions: {
+             ...ze.mapOptions,
+             ...ee
+           }
+         })
+       }(0, fe.useEffect)((() => {
+         Ke.c.getNewStarterName().then((ee => {
+           pe((Me => "" !== Me.baseOptions.name ? Me : {
+             ...Me,
+             baseOptions: {
+               ...Me.baseOptions,
+               name: ee
+             }
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L204-L230` → after: `L142-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L142-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L142-L182) · [Before (L204-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L204-L230)

```diff
-           code: Hx,
-           preventDefault: () => {},
-           stopPropagation: () => {}
-         },
-         rx = Kx;
-       Kx = Ox;
-       try {
-         ux(Hx, !1, xx, Ox)
-       } finally {
-         Kx = rx
-       }
-     }
- 
-     function ux(xx, Hx, Ox, rx) {
-       var Kx = Ox._keyBindmap[xx];
-       Kx && (dx(Ox._keyStates[xx], Hx) && (Ox._keyStates[xx] = Hx, Kx.forEach((xx => {
- ... (11 more removed lines; see GitHub link above)
+           tpRequests: {
+             isEnabled: () => !ze.worldOptions.disableTpRequests,
+             qD: ee => {
+               te("disableTpRequests", !ee)
+             }
+           },
+           spawnProtection: {
+             isEnabled: () => ze.worldOptions.spawnProtection,
+             qD: ee => {
+               te("spawnProtection", ee)
+             }
+           },
+           spawnReset: {
+             isEnabled: () => ze.worldOptions.enableSpawnReset,
+             qD: ee => {
+               te("enableSpawnReset", ee)
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L232-L237` → after: `L184-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L184-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L184-L475) · [Before (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L232-L237)

```diff
-         }(xx, Hx, Ox, rx)
-       }))), "button" in rx || (Ox.X3 && !rx.defaultPrevented && rx.preventDefault(), Ox.stopPropagation && rx.stopPropagation()))
-     }
- 
-     function dx(xx, Hx) {
-       return xx ? !Hx : Hx
+         },
+         PM = "Enter" !== Ve,
+         BM = (0, ae.jsx)(Se.e, {
+           className: "NameInput",
+           label: "general:name",
+           disabled: "Enter" !== Ve,
+           children: (0, ae.jsx)(Ee.d, {
+             domRef: We,
+             onValueChange: (ee, Me) => {
+               const Pe = (0, De.nb)(ee);
+               se("name", Pe), We.current.value = Pe
+             },
+             maxLength: De.E,
+             defaultValue: ze.baseOptions.name
+           })
+         });
+ ... (276 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L240` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L478) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L240)

```diff
-   39075: (xx, Hx, Ox) => {
+   38803: (ee, Me, Pe) => {
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L242-L243` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L480) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L242-L243)

```diff
-       c: () => jx,
-       g: () => Nx
+       e: () => Fe
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L245-L250` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L482) · [Before (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L245-L250)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1770),
-       hx = Ox(2355),
-       cx = Ox(39073),
-       Jx = Ox(730),
-       tx = Ox(1271),
+     var Be = Pe(1251),
```

#### 13. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L252-L267` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L484-L486) · [Before (L252-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L252-L267)

```diff
-       Dx = Ox(1484);
-     const ox = [ix()];
- 
-     function ix() {
-       return {
-         source: null,
-         direction: null,
-         wZ: null,
-         timeout: void 0,
-         writtenAngle: null
-       }
-     }
- 
-     function Xx(xx) {
-       return ox.find((Hx => null !== Hx.source && Hx.source === xx))
-     }
+       Ee = Pe(59),
+       Ne = Pe(5555),
+       Qe = Pe(1456);
```

#### 14. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L270-L318` → after: `L489-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L489-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L489-L502) · [Before (L270-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L270-L318)

```diff
-       clearTimeout(xx.timeout), xx.source = null, xx.direction = null, xx.writtenAngle = null, xx.wZ && (xx.wZ.style.rotate = "")
-     }
-     const jx = (0, rx.memo)((function() {
-       const [, xx] = (0, rx.useReducer)((xx => xx + 1), 0);
-       return (0, Kx.e)("damagedByOtherPlayer", (Hx => {
-         let {
-           Pr: Ox,
-           direction: rx
-         } = Hx;
-         const Kx = Ox || "nonDirectional",
-           hx = function(xx) {
-             var Hx;
-             const Ox = null !== (Hx = Xx(xx)) && void 0 !== Hx ? Hx : ox.find((xx => null === xx.source));
-             if (Ox) return Ox;
-             const rx = {
-               source: null,
- ... (33 more removed lines; see GitHub link above)
+       let {
+         locked: Me,
+         children: Pe
+       } = ee;
+       const Be = (0, Ee.useRef)(null),
+         Fe = (0, Ne.b)(Be, "y");
+       return (0, Qe.jsx)("div", {
+         ref: Be,
+         className: fe()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: Fe.before,
+           CreateCustomLobbyBodyMoreBelow: Fe.after
+         }),
+         "data-pad-ignore": Me || void 0,
+         children: Pe
```

#### 15. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L330` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L506) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L330)

```diff
-   39082: (xx, Hx, Ox) => {
+   38790: (ee, Me, Pe) => {
```

#### 16. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L335-L362` → after: `L511-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L511-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L511-L517) · [Before (L335-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L335-L362)

```diff
-     var rx = Ox(64),
-       Kx = Ox(17),
-       hx = Ox(39073),
-       cx = Ox(39091),
-       Jx = Ox(38825),
-       tx = Ox(38956),
-       Sx = Ox(2318),
-       Dx = Ox(2355),
-       ox = Ox(1484);
-     const ix = 20 * Math.PI / 180,
-       Xx = new Map,
-       Ix = 25 * Math.PI / 180,
-       jx = Array.from({
-         length: 6
-       }, (() => ({
-         kind: null,
- ... (12 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1605),
+       Ee = Pe(1355),
+       Ne = Pe(1576),
+       Qe = Pe(4952),
+       Fe = Pe(6085),
+       ge = Pe(1456);
```

#### 17. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L365-L416` → after: `L520-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L520-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L520-L553) · [Before (L365-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L365-L416)

```diff
-       const Hx = "combat" === xx.kind || "explosion" === xx.kind,
-         Ox = null !== Ax && null !== xx.writtenAngle && function(xx, Hx, Ox, rx) {
-           const Kx = Hx.width / 3.8,
-             hx = (rx ? .7 : .35) * Kx + 1,
-             cx = (rx ? .175 : .1) * Kx + 1,
-             Jx = Hx.width / 2 - cx,
-             tx = Math.sin(xx),
-             Sx = Math.cos(xx),
-             Dx = Hx.left + Hx.width / 2 + tx * Jx,
-             ox = Hx.top + Hx.height / 2 - Sx * Jx,
-             ix = Math.abs(Sx) * hx + Math.abs(tx) * cx,
-             Xx = Math.abs(tx) * hx + Math.abs(Sx) * cx;
-           return Ox.some((xx => Dx + ix > xx.left - Tx && Dx - ix < xx.right + Tx && ox + Xx > xx.top - Tx && ox - Xx < xx.bottom + Tx))
-         }(xx.writtenAngle, Ax, fx, Hx);
-       Ox !== xx.away && xx.wZ && (xx.away = Ox, xx.wZ.classList.toggle("SoundCueAway", Ox))
-     }
- ... (36 more removed lines; see GitHub link above)
+       let {
+         loading: Me,
+         schematics: Pe,
+         onSchematicPicked: Be,
+         selectedSchematicIdList: fe = [],
+         disableAutoExport: Fe
+       } = ee;
+       const {
+         t: Ue
+       } = (0, Ee.A)();
+       return (0, ge.jsxs)("div", {
+         className: "SchematicList",
+         children: [Me && (0, ge.jsx)(Ne.d, {}), !Me && 0 === Pe.length && (0, ge.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Ue("worldBuilder:noSavedSchematic")
+         }), !Me && Pe.map((ee => (0, ge.jsx)(Qe.h, {
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L420-L451` → after: `L557-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L557-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L557-L592) · [Before (L420-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L420-L451)

```diff
-       Px = xx;
-       for (const Hx of jx) null !== Hx.kind && Yx(Hx, xx)
-     }
-     const ux = (0, rx.memo)((function() {
-         const xx = (0, rx.useRef)(null);
-         return (0, rx.useEffect)((() => {
-           const Hx = xx.current,
-             Ox = () => {
-               const {
-                 anywhere: xx,
-                 boxes: Ox
-               } = (0, tx.b)();
-               Hx.classList.toggle("SoundDirectionsHidden", xx), Ax = Hx.getBoundingClientRect(), fx = Ox;
-               for (const Hx of jx) ax(Hx)
-             };
-           let rx = 0;
- ... (16 more removed lines; see GitHub link above)
+       let {
+         ownedSchematics: Me,
+         currentWorldSchematicId: Pe,
+         onClose: fe
+       } = ee;
+       const {
+         t: Ne
+       } = (0, Ee.A)(), [Qe, Ke] = (0, Be.useState)(null);
+       return (0, ge.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === Qe && (0, ge.jsxs)(ge.Fragment, {
+           children: [(0, ge.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: Ne("worldBuilder:schematicList")
+           }), (0, ge.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+ ... (20 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L453-L526` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L594-L595) · [Before (L453-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L453-L526)

```diff
-         }), []), (0, ox.jsx)("div", {
-           ref: xx,
-           className: "SoundDirections",
-           children: jx.map(((xx, Hx) => (0, ox.jsx)("div", {
-             ref: Hx => {
-               xx.wZ = Hx
-             },
-             className: "SoundCue SoundCueIdle"
-           }, Hx)))
-         })
-       })),
-       dx = (0, rx.memo)((function() {
-         const {
-           clientEscMenuOptions: xx
-         } = (0, Kx.k)(["clientEscMenuOptions"]);
-         return xx.showSoundDirections ? (0, ox.jsxs)(ox.Fragment, {
- ... (58 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L530-L532` → after: `L599-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L599-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L599-L613) · [Before (L530-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L530-L532)

```diff
-       return hx.add(xx), () => {
-         hx.delete(xx)
-       }
+       let {
+         ownedSchematics: Me,
+         currentWorldSchematicId: Pe,
+         onClose: Be
+       } = ee;
+       fe.NotificationProvider.showCustomPopup({
+         body: ee => (0, ge.jsx)(Ke, {
+           ownedSchematics: Me,
+           currentWorldSchematicId: Pe,
+           onClose: ee
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Be,
+         unlockPointerKey: "schematicListPopup"
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L535` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L616) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L535)

```diff
-   38934: (xx, Hx, Ox) => {
+   38795: (ee, Me, Pe) => {
```

#### 22. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L537` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L618) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L537)

```diff
-       d: () => Kx,
+       e: () => ge,
```

#### 23. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L540-L544` → after: `L621-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L621-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L621-L627) · [Before (L540-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L540-L544)

```diff
-     let rx = !1;
- 
-     function Kx() {
-       return rx
-     }
+     Pe(59);
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(5607),
+       Ne = Pe(340),
+       Qe = Pe(1355),
+       Fe = Pe(1456);
```

#### 24. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L547-L673` → after: `L630-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L630-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L630-L655) · [Before (L547-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L547-L673)

```diff
-       return rx !== xx && (rx = xx, !0)
-     }
-   },
-   43406: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       startPadGameplay: () => Px
-     });
-     Ox(43290);
-     var rx = Ox(43298),
-       Kx = Ox(2760),
-       hx = Ox(17),
-       cx = Ox(41437),
-       Jx = Ox(2631),
-       tx = Ox(41469),
-       Sx = Ox(21),
-       Dx = Ox(2650),
- ... (111 more removed lines; see GitHub link above)
+       let {
+         value: Me,
+         onChange: Pe,
+         showAll: Be,
+         disabled: ge = !1
+       } = ee;
+       const {
+         t: Ue
+       } = (0, Qe.A)();
+       return (0, Fe.jsxs)("div", {
+         className: fe()("BloxdForm GamemodeForm", {
+           BasicOptions: !Be
+         }),
+         children: [(0, Fe.jsx)("div", {
+           className: "SectionTitle",
+           children: Ue("classic:defaultGamemode")
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L675-L678` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L657-L658) · [Before (L675-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L675-L678)

```diff
-             isPlayerDead: () => {
-               var xx;
-               const Hx = (0, Dx.f)();
-               return !1 === (null === (xx = Hx.kF.qrx(Hx.sL)) || void 0 === xx ? void 0 : xx.isAlive)
+             style: {
+               "--background-image": `url(${Ne.x[ee]})`
```

#### 26. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L680-L768` → after: `L660-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L660-L663) · [Before (L680-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L680-L768)

```diff
-             isReplayMode: () => {
-               var xx, Hx;
-               return !(null === (xx = (0, Dx.b)()) || void 0 === xx || null === (Hx = xx.client) || void 0 === Hx || !Hx.isReplayMode())
-             },
-             isFreeCameraOn: () => {
-               var xx, Hx, Ox;
-               return !(null === (xx = (0, Dx.b)()) || void 0 === xx || null === (Hx = xx.client) || void 0 === Hx || null === (Ox = Hx.freeCameraController) || void 0 === Ox || !Ox.isEnabled())
-             },
-             targetsBlock: () => !!(0, Dx.f)().WOx,
-             selectedSlotEmpty: () => {
-               var xx;
-               const Hx = (0, Dx.f)();
-               return !(null !== (xx = Hx.kF.Wrx(Hx.sL)) && void 0 !== xx && xx.getItemAtSelectedSlot())
-             },
-             pickBlockAllowed: () => {
-               const xx = (0, Dx.f)().rY;
- ... (73 more removed lines; see GitHub link above)
+             children: Ne.w[ee]
+           }, ee) : null))
+         })]
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L772-L808` → after: `L667-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L667-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L667-L701) · [Before (L772-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L772-L808)

```diff
-       return Math.max(-rx, Math.min(rx, xx))
-     }
- 
-     function Xx(xx, Hx, Ox) {
-       const rx = Math.cos(Hx);
-       return Ox[0] = rx * Math.sin(xx), Ox[1] = -Math.sin(Hx), Ox[2] = rx * Math.cos(xx), Ox
-     }
- 
-     function Ix(xx, Hx, Ox, rx) {
-       const Kx = Math.sqrt(xx * xx + Ox * Ox);
-       return Kx < hx && Math.abs(Hx) < hx || (Kx >= hx && (rx.heading = Math.atan2(xx, Ox)), rx.pitch = ix(Math.atan2(-Hx, Kx) + 0)), rx
-     }
- 
-     function jx(xx, Hx) {
-       return Ix(xx[0], xx[1], xx[2], Hx)
-     }
- ... (21 more removed lines; see GitHub link above)
+       let {
+         mapTypes: Me,
+         value: Pe,
+         onChange: Be,
+         showAll: ge,
+         disabled: Ue = !1,
+         children: Ke
+       } = ee;
+       const {
+         t: ke
+       } = (0, Qe.A)();
+       return (0, Fe.jsxs)("div", {
+         className: fe()("BloxdForm MapTypeForm", {
+           BasicOptions: !ge
+         }),
+         children: [(0, Fe.jsx)("div", {
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L812-L837` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/262.js#L705) · [Before (L812-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/262.js#L812-L837)

```diff
-   41366: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox, rx, Kx) {
-       var hx = {};
-       return Object.keys(rx).forEach((function(xx) {
-         hx[xx] = rx[xx]
-       })), hx.enumerable = !!hx.enumerable, hx.configurable = !!hx.configurable, ("value" in hx || hx.initializer) && (hx.writable = !0), hx = Ox.slice().reverse().reduce((function(Ox, rx) {
-         return rx(xx, Hx, Ox) || Ox
-       }), hx), Kx && void 0 !== hx.initializer && (hx.value = hx.initializer ? hx.initializer.call(Kx) : void 0, hx.initializer = void 0), void 0 === hx.initializer && (Object.defineProperty(xx, Hx, hx), hx = null), hx
-     }
-     Ox.d(Hx, {
-       d: () => rx
-     })
-   },
-   41364: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox, rx) {
-       Ox && Object.defineProperty(xx, Hx, {
- ... (10 more removed lines; see GitHub link above)
+   38787: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L4-L6)

```diff
-   43670: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       LobbyManageView: () => TH
+   38790: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ue,
+       e: () => ke
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L62` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L9-L15) · [Before (L8-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L8-L62)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1803),
-       hx = Ox(39366),
-       cx = Ox(3652),
-       Jx = Ox(3655),
-       tx = Ox(3633),
-       Sx = Ox(39008);
- 
-     function Dx() {
-       const [xx, Hx] = (0, rx.useState)(new Map);
-       return {
-         get: Hx => xx.get(Hx),
-         hold: (0, rx.useCallback)(((xx, Ox, rx) => {
-           Hx((Hx => new Map(Hx).set(xx, Ox))), rx.then((() => {
-             Hx((Hx => {
-               const Ox = new Map(Hx);
- ... (39 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1605),
+       Ee = Pe(1355),
+       Ne = Pe(1576),
+       Qe = Pe(4952),
+       Fe = Pe(6085),
+       ge = Pe(1456);
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L66` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L19-L23) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L66)

```diff
-         status: Hx
+         loading: Me,
+         schematics: Pe,
+         onSchematicPicked: Be,
+         selectedSchematicIdList: fe = [],
+         disableAutoExport: Fe
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L68-L74` → after: `L25-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L25-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L25-L50) · [Before (L68-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L68-L74)

```diff
-       return (0, Qx.jsx)("span", {
-         className: ix()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !Hx.ok
-         }),
-         children: (0, Qx.jsx)(bx.e, {
-           text: Hx.text
-         })
+       const {
+         t: Ue
+       } = (0, Ee.A)();
+       return (0, ge.jsxs)("div", {
+         className: "SchematicList",
+         children: [Me && (0, ge.jsx)(Ne.d, {}), !Me && 0 === Pe.length && (0, ge.jsx)("div", {
+           className: "NoSchematicsText",
+           children: Ue("worldBuilder:noSavedSchematic")
+         }), !Me && Pe.map((ee => (0, ge.jsx)(Qe.h, {
+           source: {
+             type: "schematic",
+             schematic: ee
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L80-L85` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L56-L58) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L80-L85)

```diff
-         names: Hx,
-         cap: Ox,
-         filterFrom: Kx,
-         moreLabel: hx,
-         reveal: cx = null,
-         renderRow: Jx
+         ownedSchematics: Me,
+         currentWorldSchematicId: Pe,
+         onClose: fe
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L89-L96` → after: `L62-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L62-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L62-L86) · [Before (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L89-L96)

```diff
-       } = (0, Xx.D)(), [Sx, Dx] = (0, rx.useState)(!1), [ox, ix] = (0, rx.useState)(""), jx = Sx || null !== cx && Hx.indexOf(cx) >= Ox, Ax = (jx || Hx.length <= Ox) && null !== Kx && Hx.length > Kx, fx = ox.trim().toLowerCase();
-       let Tx = jx ? Hx : Hx.slice(0, Ox);
-       return Ax && "" !== fx && (Tx = Tx.filter((xx => xx.toLowerCase().includes(fx)))), (0, Qx.jsxs)(Qx.Fragment, {
-         children: [Ax && (0, Qx.jsx)(Mx.b, {
-           className: "LobbyManageFilter",
-           placeholderText: tx("lobbyManage:findName"),
-           ariaLabel: tx("lobbyManage:findName"),
-           onValueChange: xx => {
+       } = (0, Ee.A)(), [Qe, Ke] = (0, Be.useState)(null);
+       return (0, ge.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === Qe && (0, ge.jsxs)(ge.Fragment, {
+           children: [(0, ge.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: Ne("worldBuilder:schematicList")
+           }), (0, ge.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: Ne("worldBuilder:clickSchematicForOptions")
+           }), (0, ge.jsx)("div", {
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, ge.jsx)(Ue, {
+               loading: !1,
+               schematics: Me,
+               onSchematicPicked: ee => {
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L120-L125` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L98-L100) · [Before (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L120-L125)

```diff
-         value: Hx,
-         placeholder: Ox,
-         ariaLabel: Kx,
-         maxLength: hx,
-         wide: cx = !1,
-         onSave: Jx
+         ownedSchematics: Me,
+         currentWorldSchematicId: Pe,
+         onClose: Be
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L127-L151` → after: `L102-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L102-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L102-L106) · [Before (L127-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L127-L151)

```diff
-       const tx = (0, rx.useRef)(null),
-         [Sx, Dx] = (0, rx.useState)(0),
-         ox = (0, rx.useRef)(!0),
-         Xx = (0, rx.useRef)(null),
-         Ix = (0, rx.useRef)({
-           value: Hx,
-           onSave: Jx
-         });
-       Ix.current = {
-         value: Hx,
-         onSave: Jx
-       };
-       const jx = () => {
-         const xx = Xx.current;
-         Xx.current = null, null !== xx && xx !== Ix.current.value && Ix.current.onSave(xx).then((() => {
-           ox.current && Dx((xx => xx + 1))
- ... (9 more removed lines; see GitHub link above)
+       fe.NotificationProvider.showCustomPopup({
+         body: ee => (0, ge.jsx)(Ke, {
+           ownedSchematics: Me,
+           currentWorldSchematicId: Pe,
+           onClose: ee
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L153-L382` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L108-L110) · [Before (L153-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L153-L382)

```diff
-         onBlur: jx,
-         children: (0, Qx.jsx)(Mx.b, {
-           domRef: tx,
-           defaultValue: Hx,
-           placeholderText: Ox,
-           ariaLabel: Kx,
-           maxLength: hx,
-           onValueChange: xx => {
-             Xx.current = xx
-           },
-           onEnter: jx
-         })
-       })
-     }
-     const lx = ["mod", "coOwner"],
-       ex = {
- ... (214 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: Be,
+         unlockPointerKey: "schematicListPopup"
```

#### 10. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L389-L391` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L135) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L389-L391)

```diff
-         manage: cx,
-         focusRequest: Jx,
-         onFocused: tx
+         onFilePicked: Me
```

#### 11. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L395-L416` → after: `L139-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L139-L148) · [Before (L395-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L395-L416)

```diff
-       } = (0, Xx.D)(), Dx = (0, Tx.i)("players"), ox = (0, Tx.i)("hiddenPlayerNames"), ix = (0, rx.useRef)(null), {
-         state: jx
-       } = cx, Ax = null === Dx.localId ? null : null !== (Hx = null === (Ox = Dx.byId[Dx.localId]) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : null, [fx] = (0, rx.useState)((() => (0, Px.r)(jx, Ax))), zx = (0, Px.k)(fx, jx, Ax), [Wx, Yx] = (0, rx.useState)(!1), F … [truncated]
-       (0, rx.useEffect)((() => {
-         var xx, Hx;
-         if (null === Jx) return;
-         const Ox = null === (xx = ix.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-lobby-manage-row="${CSS.escape(Jx.name)}"]`);
-         null === Ox || void 0 === Ox || Ox.scrollIntoView({
-           block: "center"
-         }), null === Ox || void 0 === Ox || null === (Hx = Ox.querySelector(".ProfilePreview")) || void 0 === Hx || Hx.focus({
-           preventScroll: !0
-         }), tx(Jx.seq)
-       }), [null === Jx || void 0 === Jx ? void 0 : Jx.seq]);
-       const dx = xx => (Hx, Ox) => (0, Qx.jsx)(px, {
-         name: Hx,
-         place: (0, Px.d)(jx, Hx),
- ... (6 more removed lines; see GitHub link above)
+       } = (0, de.A)(), [Be, fe] = (0, Ue.useState)(null), {
+         getRootProps: Ee,
+         getInputProps: Ne,
+         isDragActive: Fe
+       } = (0, Qe.e)({
+         onDrop: ee => {
+           ee.length > 0 && fe(ee[0])
+         },
+         useFsAccessApi: !1
+       }), Ke = Be && Be.size > 1024 * ie.bd;
```

#### 12. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L418-L436` → after: `L150-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L150-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L150-L171) · [Before (L418-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L418-L436)

```diff
-         ref: ix,
-         className: "LobbyManagePage LobbyManagePlayers",
-         children: [zx.here.length > 0 && (0, Qx.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, Qx.jsxs)("div", {
-             className: "LobbyManageBoxHeading",
-             children: [(0, Qx.jsx)(Nx.d, {
-               label: Sx("lobbyManage:here"),
-               meta: jx.here.length
-             }), Fx >= Px.o && !Wx && (0, Qx.jsxs)(ax.O, {
-               className: "LobbyManageTitleAction SmallTextLight",
-               padDestructive: !0,
-               disabled: cx.isPending("kickAll"),
-               onClick: () => {
-                 Yx(!0)
-               },
- ... (3 more removed lines; see GitHub link above)
+         className: "SchematicUploadContainer",
+         children: [(0, Oe.jsxs)("div", {
+           ...Ee({
+             className: ge()("SchematicUpload", {
+               ActiveDrag: Fe
+             })
+           }),
+           children: [(0, Oe.jsx)("input", {
+             ...Ne({
+               accept: ".bloxdschem"
+             })
+           }), !Fe && Be ? (0, Oe.jsxs)(Oe.Fragment, {
+             children: [(0, Oe.jsx)("div", {
+               className: ge()("SchematicUploadIcon", "Active", {
+                 TooBig: Ke
+               }),
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L438-L443` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L173-L177) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L438-L443)

```diff
-           }), Wx && Fx >= Px.o && (0, Qx.jsxs)("div", {
-             className: "LobbyManageConfirm",
-             children: [(0, Qx.jsx)("span", {
-               className: "LobbyManageConfirmText",
-               children: Sx("lobbyManage:kickAllConfirm", {
-                 count: Fx
+           }) : (0, Oe.jsxs)(Oe.Fragment, {
+             children: [(0, Oe.jsx)("div", {
+               className: "SchematicUploadIcon",
+               children: (0, Oe.jsx)(me.c, {
+                 name: "up-from-bracket"
```

#### 14. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L445-L464` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L179-L181) · [Before (L445-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L445-L464)

```diff
-             }), (0, Qx.jsxs)("div", {
-               className: "LobbyManageButtons",
-               children: [(0, Qx.jsx)(ax.M, {
-                 className: "LobbyManageIconButton SmallTextLight",
-                 analyticsClick: {
-                   id: "lobby_manage.kick_all"
-                 },
-                 onClick: () => {
-                   Yx(!1), cx.send({
-                     type: "kickAll"
-                   }, "kickAll")
-                 },
-                 children: Sx("lobbyManage:kickAll")
-               }), (0, Qx.jsx)(ax.h, {
-                 className: "LobbyManageIconButton SmallTextLight",
-                 onClick: () => {
- ... (4 more removed lines; see GitHub link above)
+             }), (0, Oe.jsx)("div", {
+               className: "SchematicUploadInstructions",
+               children: Pe("worldBuilder:dragAFileHere")
```

#### 15. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L493-L636` → after: `L184-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L184-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L184-L192) · [Before (L493-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L493-L636)

```diff
-         }), zx.banned.length > 0 && (0, Qx.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, Qx.jsx)(Nx.d, {
-             label: Sx("lobbyManage:banned"),
-             meta: zx.banned.length
-           }), (0, Qx.jsx)(sx, {
-             names: zx.banned,
-             cap: 5,
-             filterFrom: 20,
-             moreLabel: Sx("lobbyManage:allCount", {
-               count: zx.banned.length
-             }),
-             reveal: null !== (hx = null === Jx || void 0 === Jx ? void 0 : Jx.name) && void 0 !== hx ? hx : null,
-             renderRow: dx("banned")
-           })]
-         })]
- ... (128 more removed lines; see GitHub link above)
+         }), (0, Oe.jsx)(ke.o, {
+           disabled: Ke || !Be,
+           className: "SchematicUploadButton",
+           onClick: () => {
+             !Ke && Be && Me(Be)
+           },
+           children: Ke ? Pe("worldBuilder:fileTooBig", {
+             maxSizeKb: ie.bd
+           }) : Pe("worldBuilder:upload")
```

#### 16. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L643-L644` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L199-L202) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L643-L644)

```diff
-         manage: Hx,
-         listing: Ox
+         ownedSchematics: Me,
+         onClose: Pe,
+         onChosenPreset: Be,
+         onChosenFile: fe
```

#### 17. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L648-L660` → after: `L206-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L206-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L206-L222) · [Before (L648-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L648-L660)

```diff
-       } = (0, Xx.D)(), hx = (xx, Ox) => ((0, Kx.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: xx
-       }), Hx.send({
-         type: "setListing",
-         field: xx,
-         value: Ox
-       }, `listing:${xx}`)), cx = xx => {
-         const Ox = Hx.statusOf(`listing:${xx}`);
-         return Ox && !Ox.ok && (0, Qx.jsx)("div", {
-           className: "LobbyManageFieldError",
-           children: (0, Qx.jsx)(mx, {
-             status: Ox
+       } = (0, de.A)();
+       return (0, Oe.jsxs)(Oe.Fragment, {
+         children: [(0, Oe.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: Ee("worldBuilder:loadSchematic")
+         }), (0, Oe.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: Ee("worldBuilder:chooseOneOfYourSchematics")
+         }), (0, Oe.jsx)("div", {
+           className: "SchematicPopupSchematicListContainer",
+           children: (0, Oe.jsx)(Ne.c, {
+             schematics: Me,
+             onSchematicPicked: ee => {
+               Be(ee.schematicId), Pe()
+             },
+             loading: !1,
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L662-L698` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L224-L234) · [Before (L662-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L662-L698)

```diff
-         })
-       };
-       return (0, Qx.jsxs)("div", {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, Qx.jsx)(Nx.d, {
-           label: rx("lobbyManage:inWorldsList")
-         }), (0, Qx.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, Qx.jsx)("div", {
-             className: "SliderText",
-             children: rx("lobbyManage:description")
-           }), (0, Qx.jsx)(nx, {
-             value: Ox.description,
-             ariaLabel: rx("lobbyManage:description"),
-             wide: !0,
-             onSave: xx => hx("description", xx)
- ... (21 more removed lines; see GitHub link above)
+         }), (0, Oe.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: Ee("worldBuilder:uploadNewSchematic")
+         }), (0, Oe.jsx)(Re, {
+           onFilePicked: async ee => {
+             try {
+               await fe(ee)
+             } catch (Me) {
+               console.warn("Schematic upload failed", Me)
+             } finally {
+               Pe()
```

#### 19. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L916-L917` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L248-L252) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L916-L917)

```diff
-         manage: Ox,
-         lobbyName: rx
+         ownedSchematics: Pe,
+         onClose: Be,
+         onChosenEdit: fe,
+         onChosenNew: Ee,
+         onChosenDownload: Qe
```

#### 20. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L921-L929` → after: `L256-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L256-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L256-L264) · [Before (L921-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L921-L929)

```diff
-       } = (0, Xx.D)(), {
-         state: cx
-       } = Ox, Jx = Dx(), tx = null !== (Hx = cx.whitelist) && void 0 !== Hx ? Hx : [];
-       return (0, Qx.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, Qx.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, Qx.jsx)(Nx.d, {
-             label: hx("worldSocial:whoCanJoin")
+       } = (0, de.A)(), [ge, Ke] = (0, Ue.useState)("choose"), [ie, me] = (0, Ue.useState)(null), [Re, ue] = (0, Ue.useState)(null);
+       return (0, Oe.jsxs)(Oe.Fragment, {
+         children: [(0, Oe.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: Fe("worldBuilder:saveSchematic")
+         }), "choose" === ge && (0, Oe.jsxs)(Oe.Fragment, {
+           children: [(0, Oe.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: Fe("worldBuilder:overwriteOneOfYourSchematics")
```

#### 21. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L931-L932` → after: `L266-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L266-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L266-L292) · [Before (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L931-L932)

```diff
-             className: "LobbyManageModeText",
-             children: hx(`worldSocial:${cx.visibility}`)
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, Oe.jsx)(Ne.c, {
+               schematics: Pe,
+               onSchematicPicked: ee => {
+                 me(ee.schematicId), ue("existing"), Ke("save")
+               },
+               loading: !1,
+               disableAutoExport: !1
+             })
+           }), (0, Oe.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: Fe("general:otherOptions")
+           }), (0, Oe.jsxs)("div", {
+             className: "OtherOptions",
+             children: [(0, Oe.jsx)(ke.o, {
+               className: "ChooseUploadSchematicButton",
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L934-L956` → after: `L294-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L294-L298) · [Before (L934-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L934-L956)

```diff
-         }), "whitelist" === cx.visibility && cx.you.canEditWhitelist && (0, Qx.jsx)(kx, {
-           state: cx,
-           lobbyName: rx,
-           listed: tx,
-           isListed: xx => {
-             var Hx;
-             return null !== (Hx = Jx.get(xx.toLowerCase())) && void 0 !== Hx ? Hx : (0, wx.i)(tx, xx)
-           },
-           iW: (xx, Hx) => {
-             (0, Kx.reportAnalyticsClick)(Hx ? {
-               id: "lobby_manage.whitelist_add",
-               value: "xi"
-             } : {
-               id: "lobby_manage.whitelist_remove"
-             });
-             const rx = xx.toLowerCase();
- ... (7 more removed lines; see GitHub link above)
+         }), "choose" !== ge && (0, Oe.jsx)(be, {
+           type: Re,
+           ownedSchematics: Pe,
+           onSubmit: (ee, Me, Pe) => {
+             "file" === Re ? Qe(Me, ee) : "new" === Re ? Ee(Me, Pe, ee) : fe(ie, Me, Pe, ee), Be()
```

#### 23. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L958-L974` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L300-L301) · [Before (L958-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L958-L974)

```diff
-           lF: async xx => {
-             (0, Kx.reportAnalyticsClick)({
-               id: "lobby_manage.whitelist_add",
-               value: "field"
-             });
-             const Hx = await Ox.send({
-               type: "whitelistAdd",
-               names: [xx]
-             }, "whitelist-field");
-             return Hx.ok ? {
-               ok: !0
-             } : {
-               ok: !1,
-               error: (0, Qx.jsx)(bx.e, {
-                 text: Hx.message
-               })
- ... (1 more removed lines; see GitHub link above)
+           onBack: () => {
+             Ke("choose")
```

#### 24. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L976-L979` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L303) · [Before (L976-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L976-L979)

```diff
-           statusOf: xx => Ox.statusOf(`whitelist:${xx.toLowerCase()}`)
-         }), "public" === cx.visibility && null !== cx.listing && (0, Qx.jsx)(yx, {
-           manage: Ox,
-           listing: cx.listing
+           prepopName: "existing" === Re ? null === (Me = Pe.find((ee => ee.schematicId === ie))) || void 0 === Me ? void 0 : Me.name : null
```

#### 25. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1099-L1101` → after: `L310-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L310-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L310-L314) · [Before (L1099-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1099-L1101)

```diff
-         names: Hx,
-         pending: Ox,
-         onAction: Kx
+         type: Me,
+         prepopName: Pe,
+         ownedSchematics: Be,
+         onSubmit: fe,
+         onBack: Ee
```

#### 26. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1105-L1107` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L318-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L318-L322) · [Before (L1105-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1105-L1107)

```diff
-       } = (0, Xx.D)(), cx = (0, rx.useRef)(null), [Jx, tx] = (0, rx.useState)(""), Sx = () => {
-         const xx = Jx.trim();
-         "" !== xx && (Kx(xx, "add"), cx.current && (cx.current.value = ""), tx(""))
+       } = (0, de.A)(), [Qe, Fe] = (0, Ue.useState)(""), [Ke, ie] = (0, Ue.useState)(""), [me, Re] = (0, Ue.useState)(null), [ue, Ze] = (0, Ue.useState)(!0), De = ee => {
+         var fe;
+         ee = null !== (fe = ee) && void 0 !== fe ? fe : Qe;
+         const Ee = (0, Ie.xb)(ee, "new" === Me || "existing" === Me && ee !== Pe);
+         return Ee ? (Re(Ne(Ee.translationKey, Ee.params)), !1) : "new" === Me && Be.find((Me => Me.name === ee)) ? (Re(Ne("worldBuilder:schematicAlreadyExists")), !1) : (Re(null), !0)
```

#### 27. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1110-L1123` → after: `L325-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L325-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L325-L364) · [Before (L1110-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1110-L1123)

```diff
-         className: "LobbyManageNames",
-         children: [Hx.map((xx => (0, Qx.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, Qx.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: xx
-           }), (0, Qx.jsx)(ax.h, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: hx("lobbyManage:removeName", {
-               name: xx
-             }),
-             disabled: Ox,
-             onClick: () => {
-               Kx(xx, "remove")
+         className: "SaveSchematicWindow",
+         children: [(0, Oe.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: Ne("general:name")
+         }), (0, Oe.jsx)(Se.d, {
+           className: ge()("SaveSchematicName", {
+             Error: me
+           }),
+           forcedText: Pe,
+           onValueChange: ee => {
+             Fe(ee), De(ee)
+           },
+           placeholderText: Ne("worldBuilder:schematicNamePlaceholder"),
+           maxLength: Ie.kb
+         }), (0, Oe.jsx)("h2", {
+           className: ge()("SaveSchematicError", {
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1125-L1127` → after: `L366-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L366-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L366-L370) · [Before (L1125-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1125-L1127)

```diff
-             children: (0, Qx.jsx)(Ix.e, {
-               name: "xmark"
-             })
+             disabled: !1,
+             className: "SaveSchematicCheckbox"
+           }), (0, Oe.jsx)("h1", {
+             className: "SchematicPopupSubtitle",
+             children: Ne("existing" === Me ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
```

#### 29. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1129-L1137` → after: `L372-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L372-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L372-L380) · [Before (L1129-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1129-L1137)

```diff
-         }, xx))), (0, Qx.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [(0, Qx.jsx)(Mx.b, {
-             domRef: cx,
-             placeholderText: hx("lobbyManage:namePlaceholder"),
-             ariaLabel: hx("lobbyManage:namePlaceholder"),
-             maxLength: 32,
-             onValueChange: xx => {
-               tx(xx)
+         }), "existing" === Me && (0, Oe.jsx)("div", {
+           className: "SaveSchematicLobbyCodeWarning",
+           children: Ne("worldBuilder:lobbyCodeWarning")
+         }), (0, Oe.jsxs)("div", {
+           className: "SaveSchematicButtons",
+           children: [(0, Oe.jsx)(ke.o, {
+             className: "SaveSchematicButton",
+             onClick: () => {
+               De() && fe(ue, Qe, Ke)
```

#### 30. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1139-L1142` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L382-L384) · [Before (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1139-L1142)

```diff
-             onEnter: Sx
-           }), (0, Qx.jsx)(ax.h, {
-             className: "SmallTextLight",
-             disabled: Ox || "" === Jx.trim(),
+             children: Ne("file" === Me ? "general:download" : "general:save")
+           }), (0, Oe.jsx)(ke.K, {
+             className: "SaveSchematicButton",
```

#### 31. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1144` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L386) · [Before (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1144)

```diff
-             children: hx("lobbyManage:addHere")
+             children: Ne("general:cancel")
```

#### 32. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1149-L1155` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L391-L394) · [Before (L1149-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1149-L1155)

```diff
-     const SH = [{
-       group: "gameplay",
-       title: "lobbyManage:gameplay"
-     }, {
-       group: "world",
-       title: "lobbyManage:world"
-     }];
+     var ve = Pe(1363),
+       ne = Pe(2034),
+       Ae = Pe(39303),
+       ae = Pe(1276);
```

#### 33. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1158-L1183` → after: `L397-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L397-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L397-L417) · [Before (L1158-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1158-L1183)

```diff
-       return SH.map((Ox => {
-         let {
-           group: rx,
-           title: Kx
-         } = Ox;
-         const hx = xx.filter((xx => xx.group === rx && void 0 === xx.parent)).map((Ox => {
-           const rx = !0 === Hx(Ox) ? xx.filter((xx => xx.parent === Ox.key)) : [];
-           return {
-             rule: Ox,
-             children: rx
-           }
-         }));
-         return {
-           group: rx,
-           title: Kx,
-           items: hx
- ... (10 more removed lines; see GitHub link above)
+       if ("devDownloadJson" !== ee) ! function(ee, Me) {
+         const Pe = ve.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Ee.c)().websocketUrl);
+         let Qe = !1;
+         const Fe = async (ee, Me) => {
+           if (Qe) return;
+           Qe = !0;
+           const {
+             gameNameWithVariation: Be,
+             lobbyName: Ne
+           } = (0, Ee.c)(), Fe = {
+             gameNameWithVariation: Be,
+             lobbyName: Ne
+           };
+           return await (0, ae.postJsonWithMetricsCookiesAndJsonResponse)(`${Pe}/schematic/${ee}`, fe.C[ee].toBuffer({
+             ...Fe,
+             ...Me
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1185-L1186` → after: `L419-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L419-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L419-L423) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1185-L1186)

```diff
-             rule: Hx,
-             children: Ox
+             ownedSchematics: Me,
+             onChosenDownload: Pe,
+             onChosenEdit: Be,
+             onChosenNew: fe,
+             onClose: Ee
```

#### 35. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1188-L1226` → after: `L425-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L425-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L425-L464) · [Before (L1188-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1188-L1226)

```diff
-           return [Hx, ...Ox]
-         }))
-       }))
-     }
- 
-     function iH(xx) {
-       let {
-         manage: Hx,
-         rowsShown: Ox
-       } = xx;
-       const {
-         t: hx
-       } = (0, Xx.D)(), cx = (0, Tx.i)("hiddenPlayerNames"), {
-         rules: Jx
-       } = Hx.state, tx = Dx(), Sx = xx => {
-         const Hx = tx.get(xx.key);
- ... (23 more removed lines; see GitHub link above)
+           Ke.NotificationProvider.showCustomPopup({
+             body: ee => (0, Oe.jsx)(De, {
+               ownedSchematics: Me,
+               onChosenDownload: Pe,
+               onChosenEdit: Be,
+               onChosenNew: fe,
+               onClose: ee
+             }),
+             middleScreenPopupClassName: "SchematicPopup",
+             onClose: Ee,
+             unlockPointerKey: "schematicSaverPopup"
+           })
+         }({
+           ownedSchematics: Me,
+           onChosenDownload: (ee, Me) => {
+             Fe("download-schematic", {
+ ... (24 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1228-L1229` → after: `L466-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L466-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L466-L472) · [Before (L1228-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1228-L1229)

```diff
-           ...void 0 === rx ? {} : {
-             op: rx
+           onChosenNew: (ee, Me, Pe) => {
+             Fe("save-to-profile", {
+               schematicId: null,
+               name: ee,
+               description: Me,
+               includeLobbyCode: Pe
+             })
```

#### 37. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1231-L1246` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L474-L475) · [Before (L1231-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1231-L1246)

```diff
-         }, `rule:${xx.key}`, void 0 === rx ? hx("lobbyManage:setJustNow") : void 0)
-       }), [Hx, hx]), Px = xx => {
-         const Ox = `rule:${xx.key}`;
-         return (0, Qx.jsx)(JH, {
-           rule: xx,
-           value: Sx(xx),
-           status: Hx.statusOf(Ox),
-           pending: Hx.isPending(Ox),
-           hiddenNames: cx,
-           Xp: fx,
-           onAction: ax
-         }, xx.key)
-       };
-       return (0, Qx.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: ox.map((xx => {
+         });
+         else if ("Plugin|WorldBuilder|LoadSchematic" === ee) ! function(ee) {
```

#### 38. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1248-L1250` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L477-L480) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1248-L1250)

```diff
-             group: Hx,
-             title: Ox,
-             items: Kx
+             ownedSchematics: Me,
+             onChosenFile: Pe,
+             onChosenPreset: Be,
+             onClose: fe
```

#### 39. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1252-L1862` → after: `L482-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L482-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L482-L487) · [Before (L1252-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1252-L1862)

```diff
-           const cx = Kx.filter((xx => {
-             let {
-               rule: Hx
-             } = xx;
-             return jx(Hx)
-           }));
-           return 0 === cx.length ? null : (0, Qx.jsxs)(rx.Fragment, {
-             children: [(0, Qx.jsx)(Nx.d, {
-               label: hx(Ox)
-             }), cx.map((xx => {
-               let {
-                 rule: Hx,
-                 children: Ox
-               } = xx;
-               return 0 === Ox.length ? Px(Hx) : (0, Qx.jsxs)("div", {
-                 className: "SettingBoxGroup",
- ... (595 more removed lines; see GitHub link above)
+           Ke.NotificationProvider.showCustomPopup({
+             body: ee => (0, Oe.jsx)(ue, {
+               ownedSchematics: Me,
+               onChosenFile: Pe,
+               onChosenPreset: Be,
+               onClose: ee
```

#### 40. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1864-L1939` → after: `L489-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L489-L491) · [Before (L1864-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1864-L1939)

```diff
-             "aria-pressed": cx,
-             tabIndex: cx ? 0 : -1,
-             onKeyDown: xx => {
-               ((xx, Hx) => {
-                 const Ox = "ArrowRight" === xx.key || "ArrowDown" === xx.key ? 1 : "ArrowLeft" === xx.key || "ArrowUp" === xx.key ? -1 : 0;
-                 var rx;
-                 0 !== Ox && (xx.preventDefault(), null === (rx = ox.current[(Hx + Ox + Dx.length) % Dx.length]) || void 0 === rx || rx.focus())
-               })(xx, rx)
-             },
-             onClick: () => {
-               Ox(xx)
-             },
-             children: [(0, tx.jsx)("span", {
-               className: "WorldSocialTileIcon",
-               children: (0, tx.jsx)(Jx.e, {
-                 name: Sx[xx]
- ... (60 more removed lines; see GitHub link above)
+             middleScreenPopupClassName: "SchematicPopup",
+             onClose: fe,
+             unlockPointerKey: "schematicLoaderPopup"
```

#### 41. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L1941-L2012` → after: `L493-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L493-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L493-L511) · [Before (L1941-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L1941-L2012)

```diff
-         })
-       })
-     }
-   },
-   39127: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Ix
-     });
-     var rx = Ox(64),
-       Kx = Ox(1360),
-       hx = Ox(2242),
-       cx = Ox(99),
-       Jx = Ox(17),
-       tx = Ox(1803),
-       Sx = Ox(3999),
-       Dx = Ox(35850),
- ... (56 more removed lines; see GitHub link above)
+         }({
+           ownedSchematics: Me,
+           onChosenFile: async ee => {
+             const Me = Be.jU.from(await ee.arrayBuffer()),
+               {
+                 gameNameWithVariation: Ne,
+                 lobbyName: Qe
+               } = (0, Ee.c)();
+             await (0, ae.postBinaryWithMetricsCookiesAndCustomResponse)(`${Pe}/schematic/upload-schematic`, fe.C["upload-schematic"].toBuffer({
+               gameNameWithVariation: Ne,
+               lobbyName: Qe,
+               schematic: Me
+             }), {
+               retries: 1
+             }, ae.HttpPayloadType.json)
+           },
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2015-L2292` → after: `L514-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L514-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/263.js#L514-L542) · [Before (L2015-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/263.js#L2015-L2292)

```diff
-           children: [(0, Xx.jsx)(ix.e, {
-             name: fx ? "check" : zx ? "up-from-bracket" : "copy"
-           }), " ", Ix(fx ? "general:copied" : zx ? "worldSocial:share" : "general:copy")]
-         })]
-       })
-     }
-   },
-   39138: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Xx,
-       h: () => ix,
-       i: () => ox
-     });
-     var rx = Ox(716),
-       Kx = Ox(1360),
-       hx = Ox(1979),
- ... (262 more removed lines; see GitHub link above)
+           onClose: () => {
+             Fe("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === ee)(0, Ne.e)({
+           ownedSchematics: Array.isArray(Me) ? Me : Me.schematics,
+           currentWorldSchematicId: Array.isArray(Me) ? null : Me.currentWorldSchematicId,
+           onClose: () => {
+             Fe("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === ee) {
+           var ge;
+           const ee = null !== (ge = Me.schematic) && void 0 !== ge ? ge : Me;
+           (0, Ze.m)({
+             schematic: ee,
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264];
+ export const ids = [63, 264];
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   39270: (xx, Hx, Ox) => {
+   41153: (ee, Me, Pe) => {
+     var Be = {
+       "./combat_1.png": 41161,
+       "./dungeon_crumbling_crypt.png": 41163,
+       "./dungeon_frozen_hollow.png": 41171,
+       "./dungeon_wildwood_grove.png": 41178,
+       "./dungeons.png": 41180,
+       "./farming_1.png": 41187,
+       "./fishing_1.png": 41194,
+       "./hub.png": 41199,
+       "./island.png": 41204,
+       "./mining_1.png": 41207,
+       "./mining_1_bridge.png": 41209,
+       "./mining_1_gallery.png": 41218,
+       "./mining_1_hollow.png": 41222,
+       "./mining_1_village.png": 41226
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L6` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L40) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L6)

```diff
-       b: () => Px,
+       c: () => fe,
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9-L26` → after: `L43-L8485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L43-L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L43-L8485) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L9-L26)

```diff
-     var rx = Ox(3386),
-       Kx = Ox(1770),
-       hx = Ox(64),
-       cx = Ox(7781),
-       Jx = Ox(3238),
-       tx = Ox(1499),
-       Sx = Ox(2318),
-       Dx = Ox(2290),
-       ox = Ox(1778),
-       ix = Ox(1360),
-       Xx = Ox(39273),
-       Ix = Ox(1271),
-       jx = Ox.n(Ix),
-       Nx = Ox(1595),
-       Ax = Ox(1641),
-       fx = Ox(1468),
- ... (2 more removed lines; see GitHub link above)
+     const Be = new WeakMap;
+ 
+     function fe(ee, Me) {
+       return Be.set(ee, Me), ee
+     }
+ 
+     function Ee(ee) {
+       var Me;
+       return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
+     }
+   },
+   41104: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Be
+     });
+     class Be {
+ ... (8427 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L28` → after: `L8487-L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L8487-L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L8487-L8694) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L28)

```diff
-     function Px() {
+     function wN(ee) {
+       let {
+         controller: Me
+       } = ee;
+       const Pe = (0, kf.i)(cB, Me.getSnapshot()),
+         {
+           t: Be
+         } = (0, Kf.A)(),
+         fe = vf();
+       return Pe.enabled ? (0, df.jsx)(If.c, {
+         show: Pe.open,
+         close: Me.dismiss,
+         togglePointerLock: !1,
+         className: "SkyblockSkillsOverlay",
+         children: (0, df.jsxs)("section", {
+           className: "SkyblockSkillsPanel SkyblockAutographsPanel",
+ ... (192 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L31-L64` → after: `L8697-L8821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R8697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L8697-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L8697-L8821) · [Before (L31-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L31-L64)

```diff
-       } = (0, ix.D)(), [Hx, Ox] = (0, hx.useState)(!1), [Ix, Px] = (0, hx.useState)(null), [Wx, Yx] = (0, hx.useState)(1), [Fx, ux] = (0, hx.useState)(!1), [dx, Gx] = (0, hx.useState)(!1), bx = (0, hx.useRef)(0), Mx = (0, hx.useRef)(!1), Qx = (0, hx.useRef)(!1), mx = (0, hx.useRe … [truncated]
- 
-       function nx() {
-         const xx = null !== Ix && void 0 !== Ix ? Ix : "Rested Speed";
-         Sx.gameBridge.send("wakeUp", dx ? xx : null), sx.current = null, Ox(!1), Px(null), Yx(1), ux(!1), Gx(!1)
-       }
- 
-       function lx() {
-         return !Fx && (nx(), !0)
-       }
-       return (0, Kx.e)("PlayerPhysicsTypeUpdate", (xx => {
-         xx !== sx.current && (sx.current = xx, xx === cx.s.SLEEPING ? (Qx.current || (bx.current = Sx.gameBridge.lookup("cameraZoom", null), Qx.current = !0), Mx.current = !0, Sx.gameBridge.send("setCameraZoom", 3), Ox(!0), Yx(function() {
-           for (const xx of Sx.gameBridge.lookup("blocksStandingOn", null)) {
-             if (Xx.e.leafBeds.includes(xx)) return console.log(`Found leaf bed: ${xx}`), 1;
-             if (Xx.e.woolBeds.includes(xx)) return console.log(`Found woold bed: ${xx}`), 2;
-             if (Xx.e.strongBeds.includes(xx)) return console.log(`Found strong bed ${xx}`), 3
- ... (18 more removed lines; see GitHub link above)
+       } = (0, Kf.A)(), Be = (0, kf.i)(ZP, Me.getSnapshot());
+       if (!Be) return null;
+       const fe = "arrival" === Be.phase;
+       return (0, df.jsxs)("div", {
+         className: Bf()("SkyblockPortalTransit", {
+           Departure: !fe,
+           Arrival: fe
+         }),
+         style: {
+           "--portal-rgb": yN(Be.colour),
+           "--portal-duration": `${Be.durationMs}ms`
+         },
+         role: "status",
+         "aria-live": "polite",
+         children: [(0, df.jsx)("div", {
+           className: "SkyblockPortalTransitVeil",
+ ... (109 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L66-L67` → after: `L8823-L9182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R8823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L8823-L9182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L8823-L9182) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L66-L67)

```diff
-           children: (0, Tx.jsxs)("div", {
-             className: "SleepingOverlayBody",
+           children: (0, df.jsx)(Ff.d, {
+             itemName: "Gold Coin",
+             amount: 0
+           })
+         }, Ee))
+       }
+       return (0, df.jsx)("div", {
+         className: "SkyblockDailyRewardCoins",
+         children: fe
+       })
+     }
+ 
+     function qN(ee) {
+       let {
+         day: Me
+       } = ee;
+ ... (344 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L69-L87` → after: `L9184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9184) · [Before (L69-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L69-L87)

```diff
-               className: "SleepingOverlayPerkList",
-               children: Jx.k.map((Hx => (0, Tx.jsxs)(zx, {
-                 restedEffect: Hx,
-                 gJ: Ix,
-                 setChosenRestedEffect: Px,
-                 children: [(0, Tx.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, Tx.jsx)(Dx.e, {
-                     text: [{
-                       icon: Hx
-                     }]
-                   }), Jx.g[Hx].shortName]
-                 }), (0, Tx.jsx)("div", {
-                   className: "SleepingOverlayPerkDescription",
-                   children: xx(Jx.g[Hx].description, {
-                     time: Jx.g[Hx].effectLevelDurations[Wx] / 6e4
- ... (3 more removed lines; see GitHub link above)
+               className: "SkyblockMagmawardLowGlow"
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L89` → after: `L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9186) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L89)

```diff
-               className: "SleepingOverlayPerkBottom",
+               className: Bf()("SkyblockMagmawardFuelCounter", Be.pulse && `SkyblockMagmawardFuelCounter-${Be.pulse}`),
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L91-L133` → after: `L9188-L9506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9188-L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9188-L9506) · [Before (L91-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L91-L133)

```diff
-                 className: "SleepingOverlayPerkBottomSide"
-               }), (0, Tx.jsxs)(ox.g, {
-                 className: "SleepingOverlayWakeUpButton",
-                 onClick: xx => {
-                   dx ? nx() : (ux(!0), (0, Nx.X)((() => {
-                     ux(!1), Gx(!0)
-                   }), !0)), xx.stopPropagation()
-                 },
-                 loading: Fx,
-                 children: [!dx && (0, Tx.jsxs)(Tx.Fragment, {
-                   children: [(0, Tx.jsx)(Ax.e, {
-                     name: "film"
-                   }), " ", xx("classicGame:watchAdToGetRestedPerk")]
-                 }), dx && xx("classicGame:wakeUp")]
-               }), (0, Tx.jsxs)("div", {
-                 className: "SleepingOverlayPerkBottomSide",
- ... (27 more removed lines; see GitHub link above)
+                 className: "SkyblockMagmawardFuelIcon",
+                 children: (0, df.jsx)(Ff.d, {
+                   itemName: "Magmaward Fuel",
+                   amount: 0
+                 })
+               }), (0, df.jsx)("span", {
+                 className: "SkyblockMagmawardFuelCount SmallTextBold",
+                 children: Be.fuel
+               })]
+             }, `counter:${Be.pulseToken}`), "burn" === Be.pulse && (0, df.jsx)("span", {
+               className: "SkyblockMagmawardEmber SmallTextBold",
+               children: "-1"
+             }, `ember:${Be.pulseToken}`)]
+           }), fe && (0, df.jsx)("div", {
+             className: `SkyblockMagmawardCaption SkyblockMagmawardCaption-${fe.tone} SmallTextBold`,
+             children: fe.text
+ ... (303 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L137` → after: `L9510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9510) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L137)

```diff
-           })
+           })]
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L141-L150` → after: `L9577-L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9577-L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9577-L9772) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L141-L150)

```diff
-     const zx = (0, hx.memo)((function(xx) {
-       let {
-         children: Hx,
-         restedEffect: Ox,
-         gJ: rx,
-         setChosenRestedEffect: Kx
-       } = xx;
-       return Ox === rx ? (0, Tx.jsx)(ox.l, {
-         onClick: xx => {
-           xx.stopPropagation()
+ 
+     function KQ(ee) {
+       let {
+         controller: Me
+       } = ee;
+       return (0, df.jsxs)(df.Fragment, {
+         children: [(0, df.jsx)(Jf, {
+           controller: Me.map,
+           navigation: Me.navigation
+         }), (0, df.jsx)(Gf, {
+           controller: Me.skills,
+           surface: "menu"
+         }), (0, df.jsx)(xf, {
+           controller: Me.quests,
+           surface: "menu"
+         }), (0, df.jsx)(bE, {
+ ... (180 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L152-L155` → after: `L9774-L9777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9774-L9777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9774-L9777) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L152-L155)

```diff
-         children: Hx
-       }) : (0, Tx.jsx)(ox.h, {
-         onClick: xx => {
-           Kx(Ox), xx.stopPropagation()
+         2: {
+           count: 40,
+           rise: 3.5,
+           colour: [245, 209, 66]
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L157-L187` → after: `L9779-L9784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9779-L9784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9779-L9784) · [Before (L157-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L157-L187)

```diff
-         children: Hx
-       })
-     }))
-   },
-   43311: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => yx
-     });
-     var rx = Ox(17),
-       Kx = Ox(21),
-       hx = Ox(5268),
-       cx = Ox(390),
-       Jx = Ox(1975),
-       tx = Ox(9633),
-       Sx = Ox(5300),
-       Dx = Ox(10170),
- ... (15 more removed lines; see GitHub link above)
+         3: {
+           count: 64,
+           rise: 5,
+           colour: [206, 145, 206]
+         }
+       };
```

#### 15. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L189-L190` → after: `L9786-L9800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9786-L9800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9786-L9800) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L189-L190)

```diff
-       constructor() {
-         this.lostAtMs = null
+       constructor(ee) {
+         this.deps = ee, this.tell = null
+       }
+       receiveTell(ee) {
+         let {
+           biteTellTier: Me
+         } = ee;
+         this.tell = {
+           tier: Me,
+           atMs: this.deps.now(),
+           burst: !1
+         }, this.burstAtHook()
+       }
+       onLocalHookSettled() {
+         null !== this.tell && this.deps.now() - this.tell.atMs <= 500 && this.burstAtHook()
```

#### 16. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L192-L193` → after: `L9802-L9806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9802-L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9802-L9806) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L192-L193)

```diff
-       update(xx, Hx) {
-         return xx ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Hx, Hx - this.lostAtMs >= 250)
+       onLocalWaitEnded(ee) {
+         const Me = this.tell;
+         if (this.tell = null, !ee) return;
+         const Pe = null !== Me && this.deps.now() - Me.atMs <= 3e3 ? Me.tier : 0;
+         this.deps.vibrate(RQ[Pe])
```

#### 17. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L195-L196` → after: `L9808-L9853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9808-L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9808-L9853) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L195-L196)

```diff
-       reset() {
-         this.lostAtMs = null
+       burstAtHook() {
+         const ee = this.tell,
+           Me = this.deps.getLocalHookPosition();
+         null === ee || ee.burst || null === Me || (ee.burst = !0, this.deps.playParticles(function(ee, Me) {
+           let [Pe, Be, fe] = Me;
+           const {
+             count: Ee,
+             rise: Ne,
+             colour: Qe
+           } = uQ[ee], [Fe, ge, Ue] = Qe;
+           return {
+             texture: "glint",
+             pos1: [Pe - .3, Be, fe - .3],
+             pos2: [Pe + .3, Be + .2, fe + .3],
+             dir1: [-.6, Ne, -.6],
+             dir2: [.6, 1.4 * Ne, .6],
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L200-L201` → after: `L9863-L9864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9863-L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9863-L9864) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L200-L201)

```diff
-       constructor(xx, Hx) {
-         this.press = xx, this.release = Hx, this.downAtMs = null, this.token = null, this.latched = !1
+       constructor(ee) {
+         this.host = ee, this.lava = [], this.loop = null, this.nextUpdateAt = 0
```

#### 19. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L203-L205` → after: `L9866-L9867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9866-L9867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9866-L9867) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L203-L205)

```diff
-       update(xx, Hx, Ox, rx) {
-         if (xx && null === this.downAtMs) return this.downAtMs = Ox, this.latched = rx, void(this.token = this.press(rx));
-         null !== this.downAtMs && (this.latched ? xx && this.end() : !Hx && Ox - this.downAtMs >= 40 && this.end())
+       ZK(ee) {
+         this.lava = ee, this.nextUpdateAt = 0
```

#### 20. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L207-L208` → after: `L9869-L9878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9869-L9878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9869-L9878) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L207-L208)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+       IK() {
+         var ee;
+         const Me = this.host.now();
+         if (Me < this.nextUpdateAt) return;
+         this.nextUpdateAt = Me + 250;
+         const Pe = this.host.playerPosition(),
+           Be = Pe && this.findNearest([Pe[0], Pe[1] + vQ, Pe[2]]);
+         if (!Be || Be.distance >= 40) return void this.stop();
+         const fe = .5 * Math.min(1, (40 - Be.distance) / 8);
+         this.loop ? this.loop.setRelativeVolume(fe) : this.loop = this.host.play("lavaFlow", fe, Be.position, 40 + vQ, 9, !0), null === (ee = this.loop) || void 0 === ee || ee.setPosition(Be.position)
```

#### 21. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L210-L211` → after: `L9880-L9881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9880-L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9880-L9881) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L210-L211)

```diff
-       unlatch() {
-         this.latched = !1
+       dispose() {
+         this.stop(), this.lava = []
```

#### 22. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L213-L214` → after: `L9883-L9885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9883-L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9883-L9885) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L213-L214)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       stop() {
+         var ee;
+         null === (ee = this.loop) || void 0 === ee || ee.stop(), this.loop = null
```

#### 23. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L216-L218` → after: `L9887-L9900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9887-L9900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9887-L9900) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L216-L218)

```diff
-       end() {
-         const xx = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(xx)
+       findNearest(ee) {
+         let Me = -1,
+           Pe = 1 / 0;
+         for (let Be = 0; Be < this.lava.length; Be += 3) {
+           const fe = this.lava[Be] - ee[0],
+             Ee = this.lava[Be + 1] - ee[1],
+             Ne = this.lava[Be + 2] - ee[2],
+             Qe = fe * fe + Ee * Ee + Ne * Ne;
+           Qe < Pe && (Pe = Qe, Me = Be)
+         }
+         return Me < 0 ? null : {
+           position: [this.lava[Me], this.lava[Me + 1], this.lava[Me + 2]],
+           distance: Math.sqrt(Pe)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L222-L302` → after: `L9906-L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9906-L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9906-L9911) · [Before (L222-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L222-L302)

```diff
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       bx = xx => {
-         let Hx = null;
-         const Ox = new Fx.c,
-           rx = () => {
-             Hx && (((xx, Hx, Ox) => {
-               switch (Ox.kind) {
-                 case "reload":
-                   return void Hx.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void Hx.specialActionUp(Ox.action);
-                 case "customButton":
-                   return void Px.gameBridge.send("pressCustomButton", {
-                     id: Ox.id,
- ... (65 more removed lines; see GitHub link above)
+       "Grey Portal": "Gray"
+     };
+     for (const yQ of Ke.Gc) oQ[`${yQ} Portal`] = yQ;
+     const wQ = Object.keys(oQ),
+       JQ = Object.fromEntries(wQ.map((ee => [ee, (0, Ke.S)(Ke.D[`${(0,Ke.De)(oQ[ee])}Team`])])));
+     Object.fromEntries(wQ.map((ee => [ee, Ke.D[`${(0,Ke.De)(oQ[ee])}UiText`]])));
```

#### 25. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L304-L311` → after: `L9913-L9914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9913-L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9913-L9914) · [Before (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L304-L311)

```diff
-       constructor(xx) {
-         this.bodies = xx, this.gesture = new Fx.c, this.zoomBodies = null
-       }
-       update(xx, Hx, Ox, rx, Kx) {
-         if (!Kx) return this.release(), xx.wasPressed(Hx);
-         if (null !== this.zoomBodies) return xx.isHeld(Hx) || this.endZoom(), !1;
-         const hx = this.gesture.update(xx.wasPressed(Hx), xx.isHeld(Hx), Ox, rx);
-         return "hold" === hx && xx.isHeld(Hx) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === hx
+       constructor(ee, Me) {
+         this.presentation = ee, this.portal = Me, this.unlocked = void 0
```

#### 26. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L313-L314` → after: `L9916-L9953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9916-L9953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9916-L9953) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L313-L314)

```diff
-       release() {
-         this.gesture.release(), this.endZoom()
+       ZK(ee) {
+         const Me = !1 === this.unlocked && ee;
+         this.unlocked = ee, this.IK();
+         const {
+           min: Pe,
+           max: Be,
+           unlockedBlock: fe
+         } = this.portal;
+         if (Me && this.presentation.hasChunk(...Pe)) {
+           const [ee, Me, Ee] = JQ[fe];
+           this.presentation.playParticles({
+             pos1: [...Pe],
+             pos2: Be.map((ee => ee + 1)),
+             dir1: [-1, 0, -1],
+             dir2: [1, 1, 1],
+             texture: "glint",
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L316` → after: `L9955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9955) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L316)

```diff
-       endZoom() {
+       IK() {
```

#### 28. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L318` → after: `L9957-L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9957-L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9957-L9964) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L318)

```diff
-         null === (xx = this.zoomBodies) || void 0 === xx || xx.zoom(!1), this.zoomBodies = null
+         const Me = this.unlocked ? this.portal.unlockedBlock : null !== (ee = this.portal.lockedBlock) && void 0 !== ee ? ee : "Light Gray Portal",
+           {
+             min: Pe,
+             max: Be
+           } = this.portal;
+         for (let fe = Pe[0]; fe <= Be[0]; fe++)
+           for (let ee = Pe[1]; ee <= Be[1]; ee++)
+             for (let Ee = Pe[2]; Ee <= Be[2]; Ee++) this.presentation.hasChunk(fe, ee, Ee) && this.presentation.bI(fe, ee, Ee) !== Me && this.presentation.HO(fe, ee, Ee, Me)
```

#### 29. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L321-L329` → after: `L9967-L9976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9967-L9976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9967-L9976) · [Before (L321-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L321-L329)

```diff
-     var wx = Ox(10125),
-       Bx = Ox(10191);
-     const Zx = () => wx.d[(0, ix.h)().tapHoldTime].wheelMs,
-       gx = () => ((0, Dx.e)(), (0, Bx.c)("controllerMenuKey")),
-       Cx = (xx, Hx, Ox) => new dx((Ox => {
-         const rx = xx.bodies();
-         return {
-           bodies: rx,
-           press: Hx(rx, Ox)
+     var lQ = Pe(41143);
+     Pe(41120);
+     const GQ = {
+         farming_1: {
+           raises: ee => "NPC" === ee.type && "chef" === ee.variation,
+           rise: .4
+         },
+         fishing_1: {
+           raises: ee => "Draugr Warper" === ee.type,
+           rise: .4
```

#### 30. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L331` → after: `L9978-L9979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9978-L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9978-L9979) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L331)

```diff
-       }), (xx => {
+       },
+       VQ = (ee, Me, Pe, fe) => {
```

#### 31. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L333-L334` → after: `L9981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9981) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L333-L334)

```diff
-           bodies: Hx,
-           press: rx
+           localPlayerId: Ee
```

#### 32. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L336-L388` → after: `L9983-L9987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9983-L9987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9983-L9987) · [Before (L336-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L336-L388)

```diff
-         Ox(Hx, rx)
-       })),
-       kx = {
-         running: !1,
-         latchedAtMs: -1 / 0
-       },
-       yx = xx => {
-         const Hx = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
- ... (37 more removed lines; see GitHub link above)
+         const Ne = new Mf({
+           translate: (ee, Me) => (0, Kf.v)(SQ.e.get().getCurrentLanguageCode(), ee, Me),
+           translateWithIcons: (ee, Me) => (0, Kf.q)(SQ.e.get().getCurrentLanguageCode(), ee, Me),
+           setMenuOpen: ee => {
+             ee ? (0, He.I)() : (0, He.n)()
```

#### 33. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L390-L428` → after: `L9989-L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9989-L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9989-L9991) · [Before (L390-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L390-L428)

```diff
-           jH = function() {
-             let rx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             IH(), JH = !1, rx || (hH = !1, Ox = kx, Object.assign(Hx, {
-               x: 0,
-               y: 0,
-               magnitude: 0,
-               headingOffset: 0,
-               jumpHeld: !1,
-               jumpPressed: !1,
-               running: !1,
-               sprintHeld: !1
-             }), xx.stopMoving())
-           };
-         let NH = !1;
-         const AH = function(rx, hx, cx) {
-             let Jx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
- ... (23 more removed lines; see GitHub link above)
+           dismissMenu: He.r,
+           publishSkills: ee => {
+             qe.i.cU(YM, ee, !0)
```

#### 34. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L430-L434` → after: `L9993-L9994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9993-L9994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9993-L9994) · [Before (L430-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L430-L434)

```diff
-           fH = (xx, Hx) => {
-             const Ox = (0, tx.j)("chat");
-             if ("off" === (0, ix.h)().quickChat) return void(xx.wasPressed(Ox) && (ox.b.consumeButton(Ox), Kx.j.ao(mx.e)));
-             const rx = vx.update(xx.wasPressed(Ox), xx.isHeld(Ox), Hx, Zx());
-             "tap" === rx || "hold" === rx && null === (0, jx.d)() ? Kx.j.ao(mx.e) : "hold" === rx && (ox.b.consumeButton(Ox), Kx.j.ao(Tx.q))
+           publishQuests: ee => {
+             qe.i.cU(qM, ee, !0)
```

#### 35. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L436-L446` → after: `L9996-L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9996-L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L9996-L10034) · [Before (L436-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L436-L446)

```diff
-           TH = (Hx, Ox) => {
-             ((xx, Hx) => {
-               const Ox = (0, fx.d)(),
-                 rx = (0, tx.j)("emoteWheel");
-               if ("wheel" === (0, ix.h)().emoteButton) return xx.wasPressed(rx) && (ox.b.consumeButton(rx), Kx.j.ao("requestEmoteWheelPadOpen", !0)), (0, fx.d)() !== Ox;
-               const hx = xH.update(xx.wasPressed(rx), xx.isHeld(rx), Hx, Zx());
-               return "tap" === hx ? Kx.j.ao("requestEmoteRepeatLast") : "hold" === hx && (ox.b.consumeButton(rx), Kx.j.ao("requestEmoteWheelPadOpen", !1)), (0, fx.d)() !== Ox
-             })(Hx, Ox) || fH(Hx, Ox), Hx.wasPressed((0, tx.j)("inventory")) && (ox.b.consumeButton((0, tx.j)("inventory")), (0, Jx.K)(gx(), "inventory", xx.hasFullInventory())), Hx.wasPressed((0, tx.j)("pause")) && (ox.b.consumeButton((0, tx.j)("pause")), (0, Sx.b)() === cx.m.SOC … [truncated]
-               if ("shop" === (0, nx.c)()) return Kx.j.ao(lx.i), void(0, Jx.G)(xx, cx.m.SHOP, !0);
-               (0, Jx.M)(xx, Hx, (0, sx.p)())
-             })(gx(), xx.hasLobbyTab()))
+           publishQuestNotification: ee => {
+             qe.i.cU(zM, ee, !0)
+           },
+           publishDungeons: ee => {
+             qe.i.cU(jM, ee, !0)
+           },
+           publishCollections: ee => {
+             qe.i.cU(RP, ee, !0)
+           },
+           publishMap: ee => {
+             qe.i.cU(ge, ee, !0)
+           },
+           publishHud: ee => {
+             qe.i.cU(hB, ee, !0)
+           },
+           publishPortalTransit: ee => {
+ ... (23 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L449-L480` → after: `L10128-L10133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10128-L10133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10128-L10133) · [Before (L449-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L449-L480)

```diff
-             const rx = xx.bodies();
-             ((Hx, Ox) => {
-               const rx = (0, tx.j)("attack"),
-                 Kx = Hx.wasPressed(rx);
-               Kx && !rH.isLatched() && (Gx = xx.targetsBlock()), rH.update(Kx, Hx.isHeld(rx), Ox, "toggle" === (0, ix.h)().attackMode), rH.isLatched() && Gx ? Bx.update(xx.targetsBlock(), Ox) && rH.unlatch() : Bx.reset(), (0, qx.e)(rH.isLatched())
-             })(Hx, Ox), KH.update(Hx.wasPressed((0, tx.j)("use")), Hx.isHeld((0, tx.j)("use")), Ox, !1), SH.update(Hx.isHeld((0, tx.j)("hotbarPrevious")), Ox) && xx.scrollHotbar(-1), DH.update(Hx.isHeld((0, tx.j)("hotbarNext")), Ox) && xx.scrollHotbar(1), ((Hx, Ox, rx) => {
-               const Kx = (0, tx.j)("perspective"),
-                 hx = (0, tx.j)("pickBlock"),
-                 cx = xx.pickBlockAllowed();
-               (0, Lx.d)(cx && !iH && xx.targetsBlock());
-               const Jx = () => {
-                 Ox.pickBlock() && (iH = !0, (0, Lx.d)(!1))
-               };
-               if (!cx || hx !== Kx) return oH.release(), Hx.wasPressed(Kx) && Ox.swapCameraZoom(), void(cx && Hx.wasPressed(hx) && Jx());
-               const Sx = oH.update(Hx.wasPressed(hx), Hx.isHeld(hx), rx, Zx());
-               "tap" === Sx ? Jx() : "hold" === Sx && Ox.swapCameraZoom()
- ... (16 more removed lines; see GitHub link above)
+             null !== ye && void 0 !== ye && ye.raises(Me) && we.setNametagOffset(ee, ye.rise)
+           },
+           Ye = new ZQ({
+             getLocalHookPosition: () => {
+               const ee = pe.getLocalHook();
+               return null !== ee && we.checkValid(ee) ? we.pI(ee) : null
```

#### 37. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L482-L487` → after: `L10135-L10136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10135-L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10135-L10136) · [Before (L482-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L482-L487)

```diff
-             onFrame: xx => {
-               const Hx = performance.now(),
-                 Ox = (0, ix.h)(),
-                 rx = (0, ex.q)(xx, (0, ex.h)(Ox, (0, tx.j)("pause"), (0, px.b)().isSupported())),
-                 Kx = (0, ex.g)(rx, Ox.swapSticks);
-               return (0, Xx.k)() ? (JH = !1, (0, Nx.f)() ? (tH = !1, yx.update(Kx.look, Ox, rx.isHeld((0, tx.j)("use"))), AH(rx, Kx.move, Hx), void aH(rx, Hx)) : (tH || (tH = !0, Dx.lostToPadScreen(), jH()), void fH(rx, Hx))) : (JH || (IH(), JH = !0), void AH(rx, Kx.move, Hx))
+             playParticles: ee => {
+               we.playParticleEffect(ee)
```

#### 38. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L489-L490` → after: `L10138-L10139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10138-L10139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10138-L10139) · [Before (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L489-L490)

```diff
-             onDeactivate: xx => {
-               (0, Xx.k)() && Dx.lostToPadScreen(), jH(xx)
+             vibrate: ee => {
+               ze.f.play("fishBite", ee)
```

#### 39. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L492-L494` → after: `L10141-L10172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10141-L10172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10141-L10172) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L492-L494)

```diff
-             onPeekFrame: Hx => {
-               (0, Xx.k)() && (0, Nx.f)(Qx.f) && xx.hasPlayer() ? AH(Hx, (0, ex.g)(Hx, (0, ix.h)().swapSticks).move, performance.now(), !0) : jH()
-             }
+             now: () => performance.now()
+           }),
+           pe = new mQ({
+             getLineOwner: ee => we.checkValid(ee) ? we.getLineOwner(ee) : null,
+             isLocalPlayer: ee => we.isLocalPlayer(ee),
+             getHookPosition: ee => {
+               const [Me, , Pe] = we.pI(ee);
+               return [Me, Pe]
+             },
+             isHushWaiting: () => {
+               var ee;
+               return "waiting" === (null === (ee = Ne.hushWait.getSnapshot()) || void 0 === ee ? void 0 : ee.phase)
+             },
+             onCastLanded: (ee, Me) => {
+               Ne.tideCharts.castLanded(ee, Me)
+             },
+ ... (16 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L496-L504` → after: `L10174-L10290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10174-L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10174-L10290) · [Before (L496-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L496-L504)

```diff
-           zH = (0, Qx.e)(xx),
-           WH = (() => {
-             const xx = Kx.j.subscribe(Mx.b, (xx => {
-               !xx && (0, Xx.k)() && "inGame" === rx.b.get("gameState") && Kx.j.ao("showBottomMessage", {
-                 message: [{
-                   translationKey: "controller:disconnected"
-                 }],
-                 timeoutLength: 3e3,
-                 type: "Warning"
+           je = new Map;
+         let se;
+         return {
+           onCreate: ee => {
+             if (we = ee, Xe = new aQ.SkyblockEntityFacing(ee, ye ? We : null), Ne.portalTransit.resumeArrival(null !== Pe && void 0 !== Pe ? Pe : null), (null !== Pe && void 0 !== Pe ? Pe : Be) === Be) {
+               let ee = -1 / 0;
+               se = qe.i.subscribe("toggleMenu", (Me => {
+                 const Pe = performance.now();
+                 "inventory|Workbench" !== Me || "cross_to_hub" !== Ne.quests.getTrackedQuestId() || Pe - ee < 1e4 || (ee = Pe, we.sendCommand("skyblockWorkbenchOpened"))
+               }))
+             }
+             for (const [Be, fe] of Object.entries(null !== (Me = le[null !== Pe && void 0 !== Pe ? Pe : ""]) && void 0 !== Me ? Me : {})) {
+               var Me;
+               je.set(Be, new XQ({
+                 hasChunk: (Me, Pe, Be) => ee.isBlockInLoadedChunk(Me, Pe, Be),
+                 bI: (Me, Pe, Be) => ee.blockIdToBlockName(ee.getBlockId(Me, Pe, Be)),
+ ... (101 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L507-L508` → after: `L10348-L10350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10348-L10350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10348-L10350) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L507-L508)

```diff
-             return () => {
-               Kx.j.unsubscribe(xx)
+             if ("skyblockBurrowDoor" === ee) {
+               for (const [ee, Pe, Be, fe] of Me) we.HO(ee, Pe, Be, fe);
+               return
```

#### 42. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L510-L512` → after: `L10352-L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10352-L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10352-L10448) · [Before (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L510-L512)

```diff
-           })();
-         return () => {
-           jH(), xx.uninstall(), (0, Rx.h)(!1), (0, Lx.d)(!1), Kx.j.unsubscribe(Px), Kx.j.unsubscribe(OH), PH(), zH(), WH(), yx.uninstall()
+             if ("skyblockHud" === ee) Ne.receiveHud(Me);
+             else if ("skyblockMap" === ee) Ne.map.ZK(Me);
+             else if (ee === xe.f) Ne.skills.ZK(Me);
+             else if (ee === Ae && "dialogue" === Me.kind) Ne.dialogue.ZK(Me);
+             else if (ee === Ae) Ne.quests.ZK(Me);
+             else if ("skyblockDungeons" === ee) Ne.dungeons.ZK(Me);
+             else if ("sbCollections" === ee) Ne.collections.ZK(Me);
+             else if ("skyblockQuestGraph" === ee) Ne.questGraph.ZK(Me);
+             else {
+               if ("skyblockAutographs" !== ee) return;
+               Ne.autographs.ZK(Me)
+             }
+             if (!Fe && Ne.map.getSnapshot().enabled) {
+               const ee = (0, Ie.v)({
+                   id: "skyblockMap",
+                   order: 3,
+ ... (81 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L516` → after: `L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10452) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L516)

```diff
-   43303: (xx, Hx, Ox) => {
+   41101: (ee, Me, Pe) => {
```

#### 44. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L518-L520` → after: `L10454-L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10454-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10454-L10455) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L518-L520)

```diff
-       d: () => Ix,
-       e: () => Nx,
-       f: () => Xx
+       c: () => Ee,
+       g: () => fe
```

#### 45. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L522-L547` → after: `L10457-L10471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10457-L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10457-L10471) · [Before (L522-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L522-L547)

```diff
-     var rx = Ox(1499),
-       Kx = Ox(5268),
-       hx = Ox(10265),
-       cx = Ox(39270),
-       Jx = Ox(2058),
-       tx = Ox(1358),
-       Sx = Ox(9672),
-       Dx = Ox(10180),
-       ox = Ox(10291);
-     const ix = {
-         emoteWheel: hx.f,
-         quickChatWheel: Dx.e,
-         actionWheel: ox.o
-       },
-       Xx = Object.keys(ix),
-       Ix = "dead",
- ... (10 more removed lines; see GitHub link above)
+     var Be = Pe(349);
+     const fe = (0, Be.yb)([0, 0, -1]),
+       Ee = [{
+         name: "S",
+         bearing: (0, Be.yb)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, Be.yb)([-1, 0, 0])
+       }, {
+         name: "N",
+         bearing: fe
+       }, {
+         name: "W",
+         bearing: (0, Be.yb)([1, 0, 0])
+       }]
```

#### 46. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L549` → after: `L10473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10473) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L549)

```diff
-   43301: (xx, Hx, Ox) => {
+   41099: (ee, Me, Pe) => {
```

#### 47. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L553-L558` → after: `L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10476) · [Before (L553-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L553-L558)

```diff
-       g: () => Jx,
-       h: () => Dx,
-       j: () => cx,
-       k: () => hx,
-       o: () => Sx,
-       q: () => ox
+       i: () => Ee
```

#### 48. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L560-L574` → after: `L10478-L10488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10478-L10488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10478-L10488) · [Before (L560-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L560-L574)

```diff
-     var rx = Ox(9623);
-     class Kx {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(xx, Hx, Ox) {
-         const Kx = (0, rx.m)(xx, Hx.lookDeadzone);
-         if (Math.hypot(Kx.x, Kx.y) < .9 || Math.abs(Kx.x) < Math.abs(Kx.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Ox);
-         const hx = (cx = Hx.lookSensitivityX, Math.min(1, 100 / cx));
-         var cx;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Ox - this.fullTiltSinceMs - 250 * hx) / (200 * hx)))
-       }
-       reset() {
-         this.fullTiltSinceMs = null
+     var Be = Pe(41101);
+ 
+     function fe(ee, Me, Pe) {
+       return [100 * (Pe.mapMaxX - ee) / (Pe.mapMaxX - Pe.mapMinX), 100 * (Me - Pe.mapMinZ) / (Pe.mapMaxZ - Pe.mapMinZ)]
+     }
+ 
+     function Ee(ee, Me, Pe, Ee) {
+       const [Ne, Qe] = fe(ee, Me, Ee), Fe = Be.g - Pe;
+       return {
+         rotation: Fe,
+         transform: `rotate(${Fe}rad) translate(-${Ne}%, -${Qe}%)`
```

#### 49. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L660` → after: `L10492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10492) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L660)

```diff
-   43320: (xx, Hx, Ox) => {
+   38809: (ee, Me, Pe) => {
```

#### 50. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L662` → after: `L10494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10494) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L662)

```diff
-       b: () => Kx,
+       e: () => fe,
```

#### 51. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L665-L705` → after: `L10497-L10498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10497-L10498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10497-L10498) · [Before (L665-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L665-L705)

```diff
-     const rx = xx => {
-       let {
-         mode: Hx,
-         sneakHeld: Ox,
-         sneakPressed: rx,
-         sneakTogglePressed: Kx,
-         descending: hx,
-         canCrouch: cx,
-         toggled: Jx
-       } = xx;
-       return cx ? hx ? {
-         crouchHeld: Ox,
-         toggled: !1
-       } : "hold" === Hx ? {
-         crouchHeld: Ox,
-         toggled: Kx ? !Jx : Jx
- ... (25 more removed lines; see GitHub link above)
+     const Be = "skyblockSkills",
+       fe = "skills_test_gym"
```

#### 52. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L707-L708` → after: `L10500-L10501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10500-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10500-L10501) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L707-L708)

```diff
-   43290: (xx, Hx, Ox) => {
-     Ox(10338)
+   41161: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/combat_1.72ac23641446e4f80923.png"
```

#### 53. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L710-L801` → after: `L10503-L10540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R10503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L10503-L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/264.js#L10503-L10540) · [Before (L710-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/264.js#L710-L801)

```diff
-   43298: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Tx
-     });
-     var rx = Ox(21),
-       Kx = Ox(10265),
-       hx = Ox(10281),
-       cx = Ox(9633),
-       Jx = Ox(9663),
-       tx = Ox(9647),
-       Sx = Ox(43301),
-       Dx = Ox(43303),
-       ox = Ox(9672),
-       ix = Ox(9623),
-       Xx = Ox(10180),
-       Ix = Ox(10291);
- ... (76 more removed lines; see GitHub link above)
+   41163: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/dungeon_crumbling_crypt.39389aef74bd36e64180.png"
+   },
+   41171: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/dungeon_frozen_hollow.042bf06d2cfd2c68c7e6.png"
+   },
+   41178: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/dungeon_wildwood_grove.d5115bf7a4d3fc811ff4.png"
+   },
+   41180: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/dungeons.6836b40c30687755a545.png"
+   },
+   41187: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/farming_1.88c6a10630aed3ef8195.png"
+   },
+   41194: (ee, Me, Pe) => {
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L4-L6)

```diff
-   40805: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Ix
+   38813: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => be
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L607` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L8-L21) · [Before (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L8-L607)

```diff
-     var rx = Ox(212),
-       Kx = Ox(40011);
-     const hx = 1.2,
-       cx = {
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
-         Rc: .5,
- ... (584 more removed lines; see GitHub link above)
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(1780),
+       Ne = Pe(1242),
+       Qe = Pe(928),
+       Fe = Pe(1355),
+       ge = Pe(1702),
+       Ue = Pe(1769),
+       Ke = Pe(5041),
+       ke = Pe(1585),
+       ie = Pe(4952),
+       de = Pe(3783),
+       me = Pe(1456);
+     const Oe = 2;
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L610-L773` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L24-L29) · [Before (L610-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L610-L773)

```diff
-       return Xx[xx]
-     }
-   },
-   39406: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => rx
-     });
-     const rx = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
- ... (148 more removed lines; see GitHub link above)
+       return "firstPartyGame" === ee.type ? {
+         type: "game",
+         gameNameWithVariation: ee.gameNameWithVariation
+       } : {
+         type: "preview",
+         preview: ee.preview
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L788-L800` → after: `L33-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L33-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L33-L48) · [Before (L788-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L788-L800)

```diff
-     function Ax(...xx) {
-       return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = function(...xx) {
-         for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[5]] = 'Ye4[lAPSv)H|`%Csbrf/RJtu7h~;.oXUiNEj=!5*qD^dO{+8M&]WzIT9aKmG$VgB,_Q"L}Zp26nw0kc><y3@?#x(:1F', xx[Nx[0]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[Nx[0]].length, xx[-Nx[10]] = [], xx[Nx[8]] = Nx[1], xx[-Nx[9]] = Nx[1], xx[Nx[7]] = -N … [truncated]
-           if (xx[Nx[6]] = xx[Nx[5]].indexOf(xx[Nx[0]][xx[-Nx[3]]]), xx[Nx[6]] !== -Nx[2])
-             if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
-             else {
-               Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[8]] |= xx[Nx[7]] << xx[-Nx[9]], xx[-Nx[9]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
-               do {
-                 Gx(xx[-Nx[10]].push(xx[Nx[8]] & Nx[12]), xx[Nx[8]] >>= Nx[11], xx[-Nx[9]] -= Nx[11])
-               } while (xx[-Nx[9]] > Nx[26]);
-               xx[Nx[7]] = -Nx[2]
-             } return xx[Nx[7]] > -Nx[2] && xx[-Nx[10]].push((xx[Nx[8]] | xx[Nx[7]] << xx[-Nx[9]]) & Nx[12]), fx(xx[-Nx[10]])
-       }(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
+     function ue(ee) {
+       let {
+         game: Me,
+         disabled: Pe,
+         showPlaceholder: Be
+       } = ee;
+       return null !== Me ? (0, me.jsx)(ie.h, {
+         source: Re(Me),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         disabled: Pe,
+         entrySource: "customGamePlace"
+       }) : Be ? (0, me.jsx)(ie.e, {
+         gameWidth: "100%",
+         useLongRatio: !0
+       }) : null
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L803-L804` → after: `L51-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L51-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L51-L98) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L803-L804)

```diff
-     function fx(...xx) {
-       return xx[Nx[13]] = Nx[2], typeof Dx !== Nx[18] && Dx ? (new Dx).decode(new ox(xx[Nx[1]])) : typeof ix !== Nx[18] && ix ? ix.from(xx[Nx[1]]).toString("utf-8") : jx(xx[Nx[1]])
+     function Ze(ee) {
+       var Me;
+       let {
+         category: Pe,
+         title: Be,
+         tintColour: fe,
+         layout: Ee,
+         gameCount: Ne,
+         games: Qe,
+         landscape: Fe = !1
+       } = ee;
+       const {
+         followsLeader: ge
+       } = (0, de.f)(), Ke = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.slice(0, Ne)) && void 0 !== Me ? Me : [], ie = {
+         "--custom-game-place-tint": fe
+       }, Re = Ee.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", Ze = Ee.bigTiles ? 1 : Oe;
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L807-L1044` → after: `L126-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L126-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L126-L137) · [Before (L807-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L807-L1044)

```diff
-     function Tx() {}
-     Gx(Jx = {}, tx = ["r$w~n}@K]Bi>~Vd*:_3WbyvXXJ[)+hy~lfB6M*0`HG)%2[", 'gUfWpnnf]`I<`$#j"M#l', "/TEkupsD4)T}_MTEB_Ficys%H9f}xyQr~ukp58[(oJ~_O;P", "]UNP9ZlmM`", "vK:)3z:q<I6I85oo1[A]f=MXkI$k;5`", "+P%S~#0+kGI<hA1^a)+.X8tm0CE", "*_`n`9TqL,WJ>~xt1GQI|xDjP", "W`Z.7@W%SHh[GCiuUPcUm${ … [truncated]
-       Gx(xx[Nx[13]] = Nx[1], xx[-Nx[16]] = [function() {
-         return globalThis
-       }, function() {
-         return global
-       }, function() {
-         return window
-       }, function() {
-         return new Function("return this")()
-       }], xx[Nx[14]] = Nx[19], xx[Nx[15]] = []);
-       try {
-         Gx(xx[Nx[14]] = Object, xx[Nx[15]][Nx[28]]("".__proto__.constructor.name))
-       } catch (tx) {}
-       xx: for (xx[Nx[4]] = Nx[1]; xx[Nx[4]] < xx[-Nx[16]][Nx[13]]; xx[Nx[4]]++) try {
-         for (xx[Nx[14]] = xx[-Nx[16]][xx[Nx[4]]](), xx[Nx[17]] = Nx[1]; xx[Nx[17]] < xx[Nx[15]][Nx[13]]; xx[Nx[17]]++)
- ... (222 more removed lines; see GitHub link above)
+     function re(ee) {
+       let {
+         place: Me,
+         categories: Pe
+       } = ee;
+       return Se[Me]((ee => {
+         const Me = Pe[ee];
+         return (0, me.jsx)(Ze, {
+           ...Me,
+           landscape: !0
+         }, Me.id)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1046-L1191` → after: `L139-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L139-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L139-L160) · [Before (L1046-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L1046-L1191)

```diff
-     cx = (...xx) => {
-       function Hx(...xx) {
-         return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = function(...xx) {
-           for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[5]] = 'i+5"6(178/.,_>]w;vWCY)B%9Jt|&LdRVxMmGs:reH3pEIoc0y#<l`{fOXj~DS=h^U}b$@ZT*q!4FAPQ2u?gkKzanN[', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[Nx[52]].length, xx[Nx[43]] = [], xx[Nx[42]] = Nx[1], xx[Nx[24]] = Nx[1], xx[Nx[7]]  … [truncated]
-             if (xx[Nx[6]] = xx[Nx[5]].indexOf(xx[Nx[52]][xx[Nx[11]]]), xx[Nx[6]] !== -Nx[2])
-               if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
-               else {
-                 Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[42]] |= xx[Nx[7]] << xx[Nx[24]], xx[Nx[24]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
-                 do {
-                   Gx(xx[Nx[43]].push(xx[Nx[42]] & Nx[12]), xx[Nx[42]] >>= Nx[11], xx[Nx[24]] -= Nx[11])
-                 } while (xx[Nx[24]] > Nx[26]);
-                 xx[Nx[7]] = -Nx[2]
-               } return xx[Nx[7]] > -Nx[2] && xx[Nx[43]].push((xx[Nx[42]] | xx[Nx[7]] << xx[Nx[24]]) & Nx[12]), fx(xx[Nx[43]])
-         }(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
-       }
-       xx[Nx[13]] = Nx[11];
- ... (130 more removed lines; see GitHub link above)
+     const Ie = {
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

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1193-L1194` → after: `L162-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L162-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L162-L185) · [Before (L1193-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L1193-L1194)

```diff
-           function Ux(...xx) {
-             return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = Rx(tx[xx[Nx[1]]]) : Jx[xx[Nx[1]]]
+     function be() {
+       var ee;
+       const {
+         t: Me
+       } = (0, Fe.A)(), Pe = (0, Ee.A)(), Be = (0, De.i)(), ke = (0, Ke.e)({
+         refresh: !0
+       }), ie = Pe.customGamePlace;
+       if (!(0, Ne.k)(ie)) return (0, me.jsx)(Ue.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const de = Qe.d[ie],
+         Oe = Ne.c[ie],
+         Re = null !== (ee = null === ke || void 0 === ke ? void 0 : ke[ie]) && void 0 !== ee ? ee : null,
+         ue = Ie[ie],
+         Se = Oe.map(((ee, Pe) => {
+           var Be;
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1196-L1237` → after: `L187-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L187-L195) · [Before (L1196-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L1196-L1237)

```diff
- 
-           function qx() {
-             module.exports = async (xx = () => {
-               throw new Error(Ux(181))
-             }) => {
-               function Hx(...xx) {
-                 return xx[Nx[13]] = Nx[2], typeof Jx[xx[Nx[1]]] === Nx[18] ? Jx[xx[Nx[1]]] = function(...xx) {
-                   for (Gx(xx[Nx[13]] = Nx[2], xx[Nx[2]] = 'cuLjUVXnFKZA3S]4O5~/Q7^t2kp#9TxgibI(>qC@o;D`EBYW)*_v=61?e,d|<+%.[ym$sz0fh:R!wNM{PaHlG8"}Jr&', xx[Nx[52]] = "" + (xx[Nx[1]] || ""), xx[Nx[4]] = xx[Nx[52]].length, xx[Nx[43]] = [], xx[Nx[42]] = Nx[1], xx[-Nx[114]] = Nx[1],  … [truncated]
-                     if (xx[Nx[6]] = xx[Nx[2]].indexOf(xx[Nx[52]][xx[Nx[11]]]), xx[Nx[6]] !== -Nx[2])
-                       if (xx[Nx[7]] < Nx[1]) xx[Nx[7]] = xx[Nx[6]];
-                       else {
-                         Gx(xx[Nx[7]] += xx[Nx[6]] * Nx[30], xx[Nx[42]] |= xx[Nx[7]] << xx[-Nx[114]], xx[-Nx[114]] += (xx[Nx[7]] & Nx[31]) > Nx[32] ? Nx[33] : Nx[34]);
-                         do {
-                           Gx(xx[Nx[43]].push(xx[Nx[42]] & Nx[12]), xx[Nx[42]] >>= Nx[11], xx[-Nx[114]] -= Nx[11])
-                         } while (xx[-Nx[114]] > Nx[26]);
-                         xx[Nx[7]] = -Nx[2]
- ... (26 more removed lines; see GitHub link above)
+         }));
+       return (0, me.jsxs)("div", {
+         className: fe()("CustomGamePlaceContainer", "AnimFadeIn", {
+           HolidayPlace: "holidayPlace" === ie
+         }),
+         children: [(0, me.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${ie}/${de.largePicture}.png)`
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L1239-L1305` → after: `L197-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L197-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/265.js#L197-L215) · [Before (L1239-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/265.js#L1239-L1305)

```diff
-           Ux(180) + "G" in Tx && qx(), ex *= ix
-         }
-         lx > ex && (lx = ex), Gx(Kx()[nx(186)](Dx, Dx, lx), xx[Nx[43]][nx(187) + nx(188)](Dx))
-       }
-       xx[Nx[43]][Hx(189) + Nx[119]] = xx[Nx[0]][Hx(190) + Hx(Nx[77]) + Nx[119]] * (Sx ? rx : cx)
-     }
-   },
-   40011: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => tx,
-       i: () => Jx
-     });
-     var rx = Ox(40015),
-       Kx = Ox(2282);
-     const hx = 2,
-       cx = 1,
- ... (51 more removed lines; see GitHub link above)
+         }), (0, me.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: Me(de.title)
+         }), (0, me.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, me.jsx)(ge.e, {
+             onClick: () => (0, Ue.navigatePreserveSearch)("/"),
+             children: Me("homePage:backToGames")
+           })
+         }), !Be && (0, me.jsx)(re, {
+           place: ie,
+           categories: Se
+         }), Be && (0, me.jsx)("div", {
+           className: fe()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
+           children: Se.map((ee => (0, me.jsx)(Ze, {
+             ...ee
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/266.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/266.js#L4-L10)

```diff
-   42509: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       getBlockFaces: () => ix,
-       getIngameIconUrl: () => jx,
-       getItemIconUrl: () => Ix,
-       getItemTextureUrl: () => Xx,
-       getParticleTextureUrl: () => Nx
+   38842: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       showInterestPopup: () => Fe
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L12-L18` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/266.js#L8-L13) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/266.js#L12-L18)

```diff
-     var rx = Ox(5555),
-       Kx = Ox(39388),
-       hx = Ox(10780),
-       cx = Ox(4669);
-     const Jx = new Set,
-       tx = new Set;
-     let Sx = null;
+     Pe(5632);
+     var Be = Pe(59),
+       fe = Pe(1605),
+       Ee = Pe(5641),
+       Ne = Pe(5236),
+       Qe = Pe(1456);
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L20-L31` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/266.js#L15-L32) · [Before (L20-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/266.js#L20-L31)

```diff
-     function Dx(xx) {
-       Jx.has(xx) || (Jx.add(xx), tx.add(xx), Sx ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${tx.size} names`, [...tx]), tx.clear(), Sx = null
-       }), 1e3))
-     }
- 
-     function ox(xx, Hx) {
-       try {
-         return (0, hx.getDefaultTexture)(xx, Hx).url
-       } catch {
-         return Dx(xx), null
-       }
+     function Fe() {
+       const ee = {
+         saved: !1
+       };
+       return fe.NotificationProvider.showCustomPopup({
+         body: Me => (0, Qe.jsx)(ge, {
+           onSave: Pe => {
+             ee.saved = !0, (0, Ne.o)(Pe), Me()
+           },
+           onSkip: Me
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           ee.saved || (0, Ne.p)("popup")
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L35-L236` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/266.js#L36-L46) · [Before (L35-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/266.js#L35-L236)

```diff
-       var Hx, Ox;
-       const hx = Kx.n[xx];
-       if (!hx || hx.itemTexture || !hx.textureInfo) return null;
-       const {
-         textureInfo: Jx,
-         texturePerSide: tx
-       } = hx, Sx = xx => {
-         return "string" === typeof(Hx = tx && Array.isArray(Jx) ? Jx[tx[xx]] : Jx) ? ox(Hx, cx.h.BLOCK) : Hx && "object" === typeof Hx && "animTextures" in Hx ? ox((0, rx.j)(Hx), cx.h.BLOCK) : null;
-         var Hx
-       }, Dx = Sx(2);
-       return Dx ? {
-         top: Dx,
-         left: null !== (Hx = Sx(4)) && void 0 !== Hx ? Hx : Dx,
-         right: null !== (Ox = Sx(0)) && void 0 !== Ox ? Ox : Dx
-       } : null
-     }
- ... (186 more removed lines; see GitHub link above)
+       let {
+         onSave: Me,
+         onSkip: Pe
+       } = ee;
+       return (0, Be.useEffect)((() => {
+         (0, Ne.k)()
+       }), []), (0, Qe.jsx)(Ee.d, {
+         onSave: Me,
+         onSkip: Pe,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   39437: (xx, Hx, Ox) => {
+   38855: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L6)

```diff
-       c: () => hx,
+       e: () => FM,
+       f: () => ZM,
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L9-L14) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L8)

```diff
-       h: () => Kx
+       i: () => UM,
+       m: () => dM,
+       q: () => kM,
+       u: () => SM,
+       y: () => KM,
+       C: () => OM
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L10-L57` → after: `L16-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L16-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L16-L145) · [Before (L10-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L10-L57)

```diff
-     const rx = 1 / 2.2,
-       Kx = 2.2;
-     Math.sqrt(5);
-     let hx = .001
-   },
-   39472: (xx, Hx, Ox) => {
-     function rx(xx) {
-       return parseInt(xx.toString().replace(/\W/g, ""))
-     }
- 
-     function Kx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(xx - Hx) <= Ox
-     }
- 
-     function hx(xx, Hx, Ox) {
- ... (32 more removed lines; see GitHub link above)
+     const Be = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       fe = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       Ee = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       Ne = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       Qe = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       Fe = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       ge = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       Ue = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       Ke = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       ke = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       ie = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       de = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       me = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       Oe = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       Re = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       ue = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (114 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L60-L62` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L148-L150) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L60-L62)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(Ox, Math.max(Hx, xx))
+       const Me = QM.get(ee);
+       if (void 0 === Me) throw new Error(`Invalid sound name ${ee} (not in any sound group)`);
+       return Me
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L66` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L154) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L66)

```diff
-       return xx -= 2 * Math.PI * Math.floor((xx + Math.PI) / (2 * Math.PI))
+       return gM(ee).group
```

#### 7. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L70-L71` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L158) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L70-L71)

```diff
-       const Hx = xx.toString(16);
-       return xx <= 15 ? ("0" + Hx).toUpperCase() : Hx.toUpperCase()
+       return gM(ee).file
```

#### 8. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L75-L84` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L162) · [Before (L75-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L75-L84)

```diff
-       if (Math.log2) return Math.floor(Math.log2(xx));
-       if (xx < 0) return NaN;
-       if (0 === xx) return -1 / 0;
-       let Hx = 0;
-       if (xx < 1) {
-         for (; xx < 1;) Hx++, xx *= 2;
-         Hx = -Hx
-       } else if (xx > 1)
-         for (; xx > 1;) Hx++, xx = Math.floor(xx / 2);
-       return Hx
+       return QM.has(ee)
```

#### 9. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L88` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L166) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L88)

```diff
-       return xx - Math.floor(xx / Hx) * Hx
+       return dM(ee).includes(Me)
```

#### 10. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L91-L126` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L169-L171) · [Before (L91-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L91-L126)

```diff
-     function Ax(xx, Hx, Ox) {
-       return (xx - Hx) / (Ox - Hx)
-     }
- 
-     function fx(xx, Hx, Ox) {
-       return xx * (Ox - Hx) + Hx
-     }
- 
-     function Tx(xx, Hx) {
-       let Ox = Nx(Hx - xx, 360);
-       return Ox > 180 && (Ox -= 360), Ox
-     }
- 
-     function ax(xx, Hx) {
-       const Ox = Nx(xx, 2 * Hx);
-       return Hx - Math.abs(Ox - Hx)
- ... (20 more removed lines; see GitHub link above)
+     function dM(ee) {
+       if (!(ee in NM)) throw new Error(`Invalid sound group ${ee}`);
+       return Object.keys(NM[ee].sounds)
```

#### 11. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L129-L130` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L175-L177) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L129-L130)

```diff
-     function Fx(xx, Hx, Ox) {
-       return (Ox - Hx) * xx + Hx
+     function OM(ee) {
+       let Me = mM.get(ee);
+       return void 0 === Me && (Me = [...QM.keys()].filter((Me => Me.startsWith(ee))), mM.set(ee, Me)), Me
```

#### 12. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L133-L180` → after: `L182-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L182-L192) · [Before (L133-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L133-L180)

```diff
-     function ux(xx, Hx) {
-       const Ox = xx % Hx;
-       return 0 === Ox ? Hx : ux(Hx, Ox)
-     }
-     Ox.r(Hx), Ox.d(Hx, {
-       Clamp: () => ix,
-       DeltaAngle: () => Tx,
-       Denormalize: () => fx,
-       ExtractAsInt: () => rx,
-       Hermite: () => Dx,
-       Hermite1stDerivative: () => ox,
-       HighestCommonFactor: () => ux,
-       ILog2: () => jx,
-       InverseLerp: () => Sx,
-       Lerp: () => Jx,
-       LerpAngle: () => tx,
- ... (32 more removed lines; see GitHub link above)
+     function ZM(ee) {
+       const Me = OM(ee),
+         Pe = Me[Math.floor(Math.random() * Me.length)];
+       if (Me.length > 1) {
+         const Me = function(ee, Me) {
+           const Pe = `${Me}\n${ee}`;
+           let Be = uM.get(Pe);
+           return void 0 === Be && (Be = OM(ee).filter((ee => QM.get(ee).group === Me)), uM.set(Pe, Be)), Be
+         }(ee, QM.get(Pe).group);
+         Me.length > 1 ? RM.set(Pe, Me) : RM.delete(Pe)
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L184-L185` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L196-L197) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L184-L185)

```diff
-     function Kx(xx, Hx) {
-       return rx(xx, Hx)
+     function SM(ee) {
+       return RM.get(ee)
```

#### 14. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L189-L190` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L203) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L189-L190)

```diff
-       c: () => Kx,
-       e: () => cx
+       c: () => Ee
```

#### 15. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L192` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L205-L206) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L192)

```diff
-     const hx = ["push", "splice", "pop", "shift", "unshift"];
+     const Be = "__default",
+       fe = ["end", "stop", "playerror"];
```

#### 16. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L195-L207` → after: `L209-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L209-L214) · [Before (L195-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L195-L207)

```diff
-       const Ox = hx.map((Ox => function(xx, Hx, Ox) {
-         const rx = xx[Hx];
-         if ("function" !== typeof rx) return null;
-         const Kx = function() {
-           const rx = xx.length,
-             hx = Kx.previous.apply(xx, arguments);
-           return Ox(Hx, rx), hx
-         };
-         return rx.next = Kx, Kx.previous = rx, xx[Hx] = Kx, () => {
-           const Ox = Kx.previous;
-           if (!Ox) return;
-           const rx = Kx.next;
-           rx ? (Ox.next = rx, rx.previous = Ox) : (Ox.next = void 0, xx[Hx] = Ox), Kx.next = void 0, Kx.previous = void 0
+       const Pe = () => {
+         if (function(ee) {
+             return "loaded" === ee.state() && !ee.playing() && !ee._playLock
+           }(ee)) {
+           for (const Me of fe) ee.off(Me, Pe);
+           ee.unload(), null === Me || void 0 === Me || Me()
```

#### 17. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L209-L227` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/267.js#L216-L218) · [Before (L209-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/267.js#L209-L227)

```diff
-       }(xx, Ox, Hx)));
-       return () => {
-         for (const xx of Ox) xx?.()
-       }
-     }
-   },
-   39478: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => hx,
-       f: () => Kx
-     });
-     const rx = {};
- 
-     function Kx(xx, Hx) {
-       rx[xx] = Hx
-     }
- ... (3 more removed lines; see GitHub link above)
+       };
+       for (const Be of fe) ee.on(Be, Pe);
+       Pe()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L3)

```diff
- export const ids = [268, 275];
+ export const ids = [268];
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L5-L25` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L4-L7) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L5-L25)

```diff
-   40629: xx => {
-     xx.exports = function(xx) {
-       return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
-     }
-   },
-   40614: (xx, Hx, Ox) => {
-     var rx = Ox(40619),
-       Kx = Ox(40625),
-       hx = Ox(40629);
-     Ox.g.__TYPEDARRAY_POOL || (Ox.g.__TYPEDARRAY_POOL = {
-       UINT8: Kx([32, 0]),
-       UINT16: Kx([32, 0]),
-       UINT32: Kx([32, 0]),
-       INT8: Kx([32, 0]),
-       INT16: Kx([32, 0]),
-       INT32: Kx([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   41687: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe,
+       d: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L27-L31` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L9-L10) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L27-L31)

```diff
-     var cx = "undefined" !== typeof Uint8ClampedArray,
-       Jx = Ox.g.__TYPEDARRAY_POOL;
-     Jx.UINT8C || (Jx.UINT8C = Kx([32, 0])), Jx.BUFFER || (Jx.BUFFER = Kx([32, 0]));
-     var tx = Jx.DATA,
-       Sx = Jx.BUFFER;
+     var Be = Pe(2977);
+     let fe = null;
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L34-L38` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L13) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L34-L38)

```diff
-       if (xx) {
-         var Hx = xx.length || xx.byteLength,
-           Ox = rx.log2(Hx);
-         tx[Ox].push(xx)
-       }
+       return null !== fe && ee === fe
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L41-L45` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L16-L17) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L41-L45)

```diff
-     function ox(xx) {
-       xx = rx.nextPow2(xx);
-       var Hx = rx.log2(xx),
-         Ox = tx[Hx];
-       return Ox.length > 0 ? Ox.pop() : new ArrayBuffer(xx)
+     function Ne() {
+       this.U_ = !1, this.stopPropagation = !1, this.k_ = !1, this.disabled = !1
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L47-L49` → after: `L19-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L19-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L19-L64) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L47-L49)

```diff
- 
-     function ix(xx) {
-       return new Uint8Array(ox(xx), 0, xx)
+     class Qe {
+       constructor(ee, Me) {
+         this.version = "0.7.0";
+         var Pe = Object.assign({}, new Ne, Me || {});
+         this.element = ee || document, this.U_ = !!Pe.U_, this.stopPropagation = !!Pe.stopPropagation, this.k_ = !!Pe.k_, this.disabled = !!Pe.disabled, this.filterEvents = (ee, Me) => !0, this.ignoreEvent = ee => !1, this.down = new Be.EventEmitter, this.up = new Be.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           RBe: 0,
+           uBe: 0,
+           ZBe: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? ge(this) : document.addEventListener("DOMContentLoaded", (ee => {
+           ge(this)
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L53` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L68) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L53)

```diff
-       return new Uint16Array(ox(2 * xx), 0, xx)
+       for (var Me in ee) ee[Me] = 0
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L57` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L72-L78) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L57)

```diff
-       return new Uint32Array(ox(4 * xx), 0, xx)
+       window.addEventListener("keydown", Oe.bind(null, ee, !0), !1), window.addEventListener("keyup", Oe.bind(null, ee, !1), !1);
+       var Me = {
+         passive: !0
+       };
+       ee.element.addEventListener("touchstart", ie.bind(void 0, ee), {
+         passive: !1
+       }), ee.element.addEventListener("touchend", me.bind(void 0, ee), Me), ee.element.addEventListener("mousedown", Re.bind(null, ee, !0), Me), window.document.addEventListener("mouseup", Re.bind(null, ee, !1), Me), ee.element.addEventListener("touchmove", ue.bind(null, ee), Me) … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L60-L61` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L84-L85) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L60-L61)

```diff
-     function jx(xx) {
-       return new Int8Array(ox(xx), 0, xx)
+     function ie(ee, Me) {
+       Me.preventDefault(), de(Me)
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L65` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L89-L97) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L65)

```diff
-       return new Int16Array(ox(2 * xx), 0, xx)
+       let Me = !1;
+       for (let Pe = 0; Pe < ee.touches.length; ++Pe)
+         if (ee.touches[Pe].identifier === ke) {
+           Me = !0;
+           break
+         } if (!Me) {
+         const Me = ee.changedTouches[0];
+         Ue = Me.clientX, Ke = Me.clientY, ke = Me.identifier
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L68-L69` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L100-L101) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L68-L69)

```diff
-     function Ax(xx) {
-       return new Int32Array(ox(4 * xx), 0, xx)
+     function me(ee, Me) {
+       for (var Pe = Me.changedTouches, Be = 0; Be < Pe.length; ++Be) Pe[Be].identifier === ke && (ke = null)
```

#### 12. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L72-L73` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L104-L109) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L72-L73)

```diff
-     function fx(xx) {
-       return new Float32Array(ox(4 * xx), 0, xx)
+     function Oe(ee, Me, Pe) {
+       if (!ee.ignoreEvent(Pe)) try {
+         be(ee, Pe), Me && Pe.isTrusted && !Pe.repeat && ee._keyStates[Pe.code] && ve(ee, Pe.code)
+       } finally {
+         ne(Pe.code, Me, ee, Pe)
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L76-L77` → after: `L112-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L112-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L112-L127) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L76-L77)

```diff
-     function Tx(xx) {
-       return new Float64Array(ox(8 * xx), 0, xx)
+     function Re(ee, Me, Pe) {
+       if (!ee.ignoreEvent(Pe)) try {
+         be(ee, Pe)
+       } finally {
+         ! function(ee, Me, Pe) {
+           if ("pointerId" in Pe)
+             if (Me) {
+               if (null !== ee._touches.currID) return;
+               ee._touches.currID = Pe.pointerId
+             } else {
+               if (ee._touches.currID !== Pe.pointerId) return;
+               ee._touches.currID = null
+             } var Be = "button" in Pe ? Pe.button + 1 : 1;
+           ne("Mouse" + Be, Me, ee, Pe)
+         }(ee, Me, Pe)
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L80-L81` → after: `L130-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L130-L145) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L80-L81)

```diff
-     function ax(xx) {
-       return cx ? new Uint8ClampedArray(ox(xx), 0, xx) : ix(xx)
+     function ue(ee, Me) {
+       var Pe = Me.movementX || Me.mozMovementX || 0,
+         Be = Me.movementY || Me.mozMovementY || 0;
+       if (Me.touches && 0 === (Pe | Be)) {
+         var fe = function(ee) {
+           de(ee);
+           for (let Me = 0; Me < ee.changedTouches.length; ++Me)
+             if (ee.changedTouches[Me].identifier == ke) {
+               const Pe = ee.changedTouches[Me],
+                 Be = [Pe.clientX - Ue, Pe.clientY - Ke];
+               return Ue = Pe.clientX, Ke = Pe.clientY, Be
+             } return console.error(`Did not find touch id ${ke}`), [0, 0]
+         }(Me);
+         Pe = fe[0], Be = fe[1]
+       }
+       ee.i_.dx += Pe, ee.i_.dy += Be
```

#### 15. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L84-L191` → after: `L148-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L148-L154) · [Before (L84-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L84-L191)

```diff
-     function Px(xx) {
-       return new DataView(ox(xx), 0, xx)
-     }
-     Hx.free = function(xx) {
-       if (hx(xx)) Sx[rx.log2(xx.length)].push(xx);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(xx) && (xx = xx.buffer), !xx) return;
-         var Hx = xx.length || xx.byteLength,
-           Ox = 0 | rx.log2(Hx);
-         tx[Ox].push(xx)
-       }
-     }, Hx.freeUint8 = Hx.freeUint16 = Hx.freeUint32 = Hx.freeInt8 = Hx.freeInt16 = Hx.freeInt32 = Hx.freeFloat32 = Hx.freeFloat = Hx.freeFloat64 = Hx.freeDouble = Hx.freeUint8Clamped = Hx.freeDataView = function(xx) {
-       Dx(xx.buffer)
-     }, Hx.freeArrayBuffer = Dx, Hx.freeBuffer = function(xx) {
-       Sx[rx.log2(xx.length)].push(xx)
-     }, Hx.malloc = function(xx, Hx) {
- ... (92 more removed lines; see GitHub link above)
+     function Ze(ee, Me) {
+       be(ee, Me);
+       var Pe = 1;
+       switch (Me.deltaMode) {
+         case 0:
+           Pe = 1;
+           break;
```

#### 16. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L193` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L156-L157) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L193)

```diff
-           return rx = [], Sx(Kx = xx, Kx, Dx, !0), rx;
+           Pe = 12;
+           break;
```

#### 17. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L195-L201` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L159) · [Before (L195-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L195-L201)

```diff
-           return "function" === typeof Hx ? Sx(xx, xx, Hx, !0) : function(xx, Hx) {
-             return rx = [], Sx(xx, Hx, Dx, !1), rx
-           }(xx, Hx);
-         case 3:
-           return Sx(xx, Hx, Ox, !1);
-         default:
-           throw new Error("box-intersect: Invalid arguments")
+           Pe = ee.element.clientHeight || window.innerHeight
```

#### 18. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L203` → after: `L161-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L161-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L161-L175) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L203)

```diff
-       var Kx
+       ee.i_.RBe += (Me.deltaX || 0) * Pe, ee.i_.uBe += (Me.deltaY || 0) * Pe, ee.i_.ZBe += (Me.deltaZ || 0) * Pe
+     }
+ 
+     function Se(ee, Me) {
+       if (!ee.k_) return Me.preventDefault(), !1
+     }
+     var re = {
+       AltLeft: "altKey",
+       AltRight: "altKey",
+       ControlLeft: "ctrlKey",
+       ControlRight: "ctrlKey",
+       ShiftLeft: "shiftKey",
+       ShiftRight: "shiftKey",
+       MetaLeft: "metaKey",
+       MetaRight: "metaKey"
```

#### 19. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L210-L212` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L179) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L210-L212)

```diff
-       for (var Ox = 0; Ox < xx; ++Ox)
-         if (!(Hx[Ox] <= Hx[Ox + xx])) return !0;
-       return !1
+       return !!ee[re[Me]] || ("AltRight" === Me || "ControlLeft" === Me) && "function" === typeof ee.getModifierState && !0 === ee.getModifierState("AltGraph")
```

#### 20. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L215-L220` → after: `L182-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L182-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L182-L188) · [Before (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L215-L220)

```diff
-     function tx(xx, Hx, Ox, rx) {
-       for (var Kx = 0, hx = 0, cx = 0, tx = xx.length; cx < tx; ++cx) {
-         var Sx = xx[cx];
-         if (!Jx(Hx, Sx)) {
-           for (var Dx = 0; Dx < 2 * Hx; ++Dx) Ox[Kx++] = Sx[Dx];
-           rx[hx++] = cx
+     function De(ee, Me) {
+       for (var Pe in ee._modifiersHeldThroughBlur = {}, re) ee._keyStates[Pe] && (ee._modifiersHeldThroughBlur[Pe] = !0);
+       Me && Me.isTrusted && function() {
+         try {
+           return window.self !== window.top
+         } catch (ee) {
+           return !0
```

#### 21. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L222-L223` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L190-L193) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L222-L223)

```diff
-       }
-       return hx
+       }() && (clearTimeout(ee._blurRelease), ee._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var Me in ee._modifiersHeldThroughBlur = {}, ee._keyStates) ee._keyStates[Me] && !/^Mouse\d/.test(Me) && ve(ee, Me)
+       }), 0))
```

#### 22. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L226-L245` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L196-L199) · [Before (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L226-L245)

```diff
-     function Sx(xx, Hx, Ox, rx) {
-       var Jx = xx.length,
-         Sx = Hx.length;
-       if (!(Jx <= 0 || Sx <= 0)) {
-         var Dx = xx[0].length >>> 1;
-         if (!(Dx <= 0)) {
-           var ox, ix = Kx.mallocDouble(2 * Dx * Jx),
-             Xx = Kx.mallocInt32(Jx);
-           if ((Jx = tx(xx, Dx, ix, Xx)) > 0) {
-             if (1 === Dx && rx) hx.init(Jx), ox = hx.sweepComplete(Dx, Ox, 0, Jx, ix, Xx, 0, Jx, ix, Xx);
-             else {
-               var Ix = Kx.mallocDouble(2 * Dx * Sx),
-                 jx = Kx.mallocInt32(Sx);
-               (Sx = tx(Hx, Dx, Ix, jx)) > 0 && (hx.init(Jx + Sx), ox = 1 === Dx ? hx.sweepBipartite(Dx, Ox, 0, Jx, ix, Xx, 0, Sx, Ix, jx) : cx(Dx, Ox, rx, Jx, ix, Xx, Sx, Ix, jx), Kx.free(Ix), Kx.free(jx))
-             }
-             Kx.free(ix), Kx.free(Xx)
- ... (4 more removed lines; see GitHub link above)
+     function be(ee, Me) {
+       var Pe = ee._modifiersHeldThroughBlur;
+       if (Pe && Me.isTrusted && document.hasFocus())
+         for (var Be in Pe) delete Pe[Be], ee._keyStates[Be] && Be !== Me.code && (Ie(Me, Be) || ve(ee, Be))
```

#### 23. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L249` → after: `L203-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L203-L214) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L249)

```diff
-       rx.push([xx, Hx])
+       const Pe = {
+           code: Me,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         Be = fe;
+       fe = Pe;
+       try {
+         ne(Me, !1, ee, Pe)
+       } finally {
+         fe = Be
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L265-L280` → after: `L217-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L217-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L217-L230) · [Before (L265-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L265-L280)

```diff
-     function Xx(xx) {
-       var Hx = "bruteForce" + (xx ? "Full" : "Partial"),
-         rx = [],
-         cx = ix.slice();
-       xx || cx.splice(3, 0, Kx);
-       var Jx = ["function " + Hx + "(" + cx.join() + "){"];
- 
-       function tx(Hx, Kx) {
-         var cx = function(xx, Hx, rx) {
-           var Kx = "bruteForce" + (xx ? "Red" : "Blue") + (Hx ? "Flip" : "") + (rx ? "Full" : ""),
-             cx = ["function ", Kx, "(", ix.join(), "){", "var ", hx, "=2*", Ox, ";"],
-             Jx = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             tx = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (rx ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return xx ? cx.push(Jx, "Q", ":", tx) : cx.push(tx, "Q", ":", Jx), rx ? cx.push("if(y1<x0||x1<y0)continue;") : Hx ? cx.push("if(y0<=x0||x1<y0)continue;") : cx.push("if(y0<x0||x1<y0)continue;"), cx.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: Kx,
-             code: cx.join("")
+     function ne(ee, Me, Pe, Be) {
+       var fe = Pe._keyBindmap[ee];
+       fe && (Ae(Pe._keyStates[ee], Me) && (Pe._keyStates[ee] = Me, fe.forEach((ee => {
+         (!Pe.filterEvents || Pe.filterEvents(Be, ee)) && function(ee, Me, Pe, Be) {
+           var fe = Me ? Pe.pressCount : Pe.releaseCount;
+           fe[ee] = (fe[ee] || 0) + 1;
+           var Ee = Pe._bindPressCount[ee] || 0;
+           (Ee += Me ? 1 : -1) < 0 && (Ee = 0);
+           Pe._bindPressCount[ee] = Ee;
+           var Ne = Pe.state[ee];
+           if (Ae(Ne, Ee)) {
+             Pe.state[ee] = Ee > 0;
+             var Qe = Me ? Pe.down : Pe.up;
+             Pe.disabled || Qe.emit(ee, Be)
```

#### 25. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L282-L287` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L232-L233) · [Before (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L282-L287)

```diff
-         }(Hx, Kx, xx);
-         rx.push(cx.code), Jx.push("return " + cx.name + "(" + ix.join() + ");")
-       }
-       Jx.push("if(re-rs>be-bs){"), xx ? (tx(!0, !1), Jx.push("}else{"), tx(!1, !1)) : (Jx.push("if(fp){"), tx(!0, !0), Jx.push("}else{"), tx(!0, !1), Jx.push("}}else{if(fp){"), tx(!1, !0), Jx.push("}else{"), tx(!1, !1), Jx.push("}")), Jx.push("}}return " + Hx);
-       var Sx = rx.join("") + Jx.join("");
-       return new Function(Sx)()
+         }(ee, Me, Pe, Be)
+       }))), "button" in Be || (Pe.U_ && !Be.defaultPrevented && Be.preventDefault(), Pe.stopPropagation && Be.stopPropagation()))
```

#### 26. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L389-L393` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L236-L237) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L389-L393)

```diff
-     function Yx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
-       var Sx = ax * xx;
-       zx[Sx] = Hx, zx[Sx + 1] = Ox, zx[Sx + 2] = rx, zx[Sx + 3] = Kx, zx[Sx + 4] = hx, zx[Sx + 5] = cx;
-       var Dx = Px * xx;
-       Wx[Dx] = Jx, Wx[Dx + 1] = tx
+     function Ae(ee, Me) {
+       return ee ? !Me : Me
```

#### 27. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L396-L411` → after: `L255-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L255-L261) · [Before (L396-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L396-L411)

```diff
-     function Fx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
-       var ox = 2 * xx,
-         ix = tx * ox,
-         Xx = Sx[ix + Hx];
-       xx: for (var Ix = Kx, jx = Kx * ox; Ix < hx; ++Ix, jx += ox) {
-         var Nx = cx[jx + Hx],
-           Ax = cx[jx + Hx + xx];
-         if (!(Xx < Nx || Ax < Xx) && (!rx || Xx !== Nx)) {
-           for (var fx, Tx = Jx[Ix], ax = Hx + 1; ax < xx; ++ax) {
-             Nx = cx[jx + ax], Ax = cx[jx + ax + xx];
-             var Px = Sx[ix + ax],
-               zx = Sx[ix + ax + xx];
-             if (Ax < Px || zx < Nx) continue xx
-           }
-           if (void 0 !== (fx = rx ? Ox(Dx, Tx) : Ox(Tx, Dx))) return fx
-         }
+     function ke() {
+       return {
+         source: null,
+         direction: null,
+         ZH: null,
+         timeout: void 0,
+         writtenAngle: null
```

#### 28. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L415-L435` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L265-L266) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L415-L435)

```diff
-     function ux(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
-       var Dx = 2 * xx,
-         ox = Jx * Dx,
-         ix = tx[ox + Hx];
-       xx: for (var Xx = rx, Ix = rx * Dx; Xx < Kx; ++Xx, Ix += Dx) {
-         var jx = cx[Xx];
-         if (jx !== Sx) {
-           var Nx = hx[Ix + Hx],
-             Ax = hx[Ix + Hx + xx];
-           if (!(ix < Nx || Ax < ix)) {
-             for (var fx = Hx + 1; fx < xx; ++fx) {
-               Nx = hx[Ix + fx], Ax = hx[Ix + fx + xx];
-               var Tx = tx[ox + fx],
-                 ax = tx[ox + fx + xx];
-               if (Ax < Tx || ax < Nx) continue xx
-             }
- ... (5 more removed lines; see GitHub link above)
+     function ie(ee) {
+       return Ke.find((Me => null !== Me.source && Me.source === ee))
```

#### 29. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L484-L492` → after: `L269-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L269-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L269-L306) · [Before (L484-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L484-L492)

```diff
-     function hx(xx, Hx, Ox, rx, Kx, hx) {
-       for (var cx = 2 * xx, Jx = cx * (Ox + 1) + Hx, tx = Ox + 1; tx < rx; ++tx, Jx += cx)
-         for (var Sx = Kx[Jx], Dx = tx, ox = cx * (tx - 1); Dx > Ox && Kx[ox + Hx] > Sx; --Dx, ox -= cx) {
-           for (var ix = ox, Xx = ox + cx, Ix = 0; Ix < cx; ++Ix, ++ix, ++Xx) {
-             var jx = Kx[ix];
-             Kx[ix] = Kx[Xx], Kx[Xx] = jx
-           }
-           var Nx = hx[Dx];
-           hx[Dx] = hx[Dx - 1], hx[Dx - 1] = Nx
+     function de(ee) {
+       clearTimeout(ee.timeout), ee.source = null, ee.direction = null, ee.writtenAngle = null, ee.ZH && (ee.ZH.style.rotate = "")
+     }
+     const me = (0, Be.memo)((function() {
+       const [, ee] = (0, Be.useReducer)((ee => ee + 1), 0);
+       return (0, fe.h)("damagedByOtherPlayer", (Me => {
+         let {
+           gM: Pe,
+           direction: Be
+         } = Me;
+         const fe = Pe || "nonDirectional",
+           Ee = function(ee) {
+             var Me;
+             const Pe = null !== (Me = ie(ee)) && void 0 !== Me ? Me : Ke.find((ee => null === ee.source));
+             if (Pe) return Pe;
+             const Be = {
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L494-L510` → after: `L308-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L308-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L308-L320) · [Before (L494-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L494-L510)

```diff
-     }
-   },
-   40658: xx => {
-     xx.exports = function(xx, Ox) {
-       var rx = "abcdef".split("").concat(Ox),
-         Kx = [];
-       xx.indexOf("lo") >= 0 && Kx.push("lo=e[k+n]");
-       xx.indexOf("hi") >= 0 && Kx.push("hi=e[k+o]");
-       return rx.push(Hx.replace("_", Kx.join()).replace("$", xx)), Function.apply(void 0, rx)
-     };
-     var Hx = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   40636: xx => {
-     xx.exports = function(xx, rx) {
-       rx <= 4 * Hx ? Ox(0, rx - 1, xx) : Sx(0, rx - 1, xx)
-     };
- ... (1 more removed lines; see GitHub link above)
+       }), []), (0, Ue.jsx)("div", {
+         className: "DirectionalDamage",
+         children: Ke.map(((ee, Me) => (0, Ue.jsx)("div", {
+           ref: Me => {
+             ee.ZH = Me
+           },
+           className: ge()("DamageIndicator", {
+             DamageIndicatorFullCircle: (0, Qe.M)(ee.direction),
+             DamageIndicatorIdle: null === ee.source
+           })
+         }, Me)))
+       })
+     }));
```

#### 31. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L512-L521` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L322-L326) · [Before (L512-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L512-L521)

```diff
-     function Ox(xx, Hx, Ox) {
-       for (var rx = 2 * (xx + 1), Kx = xx + 1; Kx <= Hx; ++Kx) {
-         for (var hx = Ox[rx++], cx = Ox[rx++], Jx = Kx, tx = rx - 2; Jx-- > xx;) {
-           var Sx = Ox[tx - 2],
-             Dx = Ox[tx - 1];
-           if (Sx < hx) break;
-           if (Sx === hx && Dx < cx) break;
-           Ox[tx] = Sx, Ox[tx + 1] = Dx, tx -= 2
-         }
-         Ox[tx] = hx, Ox[tx + 1] = cx
+     function Oe(ee) {
+       for (const Me of Ke) {
+         if (null === Me.source || (0, Qe.M)(Me.direction)) continue;
+         const Pe = Me.direction - ee;
+         Pe !== Me.writtenAngle && (Me.writtenAngle = Pe, Me.ZH.style.rotate = `${Pe}rad`)
```

#### 32. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L525-L530` → after: `L364-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L364-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L364-L381) · [Before (L525-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L525-L530)

```diff
-     function rx(xx, Hx, Ox) {
-       Hx *= 2;
-       var rx = Ox[xx *= 2],
-         Kx = Ox[xx + 1];
-       Ox[xx] = Ox[Hx], Ox[xx + 1] = Ox[Hx + 1], Ox[Hx] = rx, Ox[Hx + 1] = Kx
-     }
+     function Se(ee) {
+       const Me = "combat" === ee.kind || "explosion" === ee.kind,
+         Pe = null !== Re && null !== ee.writtenAngle && function(ee, Me, Pe, Be) {
+           const fe = Me.width / 3.8,
+             Ee = (Be ? .7 : .35) * fe + 1,
+             Ne = (Be ? .175 : .1) * fe + 1,
+             Qe = Me.width / 2 - Ne,
+             Fe = Math.sin(ee),
+             ge = Math.cos(ee),
+             Ue = Me.left + Me.width / 2 + Fe * Qe,
+             Ke = Me.top + Me.height / 2 - ge * Qe,
+             ke = Math.abs(ge) * Ee + Math.abs(Fe) * Ne,
+             ie = Math.abs(Fe) * Ee + Math.abs(ge) * Ne;
+           return Pe.some((ee => Ue + ke > ee.left - Ze && Ue - ke < ee.right + Ze && Ke + ie > ee.top - Ze && Ke - ie < ee.bottom + Ze))
+         }(ee.writtenAngle, Re, ue, Me);
+       Pe !== ee.away && ee.ZH && (ee.away = Pe, ee.ZH.classList.toggle("SoundCueAway", Pe))
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L532-L533` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L383-L385) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L532-L533)

```diff
-     function Kx(xx, Hx, Ox) {
-       Hx *= 2, Ox[xx *= 2] = Ox[Hx], Ox[xx + 1] = Ox[Hx + 1]
+     function Ie(ee) {
+       var Me;
+       clearTimeout(ee.timeout), null === (Me = ee.fade) || void 0 === Me || Me.cancel(), ee.fade = null, ee.kind = null, ee.writtenAngle = null, ee.away = !1, ee.ZH && (ee.ZH.className = "SoundCue SoundCueIdle", ee.ZH.style.rotate = "")
```

#### 34. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L536-L540` → after: `L388-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L388-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L388-L411) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L536-L540)

```diff
-     function hx(xx, Hx, Ox, rx) {
-       Hx *= 2, Ox *= 2;
-       var Kx = rx[xx *= 2],
-         hx = rx[xx + 1];
-       rx[xx] = rx[Hx], rx[xx + 1] = rx[Hx + 1], rx[Hx] = rx[Ox], rx[Hx + 1] = rx[Ox + 1], rx[Ox] = Kx, rx[Ox + 1] = hx
+     function De(ee, Me) {
+       var Pe, Be, fe;
+       const Ee = performance.now();
+       if (Math.abs((0, Ne.D)(re, Me)) < ke || Ee - (null !== (Pe = ie.get(ee)) && void 0 !== Pe ? Pe : -1 / 0) < 250) return;
+       ie.set(ee, Ee), null === (Be = Oe) || void 0 === Be || Be();
+       const Qe = function(ee, Me) {
+           const Pe = me.find((Pe => Pe.kind === ee && Math.abs((0, Ne.D)(Pe.direction, Me)) < de));
+           if (Pe) return Pe;
+           return me.find((ee => null === ee.kind)) || me.reduce(((ee, Me) => Me.shownAt < ee.shownAt ? Me : ee))
+         }(ee, Me),
+         Fe = Qe.ZH;
+       Fe && (clearTimeout(Qe.timeout), null === (fe = Qe.fade) || void 0 === fe || fe.cancel(), Qe.kind = ee, Qe.direction = Me, Qe.shownAt = Ee, Fe.className = `SoundCue SoundCue-${ee}`, Qe.away = !1, be(Qe, re), Se(Qe), Qe.fade = Fe.animate([{
+         opacity: 1
+       }, {
+         opacity: 1,
+         offset: .5
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L543-L544` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L414-L416) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L543-L544)

```diff
-     function cx(xx, Hx, Ox, rx, Kx) {
-       Hx *= 2, Kx[xx *= 2] = Kx[Hx], Kx[Hx] = Ox, Kx[xx + 1] = Kx[Hx + 1], Kx[Hx + 1] = rx
+     function be(ee, Me) {
+       const Pe = ee.direction - Me;
+       Pe !== ee.writtenAngle && ee.ZH && (ee.writtenAngle = Pe, ee.ZH.style.rotate = `${Pe}rad`, Se(ee))
```

#### 36. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L547-L552` → after: `L419-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L419-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L419-L488) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L547-L552)

```diff
-     function Jx(xx, Hx, Ox) {
-       Hx *= 2;
-       var rx = Ox[xx *= 2],
-         Kx = Ox[Hx];
-       return !(rx < Kx) && (rx !== Kx || Ox[xx + 1] > Ox[Hx + 1])
-     }
+     function ve(ee) {
+       re = ee;
+       for (const Me of me) null !== Me.kind && be(Me, ee)
+     }
+     const ne = (0, Be.memo)((function() {
+         const ee = (0, Be.useRef)(null);
+         return (0, Be.useEffect)((() => {
+           const Me = ee.current,
+             Pe = () => {
+               const {
+                 anywhere: ee,
+                 boxes: Pe
+               } = (0, Fe.e)();
+               Me.classList.toggle("SoundDirectionsHidden", ee), Re = Me.getBoundingClientRect(), ue = Pe;
+               for (const Me of me) Se(Me)
+             };
+ ... (54 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L554-L556` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L490-L491) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L554-L556)

```diff
-     function tx(xx, Hx, Ox, rx) {
-       var Kx = rx[xx *= 2];
-       return Kx < Hx || Kx === Hx && rx[xx + 1] < Ox
+     function Ne() {
+       for (const ee of Ee) ee()
```

#### 38. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L559-L590` → after: `L494-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L494-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L494-L502) · [Before (L559-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L559-L590)

```diff
-     function Sx(xx, Dx, ox) {
-       var ix = (Dx - xx + 1) / 6 | 0,
-         Xx = xx + ix,
-         Ix = Dx - ix,
-         jx = xx + Dx >> 1,
-         Nx = jx - ix,
-         Ax = jx + ix,
-         fx = Xx,
-         Tx = Nx,
-         ax = jx,
-         Px = Ax,
-         zx = Ix,
-         Wx = xx + 1,
-         Yx = Dx - 1,
-         Fx = 0;
-       Jx(fx, Tx, ox) && (Fx = fx, fx = Tx, Tx = Fx), Jx(Px, zx, ox) && (Fx = Px, Px = zx, zx = Fx), Jx(fx, ax, ox) && (Fx = fx, fx = ax, ax = Fx), Jx(Tx, ax, ox) && (Fx = Tx, Tx = ax, ax = Fx), Jx(fx, Px, ox) && (Fx = fx, fx = Px, Px = Fx), Jx(ax, Px, ox) && (Fx = ax, ax = Px, Px … [truncated]
- ... (16 more removed lines; see GitHub link above)
+     function Qe(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, Be.useEffect)((() => ee ? function() {
+         const ee = {
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
+         };
+         return fe.add(ee), Ne(), () => {
+           fe.delete(ee) && Ne()
```

#### 39. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L592` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L504-L506) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L592)

```diff
-       cx(xx, Wx - 1, ux, dx, ox), cx(Dx, Yx + 1, Gx, bx, ox), Wx - 2 - xx <= Hx ? Ox(xx, Wx - 2, ox) : Sx(xx, Wx - 2, ox), Dx - (Yx + 2) <= Hx ? Ox(Yx + 2, Dx, ox) : Sx(Yx + 2, Dx, ox), Yx - Wx <= Hx ? Ox(Wx, Yx, ox) : Sx(Wx, Yx, ox)
+       }(Me) : void 0), [ee, Me]), (0, Be.useEffect)((() => {
+         ee && Ne()
+       }), [ee, Pe])
```

#### 40. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L594-L769` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L508-L512) · [Before (L594-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L594-L769)

```diff
-   },
-   40633: (xx, Hx, Ox) => {
-     xx.exports = {
-       init: function(xx) {
-         var Hx = Kx.nextPow2(xx);
-         tx.length < Hx && (rx.free(tx), tx = rx.mallocInt32(Hx));
-         Sx.length < Hx && (rx.free(Sx), Sx = rx.mallocInt32(Hx));
-         Dx.length < Hx && (rx.free(Dx), Dx = rx.mallocInt32(Hx));
-         ox.length < Hx && (rx.free(ox), ox = rx.mallocInt32(Hx));
-         ix.length < Hx && (rx.free(ix), ix = rx.mallocInt32(Hx));
-         Xx.length < Hx && (rx.free(Xx), Xx = rx.mallocInt32(Hx));
-         var Ox = 8 * Hx;
-         Ix.length < Ox && (rx.free(Ix), Ix = rx.mallocDouble(Ox))
-       },
-       sweepBipartite: function(xx, Hx, Ox, rx, Kx, Jx, ix, Xx, Ax, fx) {
-         for (var Tx = 0, ax = 2 * xx, Px = xx - 1, zx = ax - 1, Wx = Ox; Wx < rx; ++Wx) {
- ... (160 more removed lines; see GitHub link above)
+ 
+     function Fe() {
+       const ee = [];
+       for (const {
+           element: Pe
```

#### 41. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L792-L793` → after: `L529-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L529-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L529-L532) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L792-L793)

```diff
-     function Nx(xx, Hx, Ox, rx) {
-       xx[Ox] = rx, Hx[rx] = Ox
+     function ge(ee) {
+       return Ee.add(ee), () => {
+         Ee.delete(ee)
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L796-L804` → after: `L535-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L535-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L535-L542) · [Before (L796-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L796-L804)

```diff
-   40625: xx => {
-     function Hx(xx, Ox, rx) {
-       var Kx = 0 | xx[rx];
-       if (Kx <= 0) return [];
-       var hx, cx = new Array(Kx);
-       if (rx === xx.length - 1)
-         for (hx = 0; hx < Kx; ++hx) cx[hx] = Ox;
-       else
-         for (hx = 0; hx < Kx; ++hx) cx[hx] = Hx(xx, Ox, rx + 1);
+   39017: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => fe,
+       d: () => Ee
+     });
+     let Be = !1;
+ 
+     function fe() {
```

#### 43. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L807-L819` → after: `L545-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L545-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L545-L547) · [Before (L807-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L807-L819)

```diff
-     xx.exports = function(xx, Ox) {
-       switch ("undefined" === typeof Ox && (Ox = 0), typeof xx) {
-         case "number":
-           if (xx > 0) return function(xx, Hx) {
-             var Ox, rx;
-             for (Ox = new Array(xx), rx = 0; rx < xx; ++rx) Ox[rx] = Hx;
-             return Ox
-           }(0 | xx, Ox);
-           break;
-         case "object":
-           if ("number" === typeof xx.length) return Hx(xx, Ox, 0)
-       }
-       return []
+ 
+     function Ee(ee) {
+       return Be !== ee && (Be = ee, !0)
```

#### 44. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L822-L863` → after: `L550-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L550-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L550-L601) · [Before (L822-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L822-L863)

```diff
-   40566: (xx, Hx, Ox) => {
-     xx.exports = function() {
-       var xx = this;
-       this.components = {}, this.comps = this.components;
-       var Hx = this.components,
-         Ox = 1,
-         Kx = {},
-         hx = [],
-         cx = [],
-         Jx = {
-           timeout: !1,
-           removals: [],
-           multiComps: []
-         };
- 
-       function tx(xx, Ox) {
- ... (26 more removed lines; see GitHub link above)
+   43645: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       startPadGameplay: () => re
+     });
+     Pe(43551);
+     var Be = Pe(43560),
+       fe = Pe(2680),
+       Ee = Pe(24),
+       Ne = Pe(41642),
+       Qe = Pe(2588),
+       Fe = Pe(41674),
+       ge = Pe(26),
+       Ue = Pe(2595),
+       Ke = Pe(40978),
+       ke = Pe(10302),
+       ie = Pe(43569);
+ ... (36 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L866-L869` → after: `L604-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L604-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L604-L612) · [Before (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L866-L869)

```diff
-           xx.length = 0
-         }(Jx.multiComps), Jx.removals.length && function(xx) {
-           for (var Hx = 0; Hx < xx.length; Hx++) {
-             xx[Hx].flush()
+         })();
+         return {
+           update: (Me, Pe, Be) => {
+             ee.update((0, Ue.h)(), Me, Pe, Be)
+           },
+           release: ee.release,
+           uninstall: () => {
+             const Me = (0, Ue.h)();
+             Me && ee.uninstall(Me)
```

#### 46. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L964-L986` → after: `L615-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L615-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L615-L715) · [Before (L964-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L964-L986)

```diff
-         return xx
-       }, this.render = function(Ox) {
-         ox();
-         for (var rx = 0; rx < cx.length; rx++) {
-           var hx = cx[rx],
-             Jx = Hx[hx],
-             tx = Kx[hx];
-           Jx.xG(Ox, tx.list), ox()
-         }
-         return xx
-       }, this.removeMultiComponent = function(Ox, rx, hx) {
-         var cx = Hx[rx],
-           tx = Kx[rx];
-         if (!tx) throw new Error(`Unknown component: ${rx}.`);
-         if (!cx.multi) throw new Error("removeMultiComponent called on non-multi component");
-         return function(xx, Hx, Ox, rx) {
- ... (7 more removed lines; see GitHub link above)
+       };
+     var Se = Pe(43573);
+     Pe(40172), Pe(10168);
+     Pe(10187).d;
+     const re = () => {
+       const ee = (0, Se.c)((() => {
+           const ee = {
+             x: 0,
+             y: 0,
+             magnitude: 0,
+             headingOffset: 0,
+             jumpHeld: !1,
+             jumpPressedSinceTick: !1,
+             crouchHeld: !1,
+             running: !1,
+             sprintHeld: !1
+ ... (85 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L988-L1026` → after: `L717-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L717-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L717-L722) · [Before (L988-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L988-L1026)

```diff
-         }(Ox, cx, tx, hx), xx
-       }
-     };
-     var rx = Ox(40575)
-   },
-   40575: xx => {
-     function Hx(xx, Hx) {
-       var Ox = xx._map[Hx];
-       if (delete xx.hash[Hx], delete xx._map[Hx], Ox === xx.list.length - 1) xx.list.pop(), xx._idList.pop();
-       else {
-         var rx = xx.list.pop();
-         xx.list[Ox] = rx;
-         var Kx = xx._idList.pop();
-         xx._idList[Ox] = Kx, xx._map[Kx] = Ox
-       }
-     }
- ... (23 more removed lines; see GitHub link above)
+         })()),
+         Me = (0, Be.e)(),
+         Pe = null,
+         Ee = null;
+       return () => {
+         ee(), Me(), null === Pe || void 0 === Pe || Pe(), null === Ee || void 0 === Ee || Ee()
```

#### 48. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1030-L1069` → after: `L726-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L726-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L726-L742) · [Before (L1030-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1030-L1069)

```diff
-   40399: (xx, Hx, Ox) => {
-     xx = Ox.nmd(xx);
-     var rx = "__lodash_hash_undefined__",
-       Kx = 9007199254740991,
-       hx = "[object Arguments]",
-       cx = "[object Boolean]",
-       Jx = "[object Date]",
-       tx = "[object Function]",
-       Sx = "[object GeneratorFunction]",
-       Dx = "[object Map]",
-       ox = "[object Number]",
-       ix = "[object Object]",
-       Xx = "[object Promise]",
-       Ix = "[object RegExp]",
-       jx = "[object Set]",
-       Nx = "[object String]",
- ... (24 more removed lines; see GitHub link above)
+   39198: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       A: () => ge,
+       D: () => Qe,
+       G: () => Ue,
+       d: () => Be,
+       f: () => ie,
+       i: () => ke,
+       l: () => Ne,
+       o: () => me,
+       r: () => Ke,
+       u: () => Fe,
+       x: () => Oe
+     });
+     const Be = Math.PI / 2 - .001,
+       fe = 2 * Math.PI,
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1072` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L745) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1072)

```diff
-       return xx.set(Hx[0], Hx[1]), xx
+       Me.heading = ee.heading, Me.pitch = ee.pitch
```

#### 50. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1076-L1083` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L749-L750) · [Before (L1076-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1076-L1083)

```diff
-       return xx.add(Hx), xx
-     }
- 
-     function Lx(xx, Hx, Ox, rx) {
-       var Kx = -1,
-         hx = xx ? xx.length : 0;
-       for (rx && hx && (Ox = xx[++Kx]); ++Kx < hx;) Ox = Hx(Ox, xx[Kx], Kx, xx);
-       return Ox
+       const Pe = Me - ee;
+       return Pe - fe * Math.floor((Pe + Math.PI) / fe)
```

#### 51. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1086-L1091` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L753-L754) · [Before (L1086-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1086-L1091)

```diff
-     function Vx(xx) {
-       var Hx = !1;
-       if (null != xx && "function" != typeof xx.toString) try {
-         Hx = !!(xx + "")
-       } catch (Ox) {}
-       return Hx
+     function Fe(ee, Me, Pe) {
+       return ee + Qe(ee, Me) * Pe
```

#### 52. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1095-L1099` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L758-L760) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1095-L1099)

```diff
-       var Hx = -1,
-         Ox = Array(xx.size);
-       return xx.forEach((function(xx, rx) {
-         Ox[++Hx] = [rx, xx]
-       })), Ox
+       if (!Number.isFinite(ee)) return ee;
+       const Me = ee - fe * Math.floor(ee / fe);
+       return Me < fe ? Me : 0
```

#### 53. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1103-L1113` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L764) · [Before (L1103-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1103-L1113)

```diff
-       return function(Ox) {
-         return xx(Hx(Ox))
-       }
-     }
- 
-     function Zx(xx) {
-       var Hx = -1,
-         Ox = Array(xx.size);
-       return xx.forEach((function(xx) {
-         Ox[++Hx] = xx
-       })), Ox
+       return ee + Qe(ee, Me)
```

#### 54. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1152-L1157` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L768) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1152-L1157)

```diff
-       var Hx = -1,
-         Ox = xx ? xx.length : 0;
-       for (this.clear(); ++Hx < Ox;) {
-         var rx = xx[Hx];
-         this.set(rx[0], rx[1])
-       }
+       return ee < .5 ? 4 * ee * ee * ee : 1 - (-2 * ee + 2) ** 3 / 2
```

#### 55. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1161-L1196` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L772) · [Before (L1161-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1161-L1196)

```diff
-       var Hx = -1,
-         Ox = xx ? xx.length : 0;
-       for (this.clear(); ++Hx < Ox;) {
-         var rx = xx[Hx];
-         this.set(rx[0], rx[1])
-       }
-     }
- 
-     function bH(xx) {
-       var Hx = -1,
-         Ox = xx ? xx.length : 0;
-       for (this.clear(); ++Hx < Ox;) {
-         var rx = xx[Hx];
-         this.set(rx[0], rx[1])
-       }
-     }
- ... (20 more removed lines; see GitHub link above)
+       return Math.max(-Be, Math.min(Be, ee))
```

#### 56. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1200-L1325` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L776-L777) · [Before (L1200-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1200-L1325)

```diff
-       var rx = xx[Hx];
-       HH.call(xx, Hx) && BH(rx, Ox) && (void 0 !== Ox || Hx in xx) || (xx[Hx] = Ox)
-     }
- 
-     function sH(xx, Hx) {
-       for (var Ox = xx.length; Ox--;)
-         if (BH(xx[Ox][0], Hx)) return Ox;
-       return -1
-     }
- 
-     function nH(xx, Hx, Ox, rx, Kx, Xx, fx) {
-       var Qx;
-       if (rx && (Qx = Xx ? rx(xx, Kx, Xx, fx) : rx(xx)), void 0 !== Qx) return Qx;
-       if (!yH(xx)) return xx;
-       var mx = ZH(xx);
-       if (mx) {
- ... (110 more removed lines; see GitHub link above)
+       const Be = Math.cos(Me);
+       return Pe[0] = Be * Math.sin(ee), Pe[1] = -Math.sin(Me), Pe[2] = Be * Math.cos(ee), Pe
```

#### 57. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1329-L1335` → after: `L781-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L781-L782) · [Before (L1329-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1329-L1335)

```diff
-       Ox || (Ox = {});
-       for (var Kx = -1, hx = Hx.length; ++Kx < hx;) {
-         var cx = Hx[Kx],
-           Jx = rx ? rx(Ox[cx], xx[cx], cx, Ox, xx) : void 0;
-         mH(Ox, cx, void 0 === Jx ? xx[cx] : Jx)
-       }
-       return Ox
+       const fe = Math.sqrt(ee * ee + Pe * Pe);
+       return fe < Ee && Math.abs(Me) < Ee || (fe >= Ee && (Be.heading = Math.atan2(ee, Pe)), Be.pitch = ke(Math.atan2(-Me, fe) + 0)), Be
```

#### 58. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1339-L1343` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L786) · [Before (L1339-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1339-L1343)

```diff
-       var Ox = xx.__data__;
-       return function(xx) {
-         var Hx = typeof xx;
-         return "string" == Hx || "number" == Hx || "symbol" == Hx || "boolean" == Hx ? "__proto__" !== xx : null === xx
-       }(Hx) ? Ox["string" == typeof Hx ? "string" : "hash"] : Ox.map
+       return de(ee[0], ee[1], ee[2], Me)
```

#### 59. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1346-L1350` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L789-L790) · [Before (L1346-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1346-L1350)

```diff
-     function RH(xx, Hx) {
-       var Ox = function(xx, Hx) {
-         return null == xx ? void 0 : xx[Hx]
-       }(xx, Hx);
-       return lH(Ox) ? Ox : void 0
+     function Oe(ee, Me, Pe) {
+       return de(Me[0] - ee[0], Me[1] - ee[1], Me[2] - ee[2], Pe)
```

#### 60. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1352-L1420` → after: `L792-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L792-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L792-L801) · [Before (L1352-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1352-L1420)

```diff
-     dH.prototype.clear = function() {
-       this.__data__ = TH ? TH(null) : {}
-     }, dH.prototype.delete = function(xx) {
-       return this.has(xx) && delete this.__data__[xx]
-     }, dH.prototype.get = function(xx) {
-       var Hx = this.__data__;
-       if (TH) {
-         var Ox = Hx[xx];
-         return Ox === rx ? void 0 : Ox
-       }
-       return HH.call(Hx, xx) ? Hx[xx] : void 0
-     }, dH.prototype.has = function(xx) {
-       var Hx = this.__data__;
-       return TH ? void 0 !== Hx[xx] : HH.call(Hx, xx)
-     }, dH.prototype.set = function(xx, Hx) {
-       return this.__data__[xx] = TH && void 0 === Hx ? rx : Hx, this
- ... (53 more removed lines; see GitHub link above)
+   },
+   39010: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Fe
+     });
+     var Be = Pe(340),
+       fe = Pe(24),
+       Ee = Pe(39017),
+       Ne = Pe(1901),
+       Qe = Pe(2329);
```

#### 61. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1423-L1440` → after: `L804-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L804-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L804-L809) · [Before (L1423-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1423-L1440)

```diff
-       return !!(Hx = null == Hx ? Kx : Hx) && ("number" == typeof xx || mx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < Hx
-     }
- 
-     function VH(xx) {
-       var Hx = xx && xx.constructor;
-       return xx === ("function" == typeof Hx && Hx.prototype || kx)
-     }
- 
-     function wH(xx) {
-       if (null != xx) {
-         try {
-           return xH.call(xx)
-         } catch (Hx) {}
-         try {
-           return xx + ""
-         } catch (Hx) {}
- ... (2 more removed lines; see GitHub link above)
+       var Pe, Fe, ge;
+       if (!fe.d.get("isKeydownEnabled") || ee.repeat) return;
+       const Ue = ee.code;
+       "Escape" === ee.key ? (0, Ne.j)(ee) : null !== (Pe = Qe.s.OpenSettings) && void 0 !== Pe && Pe.includes(Ue) ? (0, Ne.I)(ee, Be.r.SETTINGS) : null !== (Fe = Qe.s.OpenCharacterCustomization) && void 0 !== Fe && Fe.includes(Ue) ? (0, Ee.c)() || (0, Ne.I)(ee, Be.r.CUSTOMISATION … [truncated]
+         showDebugOverlay: !fe.d.get("showDebugOverlay")
+       })
```

#### 62. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1442-L1461` → after: `L811-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L811-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L811-L817) · [Before (L1442-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1442-L1461)

```diff
- 
-     function BH(xx, Hx) {
-       return xx === Hx || xx !== xx && Hx !== Hx
-     }(IH && qH(new IH(new ArrayBuffer(1))) != ax || jH && qH(new jH) != Dx || NH && qH(NH.resolve()) != Xx || AH && qH(new AH) != jx || fH && qH(new fH) != fx) && (qH = function(xx) {
-       var Hx = OH.call(xx),
-         Ox = Hx == ix ? xx.constructor : void 0,
-         rx = Ox ? wH(Ox) : void 0;
-       if (rx) switch (rx) {
-         case aH:
-           return ax;
-         case PH:
-           return Dx;
-         case zH:
-           return Xx;
-         case WH:
-           return jx;
- ... (4 more removed lines; see GitHub link above)
+   },
+   39303: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => de,
+       e: () => ie,
+       g: () => Ke,
+       i: () => ke
```

#### 63. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1463` → after: `L819-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L819-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L819-L823) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1463)

```diff
-     var ZH = Array.isArray;
+     const Be = "Plugin|SeasonPass|RewardsCredited",
+       fe = 40;
+     const Ee = "Plugin|RankBenefits|Popup",
+       Ne = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       Qe = 32;
```

#### 64. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1466-L1472` → after: `L826-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L826-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L826-L865) · [Before (L1466-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1466-L1472)

```diff
-       return null != xx && function(xx) {
-         return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= Kx
-       }(xx.length) && !kH(xx)
-     }
-     var CH = iH || function() {
-       return !1
-     };
+       if ("object" !== typeof ee || null === ee) return null;
+       const {
+         benefit: Me,
+         titleKey: Pe,
+         textKey: Be,
+         params: fe,
+         lapsed: Ee,
+         textKeyNoPurchase: Fe,
+         details: ge,
+         noteKey: Ue,
+         onlyWhereSold: Ke
+       } = ee;
+       if (ke = Me, !Ne.includes(ke) || "string" !== typeof Pe || "string" !== typeof Be || "boolean" !== typeof Ee) return null;
+       var ke;
+       const ie = {};
+       if ("object" === typeof fe && null !== fe)
+ ... (24 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1475-L1476` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L868) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1475-L1476)

```diff
-       var Hx = yH(xx) ? OH.call(xx) : "";
-       return Hx == tx || Hx == Sx
+       Ue = ee
```

#### 66. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1479-L1481` → after: `L871-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L871-L873) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1479-L1481)

```diff
-     function yH(xx) {
-       var Hx = typeof xx;
-       return !!xx && ("object" == Hx || "function" == Hx)
+     function ke() {
+       const ee = Ue;
+       return Ue = null, ee
```

#### 67. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1485-L1508` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L877) · [Before (L1485-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1485-L1508)

```diff
-       return gH(xx) ? QH(xx) : function(xx) {
-         if (!VH(xx)) return XH(xx);
-         var Hx = [];
-         for (var Ox in Object(xx)) HH.call(xx, Ox) && "constructor" != Ox && Hx.push(Ox);
-         return Hx
-       }(xx)
-     }
-     xx.exports = function(xx) {
-       return nH(xx, !0, !0)
-     }
-   },
-   40788: xx => {
-     function Hx(xx, Hx, Ox) {
-       for (var rx = xx.length, Kx = -1 / 0, hx = 1 / 0, cx = 0; cx < rx; cx++) {
-         var Jx = (Ox[0][cx] - xx[cx]) / Hx[cx],
-           tx = (Ox[1][cx] - xx[cx]) / Hx[cx];
- ... (8 more removed lines; see GitHub link above)
+       return "refetchCode" === ee || "devDownloadJson" === ee || ee.startsWith("Plugin")
```

#### 68. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1523-L1657` → after: `L880-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L880-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L880-L929) · [Before (L1523-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1523-L1657)

```diff
-     function Kx(xx) {
-       for (var Hx, Ox, Kx = 0, hx = xx.length, cx = 0; cx < xx.length;) {
-         for (Hx = xx[cx], Ox = 0; cx < hx && xx[cx] === Hx;) ++cx, ++Ox;
-         Kx += rx.log2(Ox) / 7 | 0, Kx += rx.log2(Hx >>> 0) / 7 | 0, Kx += 2
-       }
-       return Kx
-     }
-     Hx.size = Kx, Hx.encode = function(xx, Hx) {
-       Hx || (Hx = new Uint8Array(Kx(xx)));
-       for (var Ox, rx, hx = 0, cx = Hx.length, Jx = 0; Jx < xx.length;) {
-         for (Ox = xx[Jx], rx = 0; Jx < xx.length && xx[Jx] === Ox;) ++Jx, ++rx;
-         for (; hx < cx && rx >= 128;) Hx[hx++] = 128 + (127 & rx), rx >>>= 7;
-         if (hx >= cx) throw new Error("RLE buffer overflow");
-         for (Hx[hx++] = rx, Ox >>>= 0; hx < cx && Ox >= 128;) Hx[hx++] = 128 + (127 & Ox), Ox >>>= 7;
-         if (hx >= cx) throw new Error("RLE buffer overflow");
-         Hx[hx++] = Ox
- ... (119 more removed lines; see GitHub link above)
+     function de(ee, Me) {
+       if ("refetchCode" !== ee)
+         if ("Plugin|MobAiPlugin|ShowPetUi" !== ee)
+           if (ee !== Be)
+             if (ee !== Ee) Promise.all([Pe.e(126), Pe.e(127), Pe.e(123), Pe.e(124), Pe.e(263)]).then((() => Pe(55165))).then((Pe => {
+               let {
+                 runClientGameMessage: Be
+               } = Pe;
+               Be(ee, Me)
+             })).catch((Me => {
+               console.error(`Game message ${ee} failed`, Me)
+             }));
+             else {
+               const Be = Fe(Me);
+               if (null === Be) return;
+               Promise.all([Pe.e(147), Pe.e(636)]).then((() => Pe(55162))).then((ee => {
+ ... (34 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1660-L1741` → after: `L932-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L932-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L932-L939) · [Before (L1660-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1660-L1741)

```diff
-   40114: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Kx
-     });
-     var rx = Ox(39428);
-     class Kx {
-       constructor(xx, Hx, Ox, Kx) {
-         this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
-       }
-       Jhx() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
- ... (66 more removed lines; see GitHub link above)
+   41574: (ee, Me, Pe) => {
+     function Be(ee, Me, Pe, Be, fe) {
+       var Ee = {};
+       return Object.keys(Be).forEach((function(ee) {
+         Ee[ee] = Be[ee]
+       })), Ee.enumerable = !!Ee.enumerable, Ee.configurable = !!Ee.configurable, ("value" in Ee || Ee.initializer) && (Ee.writable = !0), Ee = Pe.slice().reverse().reduce((function(Pe, Be) {
+         return Be(ee, Me, Pe) || Pe
+       }), Ee), fe && void 0 !== Ee.initializer && (Ee.value = Ee.initializer ? Ee.initializer.call(fe) : void 0, Ee.initializer = void 0), void 0 === Ee.initializer && (Object.defineProperty(ee, Me, Ee), Ee = null), Ee
```

#### 70. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1760-L1775` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L942-L943) · [Before (L1760-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1760-L1775)

```diff
-       d: () => rx
-     });
-     class rx {
-       constructor(xx, Hx, Ox, rx) {
-         this.x = xx, this.y = Hx, this.width = Ox, this.height = rx
-       }
-       toGlobal(xx, Hx) {
-         return new rx(this.x * xx, this.y * Hx, this.width * xx, this.height * Hx)
-       }
-       toGlobalToRef(xx, Hx, Ox) {
-         return Ox.x = this.x * xx, Ox.y = this.y * Hx, Ox.width = this.width * xx, Ox.height = this.height * Hx, this
-       }
-       clone() {
-         return new rx(this.x, this.y, this.width, this.height)
-       }
-     }
+       c: () => Be
+     })
```

#### 71. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1777-L1782` → after: `L945-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L945-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L945-L952) · [Before (L1777-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1777-L1782)

```diff
-   40270: (xx, Hx, Ox) => {
-     function rx() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
-         const Hx = 16 * Math.random() | 0;
-         return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
-       }))
+   41568: (ee, Me, Pe) => {
+     function Be(ee, Me, Pe, Be) {
+       Pe && Object.defineProperty(ee, Me, {
+         enumerable: Pe.enumerable,
+         configurable: Pe.configurable,
+         writable: Pe.writable,
+         value: Pe.initializer ? Pe.initializer.call(Be) : void 0
+       })
```

#### 72. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L1785` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/268.js#L955) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/268.js#L1785)

```diff
-       d: () => rx
+       e: () => Be
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269, 275, 279];
+ export const ids = [269];
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L4-L7)

```diff
-   43003: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx,
-       e: () => Jx
+   43877: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       LobbyManageView: () => ZM
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9-L40` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L8-L27) · [Before (L9-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L9-L40)

```diff
-     var rx = Ox(41066),
-       Kx = Ox(42758),
-       hx = Ox(42986),
-       cx = {};
-     class Jx {
-       constructor(xx) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = xx, this.checkInputs = () => {}
-       }
-       add(xx) {
-         const Hx = xx.getSimpleName();
-         this.attached[Hx] ? rx.d.Warn("camera input of type " + Hx + " already exists on camera") : (this.attached[Hx] = xx, xx.camera = this.camera, xx.checkInputs && (this.checkInputs = this._addCheckInputs(xx.checkInputs.bind(xx))), this.attachedToElement && xx.attachControl(t … [truncated]
-       }
-       remove(xx) {
-         for (const Hx in this.attached) {
-           const Ox = this.attached[Hx];
-           if (Ox === xx) return Ox.detachControl(), Ox.camera = null, delete this.attached[Hx], void this.rebuildInputCheck()
- ... (16 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1729),
+       Ee = Pe(39483),
+       Ne = Pe(3538),
+       Qe = Pe(3543),
+       Fe = Pe(3529),
+       ge = Pe(39093);
+ 
+     function Ue() {
+       const [ee, Me] = (0, Be.useState)(new Map);
+       return {
+         get: Me => ee.get(Me),
+         hold: (0, Be.useCallback)(((ee, Pe, Be) => {
+           Me((Me => new Map(Me).set(ee, Pe))), Be.then((() => {
+             Me((Me => {
+               const Pe = new Map(Me);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L42-L46` → after: `L29-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L29-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L29-L227) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L42-L46)

```diff
-       attachElement() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           xx = !hx.d.ForceAttachControlToAlwaysPreventDefault && xx, this.attachedToElement = !0, this.noPreventDefault = xx;
-           for (const Hx in this.attached) this.attached[Hx].attachControl(xx)
+     }
+     var Ke = Pe(1251),
+       ke = Pe.n(Ke),
+       ie = Pe(1355),
+       de = Pe(1585),
+       me = Pe(1576),
+       Oe = Pe(3885),
+       Re = Pe(4410),
+       ue = Pe(4887);
+     var Ze = Pe(2306),
+       Se = Pe(1702),
+       re = Pe(39100),
+       Ie = Pe(3875),
+       De = Pe(3993),
+       be = Pe(39241),
+       ve = Pe(4564),
+ ... (183 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L48-L58` → after: `L229-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L229-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L229-L558) · [Before (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L48-L58)

```diff
-       }
-       detachElement() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Hx in this.attached) this.attached[Hx].detachControl(), xx && (this.attached[Hx].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const xx in this.attached) {
-           const Hx = this.attached[xx];
-           Hx.checkInputs && (this.checkInputs = this._addCheckInputs(Hx.checkInputs.bind(Hx)))
+       } else "banned" === Qe.section ? null !== Qe.bannedAt && (je = ae(Oe, Re.code, "lobbyManage:bannedAgo", Qe.bannedAt, Ce)) : "banned" === Fe && (je = Oe("lobbyManageEntry:unbanned"));
+       return (0, Je.jsx)("div", {
+         className: "LobbyManagePlayerRow",
+         "data-lobby-manage-row": Ne,
+         children: (0, Je.jsxs)(Ie.e, {
+           playerSocialPreview: qe,
+           isFriend: ze,
+           status: je,
+           opensProfileCard: !ge && (0, De.l)(!0, Ne, ke),
+           zIndex: me,
+           children: [null !== ue && (0, Je.jsxs)("div", {
+             className: "LobbyManageButtons",
+             children: ["ban" === ue.kind && (0, Je.jsxs)(Se.K, {
+               className: "LobbyManageIconButton SmallTextLight",
+               analyticsClick: {
+                 id: "lobby_manage.ban",
+ ... (314 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L60-L69` → after: `L560-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L560-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L560-L577) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L60-L69)

```diff
-       }
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
-       }
-       serialize(xx) {
-         const Hx = {};
-         for (const Ox in this.attached) {
-           const xx = this.attached[Ox],
-             rx = Kx.c.Serialize(xx);
-           Hx[xx.getClassName()] = rx
+       }({
+         refused: fe.refused.map((ee => ee.name)),
+         listed: Ne,
+         here: fe.here.map((ee => ee.name)),
+         friends: ue.flatMap((ee => "here" === ee.place ? [] : [ee.friend.name])),
+         excluded: [...null === Re ? [] : [Re], ...[...fe.here, ...fe.away].flatMap((ee => "none" === ee.role || (0, qe.i)(Ne, ee.name) ? [] : [ee.name]))]
+       }), [Ie] = (0, Be.useState)(re), [ve, ne] = (0, Be.useState)([]), Ae = function(ee, Me, Pe) {
+         const Be = je(Pe),
+           fe = je([...Pe, ...ee.refused, ...ee.listed, ...ee.suggested]),
+           Ee = Pe => [...ee[Pe].filter((ee => !Be.has(ee.toLowerCase()))), ...Me[Pe].filter((ee => {
+             const Me = ee.toLowerCase();
+             return !fe.has(Me) && (fe.add(Me), !0)
+           }))];
+         return {
+           added: [...Pe],
+           refused: Ee("refused"),
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L71-L82` → after: `L579-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L579-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L579-L600) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L71-L82)

```diff
-         xx.inputsmgr = Hx
-       }
-       parse(xx) {
-         const Hx = xx.inputsmgr;
-         if (Hx) {
-           this.clear();
-           for (const xx in Hx) {
-             const Ox = cx[xx];
-             if (Ox) {
-               const rx = Hx[xx],
-                 hx = Kx.c.Parse((() => new Ox), rx, null);
-               this.add(hx)
+       }(Ie, re, ve), oe = (ee, Me) => {
+         var Pe, Be;
+         const Ee = ee.toLowerCase(),
+           Ne = Se.get(Ee),
+           ge = fe.here.find((ee => ee.name.toLowerCase() === Ee)),
+           ie = fe.refused.find((ee => ee.name.toLowerCase() === Ee)),
+           de = null !== (Pe = null === Ue || void 0 === Ue ? void 0 : Ue(ee)) && void 0 !== Pe ? Pe : null;
+         let me = null;
+         de ? me = (0, Je.jsx)(Xe, {
+           status: de
+         }) : ie ? me = ae(Ke, ke.code, "lobbyManage:triedToJoinAgo", ie.at, Date.now()) : Ne && ge ? me = Ke("lobbyManage:friendHere") : Ne ? me = "online" === Ne.place ? Ke("lobbyManage:friendOnline") : Ke("lobbyManage:friend") : ge && (me = Ke("lobbyManage:hereStatus"));
+         let Oe = null !== (Be = null === Ne || void 0 === Ne ? void 0 : Ne.friend) && void 0 !== Be ? Be : (0, be.h)(ee, null);
+         return !Ne && null !== ge && void 0 !== ge && ge.id && (Oe = (0, De.h)(ge.id, ge.name).playerSocialPreview), (0, Je.jsx)(pe.d, {
+           playerSocialPreview: Oe,
+           isFriend: void 0 !== Ne,
+           hideFriendBadge: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L85-L91` → after: `L603-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L603-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L603-L616) · [Before (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L85-L91)

```diff
-         } else
-           for (const Ox in this.attached) {
-             const Hx = cx[this.attached[Ox].getClassName()];
-             if (Hx) {
-               const rx = Kx.c.Parse((() => new Hx), xx, null);
-               this.remove(this.attached[Ox]), this.add(rx)
-             }
+         }, Ee)
+       }, we = [...Ae.added, ...Ae.refused];
+       return (0, Je.jsxs)("div", {
+         className: "LobbyManageBox",
+         children: [(0, Je.jsx)(Oe.e, {
+           label: Ke("worldSocial:whitelist"),
+           meta: Ne.length
+         }), (0, Je.jsx)(ce.b, {
+           label: Ke("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: Ke("socialBar:enterPlayerName"),
+           onSubmit: async ee => {
+             const Me = await ge(ee);
+             return Me.ok && ne((Me => [ee, ...Me])), Me
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L93` → after: `L618-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L618-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L618-L638) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L93)

```diff
-       }
+         }), we.length > 0 && (0, Je.jsx)("div", {
+           className: "PlayerRows",
+           children: we.map(((ee, Me) => oe(ee, we.length - Me)))
+         }), (0, Je.jsx)(le, {
+           names: Ae.listed,
+           cap: 8,
+           filterFrom: 8,
+           moreLabel: Ke("lobbyManage:allOnWhitelist", {
+             count: Ae.listed.length
+           }),
+           renderRow: oe
+         }), (0, Je.jsx)(le, {
+           names: Ae.suggested,
+           cap: 8,
+           filterFrom: null,
+           moreLabel: Ke("lobbyManage:allCount", {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L95-L140` → after: `L640-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L640-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L640-L802) · [Before (L95-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L95-L140)

```diff
-   },
-   43009: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => rx.c
-     });
-     var rx = Ox(43011);
-     (0, rx.g)()
-   },
-   43011: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Dx,
-       g: () => ix
-     });
-     var rx = Ox(42735),
-       Kx = Ox(42738),
-       hx = Ox(39428),
- ... (30 more removed lines; see GitHub link above)
+ 
+     function he(ee) {
+       let {
+         manage: Me,
+         listing: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, ie.A)(), Ee = (ee, Pe) => ((0, fe.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: ee
+       }), Me.send({
+         type: "setListing",
+         field: ee,
+         value: Pe
+       }, `listing:${ee}`)), Ne = ee => {
+ ... (147 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L142-L144` → after: `L804-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L804-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L804-L1059) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L142-L144)

```diff
-           transferToNodeMaterialEffect(xx, Hx) {
-             const Ox = hx.n.Normalize(this.direction);
-             return xx.setFloat3(Hx, Ox.x, Ox.y, Ox.z), this
+         }), Pe
+       }, De = (ee, Me) => {
+         null !== Me && "error" in Me && Pe.showStatus(ee, {
+           ok: !1,
+           text: [Qe(Me.error)]
+         })
+       }, be = async ee => {
+         if (null === Fe || ee === Fe.visibility) return;
+         (0, fe.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: ee
+         });
+         const Me = "whitelist" === ee ? (0, qe.f)((0, qe.g)(de.friends, Ee, Re.here.map((ee => ee.name))), (0, ze.c)(Ee), Fe.whitelist) : [],
+           Pe = await Ie({
+             setVisibility: ee
+           }, (Me => ({
+ ... (240 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L146-L147` → after: `L1061-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1061-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1061-L1167) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L146-L147)

```diff
-           computeWorldMatrix() {
-             return this._worldMatrix || (this._worldMatrix = hx.b.Identity()), this._worldMatrix
+         }), "action" === Pe.kind && (0, Je.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [Oe.length > 3 && (0, Je.jsx)(ve.c, {
+             options: Oe,
+             value: {
+               value: "",
+               label: null !== me && void 0 !== me ? me : ke
+             },
+             disabled: Ee,
+             revealOnOpen: !0,
+             onChange: ee => {
+               Ke(ee.value)
+             }
+           }), Oe.length > 0 && Oe.length <= 3 && Oe.map((ee => (0, Je.jsx)(Se.k, {
+             className: "SmallTextLight",
+             disabled: Ee,
+ ... (91 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L149-L150` → after: `L1169-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1169-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1169-L1229) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L149-L150)

```diff
-           getTypeID() {
-             return Jx.e.LIGHTTYPEID_HEMISPHERICLIGHT
+         }));
+         return {
+           group: Be,
+           title: fe,
+           items: Ee
+         }
+       }))
+     }
+ 
+     function KM(ee) {
+       return ee.flatMap((ee => {
+         let {
+           items: Me
+         } = ee;
+         return Me.flatMap((ee => {
+           let {
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L152-L153` → after: `L1231-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1231-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1231-L1356) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L152-L153)

```diff
-           prepareLightSpecificDefines(xx, Hx) {
-             xx["HEMILIGHT" + Hx] = !0
+         }, `rule:${ee.key}`, void 0 === Be ? Ee("lobbyManage:setJustNow") : void 0)
+       }), [Me, Ee]), re = ee => {
+         const Pe = `rule:${ee.key}`;
+         return (0, Je.jsx)(QM, {
+           rule: ee,
+           value: ge(ee),
+           status: Me.statusOf(Pe),
+           pending: Me.isPending(Pe),
+           hiddenNames: Ne,
+           pG: ue,
+           onAction: Se
+         }, ee.key)
+       };
+       return (0, Je.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: Ke.map((ee => {
+ ... (110 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L155-L186` → after: `L1358-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1358-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1358-L1383) · [Before (L155-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L155-L186)

```diff
-         }, (() => {
-           const hx = "function" === typeof Symbol && Symbol.metadata ? Object.create(tx[Symbol.metadata] ?? null) : void 0;
-           Hx = [(0, Kx.p)()], Ox = [(0, Kx.J)()], (0, rx.h)(null, null, Hx, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: xx => "groundColor" in xx,
-               get: xx => xx.groundColor,
-               set: (xx, Hx) => {
-                 xx.groundColor = Hx
-               }
-             },
-             metadata: hx
-           }, Sx, Dx), (0, rx.h)(null, null, Ox, {
- ... (16 more removed lines; see GitHub link above)
+         }), [Pe, Ee]), Ee ? 1 / 0 : Pe
+       }(1, Ae.length), oe = Ae.slice(0, ae), we = new Set(oe), Xe = ae < Ae.length, le = Xe ? oe.filter((ee => "rules" === ee)).length * dM : 1 / 0, Ge = (0, Be.useRef)(ee.focusRequest);
+       Ge.current = ee.focusRequest;
+       const Ve = ee => {
+           Ze.current = ee, me(ee)
+         },
+         ye = () => {
+           var ee, Me;
+           Fe.current.style.scrollPaddingTop = `${null!==(ee=null===(Me=Ue.current)||void 0===Me?void 0:Me.offsetHeight)&&void 0!==ee?ee:0}px`
+         },
+         Le = ee => {
+           const Me = Fe.current,
+             Pe = Ke.current.get(ee);
+           if (void 0 === Pe) return;
+           const Be = document.activeElement,
+             fe = Ge.current,
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L189-L191` → after: `L1458-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1458-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1458-L1492) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L189-L191)

```diff
-         })(), xx
-       })(),
-       ox = !1;
+         }), (0, Je.jsx)("div", {
+           ref: ge,
+           className: ke()("LobbyManageInner", {
+             Staging: Xe
+           }),
+           children: Ee.filter((ee => we.has(ee))).map((Me => {
+             const Pe = Me === de;
+             return (0, Je.jsxs)("section", {
+               ref: ee => {
+                 ee ? Ke.current.set(Me, ee) : Ke.current.delete(Me)
+               },
+               className: "LobbyManageSection",
+               "data-pad-initial-area": Pe || void 0,
+               children: [Ee.length > 1 && (0, Je.jsx)("div", {
+                 className: "LobbyManageSectionHeading",
+                 "data-pad-focusable": Pe || void 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L193-L194` → after: `L1494-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1494-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1494-L1555) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L193-L194)

```diff
-     function ix() {
-       ox || (ox = !0, tx.c.AddNodeConstructor("Light_Type_3", ((xx, Hx) => () => new Dx(xx, hx.n.Zero(), Hx))), (0, Sx.f)("BABYLON.HemisphericLight", Dx))
+     function uM(ee) {
+       return void 0 === (null === ee || void 0 === ee ? void 0 : ee.page) ? null : {
+         page: ee.page,
+         seq: ee.seq
+       }
+     }
+ 
+     function ZM(ee) {
+       let {
+         leaderboard: Me
+       } = ee;
+       const Pe = function() {
+           const ee = (0, Fe.k)("lobbyManage"),
+             [Me, Pe] = (0, Be.useReducer)((ee => ee + 1), 0),
+             [fe] = (0, Be.useState)((() => new ge.d(Pe)));
+           return (0, Be.useEffect)((() => {
+ ... (46 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L197-L205` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1558) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L197-L205)

```diff
-   39549: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       Color3: () => rx.e,
-       e: () => rx.g
-     });
-     var rx = Ox(39555);
-     (0, rx.h)()
-   },
-   40111: (xx, Hx, Ox) => {
+   39093: (ee, Me, Pe) => {
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L207` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1560-L1561) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L207)

```diff
-       d: () => Kx
+       d: () => Ue,
+       f: () => Fe
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L209` → after: `L1563-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1563-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1563-L1596) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L209)

```diff
-     var rx = Ox(40114);
+     var Be = Pe(1729),
+       fe = Pe(2293),
+       Ee = Pe(2269);
+     const Ne = 1e4;
+     let Qe = 0;
+ 
+     function Fe(ee) {
+       const Me = ++Qe;
+       return new Promise((Pe => {
+         const Qe = Me => {
+             Fe(), clearTimeout(ge), !1 === (null === Me || void 0 === Me ? void 0 : Me.ok) && (0, Be.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: ee.type
+             }), Pe(Me)
+           },
+           Fe = fe.e.subscribe("lobbyManage", (ee => {
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L211-L218` → after: `L1598-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1598-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1598-L1600) · [Before (L211-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L211-L218)

```diff
-       static GetPlanes(xx) {
-         const Hx = [];
-         for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
-         return Kx.GetPlanesToRef(xx, Hx), Hx
-       }
-       static GetNearPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
+       constructor(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fe;
+         this.onChange = ee, this.sendAction = Me, this.pending = new Map, this.statuses = new Map
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L220-L222` → after: `L1602-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1602-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1602-L1636) · [Before (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L220-L222)

```diff
-       static GetFarPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
+       send(ee, Me, Pe) {
+         var Be;
+         return this.statuses.delete(Me), this.pending.set(Me, (null !== (Be = this.pending.get(Me)) && void 0 !== Be ? Be : 0) + 1), this.sendAction(ee).then((ee => {
+           var Be;
+           const fe = null !== ee && void 0 !== ee ? ee : {
+               requestId: -1,
+               ok: !1,
+               message: ge
+             },
+             Ee = (null !== (Be = this.pending.get(Me)) && void 0 !== Be ? Be : 1) - 1;
+           Ee > 0 ? this.pending.set(Me, Ee) : this.pending.delete(Me);
+           const Ne = !fe.ok || fe.message.length > 0 ? fe.message : null === Pe ? null : [Pe];
+           return null !== Ne && this.statuses.set(Me, {
+             ok: fe.ok,
+             text: Ne,
+             until: Date.now() + 4e3
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L224-L226` → after: `L1638-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1638-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1638-L1643) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L224-L226)

```diff
-       static GetLeftPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
+       statusOf(ee, Me) {
+         const Pe = this.statuses.get(ee);
+         return !Pe || Pe.until <= Me ? null : {
+           ok: Pe.ok,
+           text: Pe.text
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L228-L230` → after: `L1645-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1645-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1645-L1646) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L228-L230)

```diff
-       static GetRightPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] - Ox[0], Hx.normal.y = Ox[7] - Ox[4], Hx.normal.z = Ox[11] - Ox[8], Hx.d = Ox[15] - Ox[12], Hx.normalize()
+       isPending(ee) {
+         return this.pending.has(ee)
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L232-L234` → after: `L1648-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1648-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1648-L1675) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L232-L234)

```diff
-       static GetTopPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] - Ox[1], Hx.normal.y = Ox[7] - Ox[5], Hx.normal.z = Ox[11] - Ox[9], Hx.d = Ox[15] - Ox[13], Hx.normalize()
+     }
+   },
+   39100: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe,
+       f: () => Ke,
+       i: () => Ue,
+       j: () => ge,
+       l: () => Ne,
+       m: () => Be,
+       p: () => Ee
+     });
+     const Be = 2;
+ 
+     function fe(ee, Me, Pe) {
+       const Be = ee.filter((ee => ee.name !== Me)),
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L236-L238` → after: `L1677-L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1677-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1677-L1690) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L236-L238)

```diff
-       static GetBottomPlaneToRef(xx, Hx) {
-         const Ox = xx.m;
-         Hx.normal.x = Ox[3] + Ox[1], Hx.normal.y = Ox[7] + Ox[5], Hx.normal.z = Ox[11] + Ox[9], Hx.d = Ox[15] + Ox[13], Hx.normalize()
+     }
+ 
+     function Ne(ee, Me, Pe) {
+       const Be = new Set([...ee.here, ...ee.away, ...ee.banned]),
+         fe = Ee(Me, Pe),
+         Ne = Me => {
+           const Pe = fe[Me].filter((ee => !Be.has(ee)));
+           for (const ee of Pe) Be.add(ee);
+           return [...ee[Me], ...Pe]
+         };
+       return {
+         here: Ne("here"),
+         away: Ne("away"),
+         banned: Ne("banned")
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L240-L241` → after: `L1692-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1692-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1692-L1710) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L240-L241)

```diff
-       static GetPlanesToRef(xx, Hx) {
-         Kx.GetNearPlaneToRef(xx, Hx[0]), Kx.GetFarPlaneToRef(xx, Hx[1]), Kx.GetLeftPlaneToRef(xx, Hx[2]), Kx.GetRightPlaneToRef(xx, Hx[3]), Kx.GetTopPlaneToRef(xx, Hx[4]), Kx.GetBottomPlaneToRef(xx, Hx[5])
+     }
+ 
+     function Qe(ee, Me) {
+       const Pe = ee.here.find((ee => ee.name === Me));
+       if (Pe) return {
+         section: "here",
+         player: Pe
+       };
+       const Be = ee.banned.find((ee => ee.name === Me));
+       if (Be) return {
+         section: "banned",
+         bannedAt: Be.at
+       };
+       const fe = ee.away.find((ee => ee.name === Me));
+       return fe ? {
+         section: "away",
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L243-L246` → after: `L1712-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1712-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1712-L1742) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L243-L246)

```diff
-       static IsPointInFrustum(xx, Hx) {
-         for (let Ox = 0; Ox < 6; Ox++)
-           if (Hx[Ox].dotCoordinate(xx) < 0) return !1;
-         return !0
+     }
+     const Fe = {
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
+ 
+     function ge(ee) {
+       const Me = ee.can.roles.filter((Me => "none" !== Me || "none" !== ee.role));
+       return Me.some((Me => Me !== ee.role)) ? Me : []
+     }
+ 
+     function Ue(ee, Me) {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L250` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1750) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L250)

```diff
-   40114: (xx, Hx, Ox) => {
+   39252: (ee, Me, Pe) => {
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L254-L331` → after: `L1754-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1754-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1754-L1821) · [Before (L254-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L254-L331)

```diff
-     var rx = Ox(39428);
-     class Kx {
-       constructor(xx, Hx, Ox, Kx) {
-         this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
-       }
-       Jhx() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let xx = this.normal.getHashCode();
- ... (62 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(1951),
+       Qe = Pe(1702),
+       Fe = Pe(1576),
+       ge = Pe(1585),
+       Ue = Pe(1456);
+ 
+     function Ke(ee) {
+       let {
+         label: Me,
+         icon: Pe,
+         placeholder: fe,
+         onSubmit: Ke
+       } = ee;
+ ... (52 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L335-L343` → after: `L1824-L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1824-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1824-L1826) · [Before (L335-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L335-L343)

```diff
-   39424: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       Matrix: () => rx.b,
-       Quaternion: () => rx.f,
-       RegisterMathVector: () => rx.i,
-       TmpVectors: () => rx.j,
-       Vector2: () => rx.m,
-       hj: () => rx.n,
-       Vector4: () => rx.o
+   39234: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ke
```

#### 32. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L345-L346` → after: `L1828-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1828-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1828-L1894) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L345-L346)

```diff
-     var rx = Ox(39428);
-     (0, rx.i)()
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(1355),
+       Qe = Pe(1585),
+       Fe = Pe(1456);
+     const ge = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+       },
+       Ue = ["unlisted", "public", "whitelist", "private"];
+ 
+     function Ke(ee) {
+       let {
+ ... (51 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L348` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1896) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L348)

```diff
-   40448: (xx, Hx, Ox) => {
+   39245: (ee, Me, Pe) => {
```

#### 34. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L352-L364` → after: `L1900-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1900-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1900-L1942) · [Before (L352-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L352-L364)

```diff
-     class rx {
-       constructor(xx, Hx, Ox, rx) {
-         this.x = xx, this.y = Hx, this.width = Ox, this.height = rx
-       }
-       toGlobal(xx, Hx) {
-         return new rx(this.x * xx, this.y * Hx, this.width * xx, this.height * Hx)
-       }
-       toGlobalToRef(xx, Hx, Ox) {
-         return Ox.x = this.x * xx, Ox.y = this.y * Hx, Ox.width = this.width * xx, Ox.height = this.height * Hx, this
-       }
-       clone() {
-         return new rx(this.x, this.y, this.width, this.height)
-       }
+     var Be = Pe(1355),
+       fe = Pe(3875),
+       Ee = Pe(5298),
+       Ne = Pe(1456);
+ 
+     function Qe(ee) {
+       let {
+         IK: Me,
+         children: Pe,
+         ...Qe
+       } = ee;
+       const {
+         t: Fe
+       } = (0, Be.A)();
+       return (0, Ne.jsx)("div", {
+         className: "WhitelistTickRow",
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L367` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1945) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L367)

```diff
-   43148: (xx, Hx, Ox) => {
+   39228: (ee, Me, Pe) => {
```

#### 36. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L371-L375` → after: `L1949-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1949-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1949-L1959) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L371-L375)

```diff
-     var rx = Ox(39428),
-       Kx = Ox(39555),
-       hx = Ox(43156),
-       cx = Ox(43165),
-       Jx = Ox(43179);
+     var Be = Pe(59),
+       fe = Pe(1355),
+       Ee = Pe(2193),
+       Ne = Pe(105),
+       Qe = Pe(24),
+       Fe = Pe(1729),
+       ge = Pe(3913),
+       Ue = Pe(35996),
+       Ke = Pe(1702),
+       ke = Pe(1585),
+       ie = Pe(1456);
```

#### 37. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L378-L425` → after: `L1962-L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1962-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L1962-L2047) · [Before (L378-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L378-L425)

```diff
-       let Hx = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const Ox = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         hx = [],
-         tx = xx.width || xx.size || 1,
-         Sx = xx.height || xx.size || 1,
-         Dx = xx.depth || xx.size || 1,
-         ox = xx.wrap || !1;
-       let ix = void 0 === xx.topBaseAt ? 1 : xx.topBaseAt,
-         Xx = void 0 === xx.bottomBaseAt ? 0 : xx.bottomBaseAt;
-       ix = (ix + 4) % 4, Xx = (Xx + 4) % 4;
-       let Ix = [2, 0, 3, 1][ix],
-         jx = [2, 0, 1, 3][Xx],
-         Nx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (ox) {
-         Hx = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Nx = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let xx = [
- ... (32 more removed lines; see GitHub link above)
+       let {
+         worldCode: Me,
+         message: Pe
+       } = ee;
+       const {
+         t: de
+       } = (0, fe.A)(), {
+         isTouchScreen: me
+       } = (0, Qe.o)(["isTouchScreen"]), Oe = Ne.featureFlags.canUseInviteLinks, Re = (0, Ue.i)(Oe && null === Pe), [ue, Ze] = (0, ge.g)(), Se = (0, Be.useRef)(null);
+       if (null !== Pe) return (0, ie.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, ie.jsx)(ke.c, {
+           name: "lock"
+         }), (0, ie.jsx)("span", {
+           children: Pe
+         })]
+ ... (70 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L431-L435` → after: `L2052-L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2052-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2052-L2123) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L431-L435)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const rx = new hx.c(xx, Ox);
-       Hx.sideOrientation = hx.c._GetDefaultSideOrientation(Hx.sideOrientation), rx._originalBuilderSideOrientation = Hx.sideOrientation;
-       return tx(Hx).applyToMesh(rx, Hx.updatable), rx
+       let {
+         player: Me,
+         isFriend: Pe = !1,
+         status: Be,
+         showLocation: Fe = void 0 === Be,
+         IK: Ke,
+         onSendFriendRequest: ke,
+         actions: ie,
+         zIndex: de
+       } = ee;
+       const {
+         t: me
+       } = (0, fe.A)();
+       let Oe = Be;
+       null !== Ke && void 0 !== Ke && Ke.on && (Oe = (0, Ue.jsxs)(Ue.Fragment, {
+         children: [null !== Be && void 0 !== Be ? Be : (0, Ue.jsx)(Qe.d, {
+ ... (56 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L446` → after: `L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2126) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L446)

```diff
-   43201: (xx, Hx, Ox) => {
+   39215: (ee, Me, Pe) => {
```

#### 40. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L448` → after: `L2128-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2128-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2128-L2130) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L448)

```diff
-       d: () => ox
+       e: () => Fe,
+       h: () => Ne,
+       k: () => ge
```

#### 41. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L450-L455` → after: `L2132-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2132-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/269.js#L2132-L2134) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/269.js#L450-L455)

```diff
-     var rx = Ox(39428),
-       Kx = Ox(43156),
-       hx = Ox(43165),
-       cx = Ox(43206),
-       Jx = Ox(42912),
-       tx = Ox(41066);
+     var Be = Pe(59),
+       fe = Pe(5564),
+       Ee = Pe(2193);
```
