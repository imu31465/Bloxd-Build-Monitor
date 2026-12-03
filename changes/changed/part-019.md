# Changed — Bundle Modifications Report (Part 019 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `19 / 87` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 30. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L9904-L10051` → after: `L416-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L416-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L416-L453) · [Before (L9904-L10051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L9904-L10051)

```diff
-         }
-       }
-       NT() {
-         var UU;
-         const oU = this.unlocked ? this.portal.unlockedBlock : null !== (UU = this.portal.lockedBlock) && void 0 !== UU ? UU : "Light Gray Portal",
-           {
-             min: yU,
-             max: qU
-           } = this.portal;
-         for (let RU = yU[0]; RU <= qU[0]; RU++)
-           for (let UU = yU[1]; UU <= qU[1]; UU++)
-             for (let DU = yU[2]; DU <= qU[2]; DU++) this.presentation.hasChunk(RU, UU, DU) && this.presentation.JF(RU, UU, DU) !== oU && this.presentation.ow(RU, UU, DU, oU)
-       }
-     }
-     var Hk = yU(41511);
-     yU(41491);
- ... (132 more removed lines; see GitHub link above)
+         };
+         if ("Plugin|WorldBuilder|SaveSchematic" === UU) ! function(UU) {
+           let {
+             ownedSchematics: uU,
+             onChosenDownload: FU,
+             onChosenEdit: tU,
+             onChosenNew: aU,
+             onClose: gU
+           } = UU;
+           oU.NotificationProvider.showCustomPopup({
+             body: UU => (0, eU.jsx)(GU, {
+               ownedSchematics: uU,
+               onChosenDownload: FU,
+               onChosenEdit: tU,
+               onChosenNew: aU,
+               onClose: UU
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10053-L10058` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L455-L456) · [Before (L10053-L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L10053-L10058)

```diff
-           requestQuestArrive: (UU, oU) => {
-             AU.sendMessageToServer(bU, {
-               devQuestsAction: "arrive",
-               devQuestsQuestId: UU,
-               devQuestsCompletes: oU
-             })
+           onClose: () => {
+             NU("cancel", {})
```

#### 32. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10060-L10069` → after: `L458-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L458-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L458-L463) · [Before (L10060-L10069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L10060-L10069)

```diff
-           requestForge: UU => {
-             let {
-               blade: oU,
-               guard: yU,
-               handle: qU
-             } = UU;
-             AU.sendMessageToServer("skyblockForgeSword", {
-               forgeBlade: oU,
-               forgeGuard: yU,
-               forgeHandle: qU
+           onChosenEdit: (UU, uU, FU, tU) => {
+             NU("save-to-profile", {
+               schematicId: UU,
+               name: uU,
+               description: FU,
+               includeLobbyCode: tU
```

#### 33. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10072-L10078` → after: `L466-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L466-L471) · [Before (L10072-L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L10072-L10078)

```diff
-           requestDialogue: () => {
-             AU.sendMessageToServer("skyblockQuestDialogue", null)
-           },
-           requestSmuggle: (UU, oU) => {
-             AU.sendMessageToServer("skyblockSmugglerBuy", {
-               smugglerDay: UU,
-               smugglerSlot: oU
+           onChosenNew: (UU, uU, FU) => {
+             NU("save-to-profile", {
+               schematicId: null,
+               name: UU,
+               description: uU,
+               includeLobbyCode: FU
```

#### 34. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10081-L10083` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L509-L511) · [Before (L10081-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L10081-L10083)

```diff
-           requestKeepersChairAim: UU => {
-             AU.sendMessageToServer("skyblockKeepersChairAim", {
-               keepersChairAimIsland: UU
+           onChosenPreset: UU => {
+             NU("load-from-profile", {
+               schematicId: UU
```

#### 35. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10086-L10093` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L514-L515) · [Before (L10086-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L10086-L10093)

```diff
-           requestReachLogOpen: () => {
-             AU.sendMessageToServer("skyblockReachLogOpen", null)
-           },
-           requestLampLight: UU => {
-             AU.sendMessageToServer("skyblockLampLightCommand", UU)
-           },
-           requestTravel: UU => {
-             AU.sendMessageToServer("skyblockMapTravel", UU)
+           onClose: () => {
+             NU("cancel", {})
```

#### 36. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10096-L10200` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L518-L520) · [Before (L10096-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L10096-L10200)

```diff
-         let kU, MU, ZU, TU, PU, pU, FU, eU, lU, sU, OU, GU, QU, AU, HU = null;
-         const xU = bk[null !== yU && void 0 !== yU ? yU : ""],
-           tU = (UU, oU) => {
-             null !== xU && void 0 !== xU && xU.raises(oU) && AU.setNametagOffset(UU, xU.rise)
-           },
-           IU = new wk({
-             getLocalHookPosition: () => {
-               const UU = BU.getLocalHook();
-               return null !== UU && AU.checkValid(UU) ? AU.SF(UU) : null
-             },
-             playParticles: UU => {
-               AU.playParticleEffect(UU)
-             },
-             vibrate: UU => {
-               XU.c.play("fishBite", UU)
-             },
- ... (89 more removed lines; see GitHub link above)
+         else if ("Plugin|WorldBuilder|ListSchematics" === UU)(0, pU.g)({
+           ownedSchematics: Array.isArray(uU) ? uU : uU.schematics,
+           currentWorldSchematicId: Array.isArray(uU) ? null : uU.currentWorldSchematicId,
```

#### 37. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10202-L10414` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L522) · [Before (L10202-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L10202-L10414)

```diff
-             var UU, oU, yU, qU, RU, DU, nU, hU, pU, mU, CU, wU, KU, rU, aU;
-             cU && uU.m.unsubscribe(cU), null === (UU = QU) || void 0 === UU || UU(), EU.dispose(), null === (oU = HU) || void 0 === oU || oU.dispose(), BU.dispose(), VU.dispose(), null === (yU = kU) || void 0 === yU || yU(), null === (qU = MU) || void 0 === qU || qU(), null === ( … [truncated]
-           },
-           onPlayerChangeBlock: (UU, oU, qU, RU, kU, MU) => {
-             if (UU === DU && "Air" === MU) {
-               const UU = AU.getClientOption(DU, "creative");
-               VU.skills.predictBlock([oU, qU, RU], kU, UU);
-               const MU = function(UU, oU) {
-                   if ("hub" === oU || "farming_1" === oU || "mining_1" === oU) return !gU.has(UU) || "hub" !== oU && "mining_1" !== oU ? Object.hasOwn(vU, UU) ? vU[UU] : void 0 : zU
-                 }(kU, yU),
-                 ZU = ("hub" === yU || "mining_1" === yU) && (hU.Sd.some((UU => UU === kU)) || Object.hasOwn(LU, kU) || "mining_1" === yU && "Block of Coal" === kU);
-               UU || void 0 === MU && !ZU || AU.ow(oU, qU, RU, null !== MU && void 0 !== MU ? MU : zU)
-             }
-           },
-           onPlayerAttackEntity: (UU, oU) => {
-             if (UU !== DU || "Player" !== AU.getEntityType(oU)) return;
- ... (197 more removed lines; see GitHub link above)
+             NU("cancel", {})
```

#### 38. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10416-L10455` → after: `L524-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L524-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/273.js#L524-L542) · [Before (L10416-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/273.js#L10416-L10455)

```diff
-         }
-       }
-   },
-   41471: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => DU,
-       f: () => RU
-     });
-     var qU = yU(411);
-     const RU = (0, qU._b)([0, 0, -1]),
-       DU = [{
-         name: "S",
-         bearing: (0, qU._b)([0, 0, 1])
-       }, {
-         name: "E",
-         bearing: (0, qU._b)([-1, 0, 0])
- ... (24 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === UU) {
+           var dU;
+           const UU = null !== (dU = uU.schematic) && void 0 !== dU ? dU : uU;
+           (0, CU.j)({
+             schematic: UU,
+             inSourceWorld: UU.schematicId === uU.currentWorldSchematicId,
+             presetGameCategory: (0, yU.i)(),
+             onClose: () => {
+               NU("cancel", {})
+             }
+           })
+         } else console.error(`Unknown plugin message type ${UU}`)
+       }(UU, uU);
+       else {
+         const UU = JSON.stringify(uU.data, null, 2);
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [66, 274];
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L4-L135) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L4)

```diff
-   39082: (UU, oU, yU) => {
+   41923: (UU, uU, FU) => {
+     var tU = {
+       "./combat_1.png": 41926,
+       "./dungeon_crumbling_crypt.png": 41933,
+       "./dungeon_frozen_hollow.png": 41937,
+       "./dungeon_wildwood_grove.png": 41939,
+       "./dungeons.png": 41945,
+       "./farming_1.png": 41952,
+       "./fishing_1.png": 41955,
+       "./hub.png": 41959,
+       "./island.png": 41964,
+       "./mining_1.png": 41968,
+       "./mining_1_bridge.png": 41971,
+       "./mining_1_gallery.png": 41976,
+       "./mining_1_hollow.png": 41984,
+       "./mining_1_village.png": 41993
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8-L21` → after: `L139-L8956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L139-L8956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L139-L8956) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L8-L21)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1877),
-       VU = yU(1347),
-       kU = yU(996),
-       MU = yU(1440),
-       ZU = yU(1799),
-       nU = yU(1870),
-       TU = yU(5463),
-       hU = yU(1721),
-       PU = yU(5395),
-       pU = yU(4024),
-       mU = yU(1548);
-     const CU = 2;
+     var tU = FU(41801);
+     const aU = "island";
+     var gU = FU(41868);
+ 
+     function pU(UU, uU, FU) {
+       const tU = "local" === uU,
+         pU = UU.background,
+         NU = uU => pU ? (0, gU.d)(uU[0] - UU.mapOrigin[0], uU[2] - UU.mapOrigin[2], pU.bounds) : [50, 50],
+         dU = (UU.insideDungeon ? [] : UU.landmarks).map((UU => {
+           var uU, tU;
+           return {
+             id: UU.id,
+             name: FU(UU.visited && UU.nameKey ? null !== (uU = UU.mapLabelKey) && void 0 !== uU ? uU : UU.nameKey : "skyblockGame:mapUnknown"),
+             icon: UU.visited && null !== (tU = UU.icon) && void 0 !== tU ? tU : "unknown",
+             visited: UU.visited,
+             current: !1,
+ ... (8802 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L24-L29` → after: `L8959-L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L8959-L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L8959-L8965) · [Before (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L24-L29)

```diff
-       return "firstPartyGame" === UU.type ? {
-         type: "game",
-         gameNameWithVariation: UU.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: UU.preview
+       return 650 + 220 * UU
+     }
+ 
+     function mp(UU) {
+       return {
+         "--letter-delay": `${Hp(UU)}ms`,
+         "--letter-land": `${Hp(UU)+300}ms`
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L35-L37` → after: `L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L8971) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L35-L37)

```diff
-         game: oU,
-         disabled: yU,
-         showPlaceholder: qU
+         letterCount: uU
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L39-L48` → after: `L8973-L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L8973-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L8973-L8996) · [Before (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L39-L48)

```diff
-       return null !== oU ? (0, mU.jsx)(PU.d, {
-         source: wU(oU),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: yU,
-         entrySource: "customGamePlace"
-       }) : qU ? (0, mU.jsx)(PU.b, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       return (0, Wa.jsxs)("div", {
+         className: "SkyblockMailboxArt",
+         "aria-hidden": "true",
+         children: [(0, Wa.jsx)("img", {
+           className: "SkyblockMailboxFrame",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
+           alt: ""
+         }), (0, Wa.jsx)("img", {
+           className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
+           alt: ""
+         }), (0, Wa.jsx)("img", {
+           className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
+           alt: ""
+         }), Array.from({
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L52` → after: `L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9000) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L52)

```diff
-       var oU;
+       var uU, FU, tU;
```

#### 8. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L54-L60` → after: `L9002-L9003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9002-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9002-L9003) · [Before (L54-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L54-L60)

```diff
-         category: yU,
-         title: qU,
-         tintColour: RU,
-         layout: DU,
-         gameCount: VU,
-         games: kU,
-         landscape: MU = !1
+         letter: aU,
+         index: gU
```

#### 9. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L63-L79` → after: `L9006-L9016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9006-L9016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9006-L9016) · [Before (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L63-L79)

```diff
-         followsLeader: ZU
-       } = (0, pU.f)(), TU = null !== (oU = null === kU || void 0 === kU ? void 0 : kU.slice(0, VU)) && void 0 !== oU ? oU : [], PU = {
-         "--custom-game-place-tint": RU
-       }, wU = DU.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", FU = DU.bigTiles ? 1 : CU;
-       return (0, mU.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
-         style: PU,
-         children: [(0, mU.jsx)("h2", {
-           className: "CustomGamePlacePanelHeading",
-           children: (0, mU.jsxs)(nU.LinkPreserveSearch, {
-             to: `/custom-games/${encodeURIComponent(yU)}`,
-             className: "CustomGamePlacePanelTitle SmallTextBold",
-             children: [(0, mU.jsx)("span", {
-               children: qU
-             }), (0, mU.jsx)(hU.c, {
-               name: "arrow-up"
- ... (1 more removed lines; see GitHub link above)
+         t: pU
+       } = (0, Aa.C)(), nU = null !== (uU = null === (FU = aU.items[0]) || void 0 === FU ? void 0 : FU.itemName) && void 0 !== uU ? uU : Tp;
+       return (0, Wa.jsxs)("li", {
+         className: "SkyblockMailboxLetter",
+         style: mp(gU),
+         children: [(0, Wa.jsx)("div", {
+           className: "SkyblockMailboxStamp",
+           "aria-hidden": "true",
+           children: (0, Wa.jsx)(na.e, {
+             itemName: nU,
+             amount: 0
```

#### 10. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L82-L96` → after: `L9019-L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9019-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9019-L9035) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L82-L96)

```diff
-           className: "CustomGamePlacePanelGames",
-           style: {
-             gridTemplateColumns: `repeat(${MU?DU.columnCount:FU}, ${MU?wU:"minmax(0, 1fr)"})`,
-             rowGap: MU && DU.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
-           },
-           children: Array.from({
-             length: VU
-           }, ((UU, oU) => {
-             var yU;
-             return (0, mU.jsx)(KU, {
-               game: null !== (yU = TU[oU]) && void 0 !== yU ? yU : null,
-               disabled: ZU,
-               showPlaceholder: !kU
-             }, oU)
-           }))
+           className: "SkyblockMailboxReason",
+           children: pU(aU.reasonKey, null !== (tU = aU.reasonParams) && void 0 !== tU ? tU : void 0)
+         }), (0, Wa.jsxs)("div", {
+           className: "SkyblockMailboxContents",
+           children: [aU.coins > 0 && (0, Wa.jsxs)("span", {
+             className: "SkyblockMailboxGift SkyblockMailboxCoins",
+             children: [(0, Wa.jsx)(na.e, {
+               itemName: Tp,
+               amount: 0
+             }), "+", (0, da.g)(aU.coins)]
+           }), aU.items.map(((UU, uU) => (0, Wa.jsxs)("span", {
+             className: "SkyblockMailboxGift",
+             children: [(0, Wa.jsx)(na.e, {
+               itemName: UU.itemName,
+               amount: 0
+             }), UU.label, " \xd7", UU.amount]
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L100-L104` → after: `L9039-L9058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9039-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9039-L9058) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L100-L104)

```diff
-     const eU = {
-       parkourPlace: UU => (0, mU.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, mU.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
+ 
+     function Vp(UU) {
+       let {
+         view: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, Aa.C)();
+       return (0, Wa.jsx)("div", {
+         className: "SkyblockMailbox",
+         style: {
+           "--mail-duration": `${uU.durationMs}ms`,
+           "--flag-up": "300ms",
+           "--door-open": "500ms",
+           "--more-land": `${Hp(uU.letters.length)+300}ms`
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L106-L118` → after: `L9060-L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9060-L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9060-L9110) · [Before (L106-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L106-L118)

```diff
-             className: "CustomGamePlaceMain",
-             children: [(0, mU.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [UU(0), UU(2)]
-             }), UU(1)]
-           }), UU(4)]
-         }), (0, mU.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [UU(3), UU(5)]
-         })]
-       }),
-       holidayPlace: UU => (0, mU.jsx)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
+             className: "SkyblockMailboxHeading",
+             children: [(0, Wa.jsx)(wp, {
+               letterCount: uU.letters.length
+             }), (0, Wa.jsx)("span", {
+               className: "SkyblockMailboxTitle",
+               children: FU("skyblockGame:mailboxTitle")
+             })]
+           }), (0, Wa.jsx)("ol", {
+             className: "SkyblockMailboxLetters",
+             children: uU.letters.map(((UU, uU) => (0, Wa.jsx)(Yp, {
+               letter: UU,
+               index: uU
+             }, uU)))
+           }), uU.more > 0 && (0, Wa.jsx)("div", {
+             className: "SkyblockMailboxMore",
+             children: FU("skyblockGame:mailboxMore", {
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L120-L121` → after: `L9112-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9112-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9112-L9155) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L120-L121)

```diff
-           className: "CustomGamePlaceRow",
-           children: [UU(0), UU(1)]
+           className: ta()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${tU.fuelState}`, {
+             "SkyblockMagmawardHud-partial": !tU.fullSet,
+             "SkyblockMagmawardHud-armed": tU.fullSet && "empty" !== tU.fuelState
+           }),
+           children: [null !== tU.flare && (0, Wa.jsx)("div", {
+             className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${tU.flare}`
+           }, `flare:${tU.flareToken}`), (0, Wa.jsx)("div", {
+             className: ta()("SkyblockMagmawardPieces", {
+               SkyblockMagmawardPiecesComplete: tU.setLit
+             }),
+             children: tU.pieces.map(((UU, uU) => (0, Wa.jsx)("div", {
+               className: ta()("SkyblockMagmawardPiece", {
+                 SkyblockMagmawardPieceWorn: UU.worn,
+                 SkyblockMagmawardPieceJustWorn: UU.justWorn
+               }),
+               children: (0, Wa.jsx)(na.e, {
+ ... (28 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L124` → after: `L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9158) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L124)

```diff
-     };
+     }
```

#### 15. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L128-L129` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9162) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L128-L129)

```diff
-         place: oU,
-         categories: yU
+         controller: uU
```

#### 16. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L131-L137` → after: `L9164-L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9164-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9164-L9195) · [Before (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L131-L137)

```diff
-       return eU[oU]((UU => {
-         const oU = yU[UU];
-         return (0, mU.jsx)(FU, {
-           ...oU,
-           landscape: !0
-         }, oU.id)
-       }))
+       const {
+         t: FU,
+         selectedLanguage: tU
+       } = (0, Aa.C)(), aU = (0, oa.h)(it, uU.getSnapshot());
+       return null === aU ? null : (0, Wa.jsx)(ga.g, {
+         placement: "statBars",
+         children: (0, Wa.jsxs)("div", {
+           className: ta()("SkyblockGlowtideChip", {
+             SkyblockGlowtideChipInRange: aU.inRange
+           }),
+           style: {
+             "--glowtide-colour": aU.colour
+           },
+           "aria-label": FU("skyblockGame:glowtideChipLabel"),
+           children: [(0, Wa.jsx)("div", {
+             className: "SkyblockGlowtideChipOrb"
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L139-L141` → after: `L9197-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9197-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9197-L9582) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L139-L141)

```diff
-     const sU = {
-       parkourPlace: [{
-         columnCount: 2
+ 
+     function Fn(UU) {
+       let {
+         controller: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, Aa.C)(), tU = (0, oa.h)(Gt, uU.getSnapshot());
+       return null === tU ? null : (0, Wa.jsx)(ga.g, {
+         placement: "statBars",
+         children: (0, Wa.jsxs)("div", {
+           className: ta()("SkyblockGlowMeter", {
+             SkyblockGlowMeterFull: tU.full
+           }),
+           "aria-label": FU("skyblockGame:glowMeterLabel", {
+             fill: String(tU.fill),
+ ... (370 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L143` → after: `L9584-L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9584-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9584-L9588) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L143)

```diff
-         columnCount: 6
+         sound: "sweep6",
+         beat: rF,
+         lead: 140,
+         volume: .35,
+         rate: .85
```

#### 19. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L145` → after: `L9590-L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9590-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9590-L9594) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L145)

```diff
-         columnCount: 4
+         sound: "rpgMetalPot1",
+         beat: rF,
+         lead: 100,
+         volume: 1,
+         rate: .78 + .04 * Math.random()
```

#### 20. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L147` → after: `L9596-L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9596-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9596-L9600) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L147)

```diff
-         columnCount: 3
+         sound: "hit1",
+         beat: rF,
+         lead: 0,
+         volume: .8,
+         rate: .7
```

#### 21. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L149` → after: `L9602-L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9602-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9602-L9606) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L149)

```diff
-         columnCount: 1
+         sound: "lowDrum1",
+         beat: rF,
+         lead: 60,
+         volume: .6,
+         rate: 1
```

#### 22. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L151-L155` → after: `L9608-L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9608-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9608-L9612) · [Before (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L151-L155)

```diff
-         columnCount: 4
-       }],
-       holidayPlace: [{
-         columnCount: 1,
-         bigTiles: !0
+         sound: "zapAccent1",
+         beat: 360,
+         lead: 60,
+         volume: .3,
+         rate: 1.3
```

#### 23. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L157-L176` → after: `L9614-L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9614-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9614-L9669) · [Before (L157-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L157-L176)

```diff
-         columnCount: 5
-       }]
-     };
-     var rU = yU(1361);
- 
-     function aU() {
-       var UU;
-       const {
-         t: oU
-       } = (0, MU.J)(), yU = (0, DU.x)(), qU = (0, rU.e)(), hU = (0, TU.b)({
-         refresh: !0
-       }), PU = yU.customGamePlace;
-       if (!(0, VU.p)(PU)) return (0, mU.jsx)(nU.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const pU = kU.c[PU],
- ... (4 more removed lines; see GitHub link above)
+         sound: "firecracker",
+         hK: !0,
+         beat: 420,
+         lead: 160,
+         volume: .25,
+         rate: 1.4,
+         cutAfter: 500
+       }, {
+         sound: "fireBurn",
+         beat: An + 150,
+         lead: 400,
+         volume: .6,
+         rate: 1.2
+       }, {
+         sound: "bigDrumSwish",
+         hK: !0,
+ ... (40 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L179-L185` → after: `L9770-L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9770-L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9770-L9802) · [Before (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L179-L185)

```diff
-             id: UU.id,
-             category: UU.category,
-             title: oU(UU.displayTranslationKey),
-             tintColour: UU.tintColour,
-             layout: KU[yU],
-             gameCount: UU.maxGames,
-             games: null !== (qU = null === wU || void 0 === wU ? void 0 : wU[UU.id]) && void 0 !== qU ? qU : null
+             texture: "glint",
+             pos1: [FU - .3, tU, aU - .3],
+             pos2: [FU + .3, tU + .2, aU + .3],
+             dir1: [-.6, pU, -.6],
+             dir2: [.6, 1.4 * pU, .6],
+             minLifeTime: .5,
+             maxLifeTime: .9,
+             minEmitPower: 1,
+             maxEmitPower: 1.6,
+             minSize: .12,
+             maxSize: .3,
+             manualEmitCount: gU,
+             gravity: [0, -4, 0],
+             velocityGradients: [{
+               timeFraction: 0,
+               factor: 1,
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L187-L195` → after: `L9804-L10093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L9804-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L9804-L10093) · [Before (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L187-L195)

```diff
-         }));
-       return (0, mU.jsxs)("div", {
-         className: RU()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === PU
-         }),
-         children: [(0, mU.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${PU}/${pU.largePicture}.png)`
+         }(UU.tier, uU)))
+       }
+     }
+     var qn = FU(1498),
+       Cn = FU(2406),
+       vn = FU(34),
+       sn = FU(42016),
+       Gn = FU(221);
+     const Pn = Gn.e.Eb * Gn.e.playerEyeToHeightRatio;
+     class hn {
+       constructor(UU) {
+         this.host = UU, this.lava = [], this.loop = null, this.nextUpdateAt = 0
+       }
+       ro(UU) {
+         this.lava = UU, this.nextUpdateAt = 0
+       }
+ ... (274 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L197-L215` → after: `L10095-L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10095-L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/274.js#L10095-L10448) · [Before (L197-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/274.js#L197-L215)

```diff
-         }), (0, mU.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: oU(pU.title)
-         }), (0, mU.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, mU.jsx)(ZU.c, {
-             onClick: () => (0, nU.navigatePreserveSearch)("/"),
-             children: oU("homePage:backToGames")
-           })
-         }), !qU && (0, mU.jsx)(lU, {
-           place: PU,
-           categories: eU
-         }), qU && (0, mU.jsx)("div", {
-           className: RU()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
-           children: eU.map((UU => (0, mU.jsx)(FU, {
-             ...UU
- ... (3 more removed lines; see GitHub link above)
+         });
+         let nU, NU, dU, oU, KU, xU, CU, vU, iU, sU, hU, yU, zU, JU, SU = null;
+         const jU = jn[null !== FU && void 0 !== FU ? FU : ""],
+           kU = (UU, uU) => {
+             null !== jU && void 0 !== jU && jU.raises(uU) && JU.setNametagOffset(UU, jU.rise)
+           },
+           XU = new bn({
+             getLocalHookPosition: () => {
+               const UU = RU.getLocalHook();
+               return null !== UU && JU.checkValid(UU) ? JU.mC(UU) : null
+             },
+             playParticles: UU => {
+               JU.playParticleEffect(UU)
+             },
+             vibrate: UU => {
+               HU.g.play("fishBite", UU)
+ ... (338 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/275.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/275.js#L4-L6)

```diff
-   39105: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => rU
+   39499: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => PU
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/275.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/275.js#L8-L9)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
+     var tU = FU(1331),
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L11-L26` → after: `L10-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/275.js#L10-L29) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/275.js#L11-L26)

```diff
-       VU = yU(39118),
-       kU = yU(39131),
-       MU = yU(39140),
-       ZU = yU(39110);
-     const nU = new Map;
- 
-     function TU(UU) {
-       const oU = `${UU.palette.join(",")}|${UU.pixels}`;
-       let yU = nU.get(oU);
-       if (void 0 === yU) {
-         const qU = document.createElement("canvas");
-         qU.width = ZU.i, qU.height = ZU.i;
-         const RU = qU.getContext("2d");
-         (0, VU.e)(UU).forEach(((UU, oU) => {
-           null !== UU && (RU.fillStyle = UU, RU.fillRect(oU % ZU.i, Math.floor(oU / ZU.i), 1, 1))
-         })), yU = qU.toDataURL(), nU.set(oU, yU)
+       gU = FU(1872),
+       pU = FU(1327),
+       nU = FU(990),
+       NU = FU(1424),
+       dU = FU(1796),
+       AU = FU(1862),
+       oU = FU(5601),
+       WU = FU(1712),
+       KU = FU(5537),
+       xU = FU(4143),
+       LU = FU(1548);
+     const eU = 2;
+ 
+     function bU(UU) {
+       return "firstPartyGame" === UU.type ? {
+         type: "game",
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L28-L95` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/275.js#L31-L51) · [Before (L28-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/275.js#L28-L95)

```diff
-       return yU
-     }
-     var hU = yU(39127);
-     const PU = new Map(hU.b.map((UU => {
-         let {
-           set: oU,
-           loadIcons: yU
-         } = UU;
-         return [oU.scope, yU]
-       }))),
-       pU = new Map;
- 
-     function mU(UU) {
-       return PU.has(UU)
-     }
- 
- ... (52 more removed lines; see GitHub link above)
+     }
+ 
+     function qU(UU) {
+       let {
+         game: uU,
+         disabled: FU,
+         showPlaceholder: tU
+       } = UU;
+       return null !== uU ? (0, LU.jsx)(KU.f, {
+         source: bU(uU),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         disabled: FU,
+         entrySource: "customGamePlace"
+       }) : tU ? (0, LU.jsx)(KU.d, {
+         gameWidth: "100%",
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L98-L103` → after: `L54-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L54-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/275.js#L54-L60) · [Before (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/275.js#L98-L103)

```diff
-         scope: yU,
-         id: qU,
-         locked: RU,
-         hidden: VU = !1,
-         silhouette: ZU = !1,
-         className: nU
+         category: FU,
+         title: tU,
+         tintColour: aU,
+         layout: gU,
+         gameCount: pU,
+         games: nU,
+         landscape: NU = !1
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L105-L136` → after: `L62-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L62-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/275.js#L62-L79) · [Before (L105-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/275.js#L105-L136)

```diff
-       const hU = sU(VU ? null : yU),
-         PU = null !== (oU = hU && Object.hasOwn(hU, qU) ? hU[qU] : null) && void 0 !== oU ? oU : eU,
-         pU = function(UU) {
-           return "svg" in UU
-         }(PU),
-         mU = VU ? null : function(UU, oU) {
-           var yU, qU;
-           return null !== (yU = null === (qU = kU.g.getDefinition((0, MU.f)(UU, oU))) || void 0 === qU ? void 0 : qU.category) && void 0 !== yU ? yU : null
-         }(yU, qU);
-       return (0, FU.jsxs)("span", {
-         className: DU()("AchievementIcon", mU && `AchievementTile-${mU}`, nU, {
-           AchievementIconLocked: RU && !ZU,
-           AchievementIconSilhouette: RU && ZU
-         }),
-         "aria-hidden": "true",
-         children: [(0, FU.jsxs)("span", {
- ... (16 more removed lines; see GitHub link above)
+       const {
+         followsLeader: dU
+       } = (0, xU.e)(), oU = null !== (uU = null === nU || void 0 === nU ? void 0 : nU.slice(0, pU)) && void 0 !== uU ? uU : [], KU = {
+         "--custom-game-place-tint": aU
+       }, bU = gU.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", CU = gU.bigTiles ? 1 : eU;
+       return (0, LU.jsxs)("div", {
+         className: "CustomGamePlacePanel AnimFadeIn",
+         style: KU,
+         children: [(0, LU.jsx)("h2", {
+           className: "CustomGamePlacePanelHeading",
+           children: (0, LU.jsxs)(AU.LinkPreserveSearch, {
+             to: `/custom-games/${encodeURIComponent(FU)}`,
+             className: "CustomGamePlacePanelTitle SmallTextBold",
+             children: [(0, LU.jsx)("span", {
+               children: tU
+             }), (0, LU.jsx)(WU.c, {
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L140-L252` → after: `L99-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L99-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/275.js#L99-L121) · [Before (L140-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/275.js#L140-L252)

```diff
-     }))
-   },
-   39149: (UU, oU, yU) => {
-     yU.d(oU, {
-       C: () => hU,
-       G: () => nU,
-       J: () => KU,
-       d: () => wU,
-       h: () => mU,
-       k: () => PU,
-       o: () => CU,
-       q: () => VU,
-       s: () => pU,
-       t: () => kU,
-       x: () => MU,
-       z: () => TU
- ... (97 more removed lines; see GitHub link above)
+     }
+     const vU = {
+       parkourPlace: UU => (0, LU.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, LU.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, LU.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+             children: [(0, LU.jsxs)("div", {
+               className: "CustomGamePlaceRow",
+               children: [UU(0), UU(2)]
+             }), UU(1)]
+           }), UU(4)]
+         }), (0, LU.jsxs)("div", {
+           className: "CustomGamePlaceRow",
+           children: [UU(3), UU(5)]
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L255-L261` → after: `L124-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L124-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/275.js#L124-L214) · [Before (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/275.js#L255-L261)

```diff
-     }
- 
-     function wU(UU, oU) {
-       return new Date(1e3 * oU).toLocaleDateString(UU, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
+     };
+ 
+     function iU(UU) {
+       let {
+         place: uU,
+         categories: FU
+       } = UU;
+       return vU[uU]((UU => {
+         const uU = FU[UU];
+         return (0, LU.jsx)(CU, {
+           ...uU,
+           landscape: !0
+         }, uU.id)
+       }))
+     }
+     const sU = {
+ ... (75 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   39127: (UU, oU, yU) => {
+   39533: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L6-L8)

```diff
-       b: () => kU,
-       c: () => ZU,
-       g: () => MU
+       c: () => yU
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L10-L55` → after: `L8-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L8-L95) · [Before (L10-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L10-L55)

```diff
-     var qU = yU(39110);
- 
-     function RU(UU) {
-       return Number.isInteger(UU) && UU > 0 && UU <= qU.q
-     }
- 
-     function DU(UU, oU, yU, DU) {
-       const VU = (0, qU.lb)(oU);
-       return void 0 === oU.reward || DU && RU(oU.reward) || VU.push(`reward must be an integer 1-${qU.q}, in a set with a reward`), (0, qU.fb)(UU) || VU.push(`id must match ${qU.l} and not be a prototype key`), oU.progress && (Object.hasOwn(yU, oU.progress.counter) || VU.push(`pr … [truncated]
-     }
-     const VU = function(UU) {
-         var oU, yU, VU, kU, MU;
-         const ZU = null !== (oU = UU.counters) && void 0 !== oU ? oU : {},
-           nU = function(UU) {
-             const oU = [],
-               yU = UU.scope === qU.cb;
- ... (30 more removed lines; see GitHub link above)
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(39548),
+       nU = FU(39564),
+       NU = FU(39566),
+       dU = FU(39540);
+     const AU = new Map;
+ 
+     function oU(UU) {
+       const uU = `${UU.palette.join(",")}|${UU.pixels}`;
+       let FU = AU.get(uU);
+       if (void 0 === FU) {
+         const tU = document.createElement("canvas");
+         tU.width = dU.g, tU.height = dU.g;
+         const aU = tU.getContext("2d");
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L57-L446` → after: `L97-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L97-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L97-L155) · [Before (L57-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L57-L446)

```diff
-         if (nU.length > 0) {
-           const oU = `Invalid achievement set "${UU.scope}":\n${nU.join("\n")}`;
-           0, console.error(oU)
-         }
-         return {
-           scope: UU.scope,
-           games: UU.games,
-           earnIn: null !== (VU = UU.earnIn) && void 0 !== VU ? VU : "publicLobbies",
-           seedVersion: null !== (kU = UU.seedVersion) && void 0 !== kU ? kU : null,
-           killsPerVictim: null !== (MU = UU.killsPerVictim) && void 0 !== MU ? MU : 3,
-           reward: hU,
-           launchedAt: UU.launchedAt,
-           counters: ZU,
-           achievements: PU
-         }
-       }({
- ... (374 more removed lines; see GitHub link above)
+       }), [UU]), null === UU ? null : (null === FU || void 0 === FU ? void 0 : FU.scope) === UU ? FU.art : null !== (uU = sU.get(UU)) && void 0 !== uU ? uU : null
+     }
+     const PU = 128;
+     let hU = 0;
+ 
+     function EU(UU) {
+       let {
+         src: uU,
+         silhouette: FU
+       } = UU;
+       const [aU] = (0, tU.useState)((() => hU++)), gU = `AchievementArtOutline${aU}${FU?"Silhouette":""}`;
+       return (0, vU.jsxs)("svg", {
+         className: "AchievementIconArt AchievementIconVector",
+         viewBox: "-8 -8 144 144",
+         children: [(0, vU.jsxs)("filter", {
+           id: gU,
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L448-L451` → after: `L157-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L157-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L157-L197) · [Before (L448-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L448-L451)

```diff
-       let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const RU = null === (yU = kU.find((oU => oU.set.scope === UU))) || void 0 === yU ? void 0 : yU.set;
-       return void 0 !== RU && Object.hasOwn("achievement" === qU ? RU.achievements : RU.counters, oU)
-     }
+       let {
+         scope: FU,
+         id: tU,
+         locked: aU,
+         hidden: pU = !1,
+         lockBadge: dU = !0,
+         className: AU
+       } = UU;
+       const WU = GU(pU ? null : FU),
+         KU = null !== (uU = WU && Object.hasOwn(WU, tU) ? WU[tU] : null) && void 0 !== uU ? uU : iU,
+         xU = pU ? null : function(UU, uU) {
+           var FU, tU;
+           return null !== (FU = null === (tU = nU.h.getDefinition((0, NU.f)(UU, uU))) || void 0 === tU ? void 0 : tU.category) && void 0 !== FU ? FU : null
+         }(FU, tU);
+       return (0, vU.jsxs)("span", {
+         className: gU()("AchievementIcon", xU && `AchievementTile-${xU}`, AU, {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L453` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L199) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L453)

```diff
-   39140: (UU, oU, yU) => {
+   39573: (UU, uU, FU) => {
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L455` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L201-L204) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L455)

```diff
-       c: () => VU,
+       B: () => oU,
+       E: () => dU,
+       G: () => CU,
+       e: () => qU,
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L458` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L207-L213) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L458)

```diff
-       k: () => MU
+       i: () => eU,
+       k: () => bU,
+       l: () => pU,
+       n: () => xU,
+       q: () => KU,
+       u: () => nU,
+       y: () => AU
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L460-L479` → after: `L215-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L215-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L215-L327) · [Before (L460-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L460-L479)

```diff
-     var qU = yU(39110);
-     const RU = /^custom_[A-Za-z0-9_-]{21}$/;
- 
-     function DU(UU, oU) {
-       return `${UU}/${oU}`
-     }
-     const VU = DU(qU.cb, qU.o);
- 
-     function kU(UU) {
-       return RU.test(UU)
-     }
- 
-     function MU(UU) {
-       const oU = UU.indexOf("/"),
-         yU = UU.slice(0, oU),
-         RU = UU.slice(oU + 1);
- ... (4 more removed lines; see GitHub link above)
+     var tU = FU(1916),
+       aU = FU(39566),
+       gU = FU(39540);
+ 
+     function pU(UU, uU) {
+       return UU(`achievements:set_${uU}`)
+     }
+ 
+     function nU(UU, uU, FU, tU) {
+       const nU = tU.filter((UU => {
+         var uU;
+         return (null === (uU = (0, aU.i)(UU)) || void 0 === uU ? void 0 : uU.scope) === FU
+       })).length;
+       if (FU === gU.ab) return 1 === nU ? UU("achievements:toastBackfillAccountOne") : UU("achievements:toastBackfillAccountMany", {
+         count: nU.toLocaleString(uU)
+       });
+ ... (97 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L482` → after: `L330-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L330-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L330-L334) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L482)

```diff
-   39184: (UU, oU, yU) => {
+   39516: (UU, uU, FU) => {
+     const tU = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, FU(1424).d)(tU)
+   },
+   39548: (UU, uU, FU) => {
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L484-L486` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L336-L337) · [Before (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L484-L486)

```diff
-       e: () => RU,
-       g: () => pU,
-       i: () => TU
+       d: () => dU,
+       e: () => NU
```

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L488-L513` → after: `L339-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L339-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L339-L373) · [Before (L488-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L488-L513)

```diff
-     var qU = yU(36526);
-     const RU = !1,
-       DU = 12e3,
-       VU = 101,
-       kU = qU.d,
-       MU = (() => {
-         const UU = (DU / 1e3) ** (1 / (VU - 2)),
-           oU = 1e3 / kU,
-           yU = [0, 0];
-         for (let qU = 2; qU <= VU; qU++) yU.push(yU[qU - 1] + Math.round(oU * UU ** (qU - 2)) * kU);
-         return yU
-       })();
- 
-     function ZU(UU) {
-       return UU < VU ? MU[UU + 1] - MU[UU] : DU
-     }
- ... (10 more removed lines; see GitHub link above)
+     var tU = FU(39540);
+     const aU = ".",
+       gU = "#000000",
+       pU = tU.g - 2;
+ 
+     function nU(UU, uU, FU) {
+       const aU = (uU, FU) => uU >= 0 && uU < tU.g && FU >= 0 && FU < tU.g && UU(uU * tU.g + FU);
+       return aU(uU - 1, FU) || aU(uU + 1, FU) || aU(uU, FU - 1) || aU(uU, FU + 1)
+     }
+ 
+     function NU(UU) {
+       if (UU.grid.length !== pU || UU.grid.some((UU => UU.length !== pU))) throw new Error(`Item-style achievement icons are ${pU}\xd7${pU}`);
+       const uU = [gU],
+         FU = new Map;
+       for (const tU in UU.palette) {
+         const aU = UU.palette[tU].toLowerCase();
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L515-L517` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L375-L376) · [Before (L515-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L515-L517)

```diff
-         level: oU,
-         xpIntoLevel: UU - nU(oU),
-         xpForNextLevel: ZU(oU)
+         palette: uU,
+         pixels: AU
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L520-L657` → after: `L379-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L379-L382) · [Before (L520-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L520-L657)

```diff
-     const hU = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
-         ["emerald", 60],
-         ["amethyst", 80],
-         ["ruby", 100]
-       ],
-       PU = {
-         plain: "#959eab",
-         bronze: "#e3965a",
-         silver: "#aac6ea",
-         gold: "#f5d142",
-         diamond: "#66e6f5",
- ... (122 more removed lines; see GitHub link above)
+ 
+     function dU(UU) {
+       const uU = [];
+       for (const FU of UU.pixels) uU.push(FU === aU ? null : UU.palette[parseInt(FU, 36)]);
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L659-L782` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/276.js#L384) · [Before (L659-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/276.js#L659-L782)

```diff
-     })).sort(((UU, oU) => Number(oU.games === RU.x) - Number(UU.games === RU.x) || (UU.scope < oU.scope ? -1 : UU.scope > oU.scope ? 1 : 0))))
-   },
-   39110: (UU, oU, yU) => {
-     yU.d(oU, {
-       A: () => PU,
-       D: () => eU,
-       E: () => GU,
-       I: () => aU,
-       M: () => QU,
-       P: () => JU,
-       S: () => AU,
-       V: () => HU,
-       Z: () => OU,
-       _: () => YU,
-       cb: () => TU,
-       e: () => ZU,
- ... (108 more removed lines; see GitHub link above)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/277.js#L4-L607) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/277.js#L4)

```diff
-   39118: (UU, oU, yU) => {
+   39557: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => nU,
+       c: () => dU,
+       e: () => NU
+     });
+     var tU = FU(39540);
+ 
+     function aU(UU) {
+       return Number.isInteger(UU) && UU > 0 && UU <= tU.q
+     }
+ 
+     function gU(UU, uU, FU, gU) {
+       const pU = (0, tU.eb)(uU);
+       return void 0 === uU.reward || gU && aU(uU.reward) || pU.push(`reward must be an integer 1-${tU.q}, in a set with a reward`), (0, tU.bb)(UU) || pU.push(`id must match ${tU.j} and not be a prototype key`), uU.progress && (Object.hasOwn(FU, uU.progress.counter) || pU.push(`pr … [truncated]
+     }
+ ... (588 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L7` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/277.js#L610) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/277.js#L7)

```diff
-       g: () => MU
+       h: () => nU
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L43` → after: `L612-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L612-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/277.js#L612-L758) · [Before (L9-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/277.js#L9-L43)

```diff
-     var qU = yU(39110);
-     const RU = ".",
-       DU = "#000000",
-       VU = qU.i - 2;
- 
-     function kU(UU, oU, yU) {
-       const RU = (oU, yU) => oU >= 0 && oU < qU.i && yU >= 0 && yU < qU.i && UU(oU * qU.i + yU);
-       return RU(oU - 1, yU) || RU(oU + 1, yU) || RU(oU, yU - 1) || RU(oU, yU + 1)
-     }
- 
-     function MU(UU) {
-       if (UU.grid.length !== VU || UU.grid.some((UU => UU.length !== VU))) throw new Error(`Item-style achievement icons are ${VU}\xd7${VU}`);
-       const oU = [DU],
-         yU = new Map;
-       for (const qU in UU.palette) {
-         const RU = UU.palette[qU].toLowerCase();
- ... (19 more removed lines; see GitHub link above)
+     var tU = FU(39566),
+       aU = FU(39540),
+       gU = FU(39557);
+     class pU {
+       constructor(UU) {
+         this.sets = UU, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const uU = UU.filter((UU => UU.games === aU.x));
+         if (1 !== uU.length) throw new Error(`Expected one global achievement set, got ${uU.length}`);
+         this.globalSet = uU[0];
+         for (const FU of UU) this.add(FU);
+         for (const FU of this.setsByGame.values()) FU.sort(((UU, uU) => UU.games.length - uU.games.length))
+       }
+       add(UU) {
+         if (this.setByScope.has(UU.scope) || (0, tU.h)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(UU.scope, UU), UU.games !== aU.x)
+           for (const FU of UU.games) {
+ ... (131 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L45-L47` → after: `L760-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L760-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/277.js#L760-L782) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/277.js#L45-L47)

```diff
-         palette: oU,
-         pixels: nU
-       }
+         currency: UU.reward.currency,
+         amount: null !== (FU = tU.reward) && void 0 !== FU ? FU : UU.reward.byDifficulty[hU(tU)]
+       }
+     }
+ 
+     function cU(UU, uU) {
+       var FU;
+       return null !== (FU = UU.counters[uU].kind) && void 0 !== FU ? FU : "sum"
+     }
+ 
+     function zU(UU) {
+       return Object.keys(UU.achievements).filter((uU => !UU.achievements[uU].retired))
+     }
+ 
+     function JU(UU, uU) {
+       return Object.keys(UU.achievements).filter((FU => {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L52` → after: `L787-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L787-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/277.js#L787-L793) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/277.js#L52)

```diff
-       for (const yU of UU.pixels) oU.push(yU === RU ? null : UU.palette[parseInt(yU, 36)]);
+       for (const FU in UU.counters) {
+         const tU = SU(UU, FU);
+         tU.length >= 2 && uU.push({
+           counter: FU,
+           ids: tU
+         })
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L56-L58` → after: `L797-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L797-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/277.js#L797-L799) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/277.js#L56-L58)

```diff
-   54057: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       globalAchievementIcons: () => PU
+   39591: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => gU
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L60-L360` → after: `L801-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/277.js#L801-L803) · [Before (L60-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/277.js#L60-L360)

```diff
-     var qU = yU(39118);
-     const RU = {
-         light: "#eef1f4",
-         mid: "#b9c2cc",
-         dark: "#7a8594"
-       },
-       DU = {
-         light: "#c4f6ff",
-         mid: "#52d3ea",
-         dark: "#2b7fb5"
-       },
-       VU = {
-         light: "#fff3a6",
-         mid: "#f2c230",
-         dark: "#b47a16"
-       };
- ... (285 more removed lines; see GitHub link above)
+     var tU = FU(39566),
+       aU = FU(39540);
+     const gU = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((UU => (0, tU.f)(aU.ab, UU)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   44350: (UU, oU, yU) => {
+   39548: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/278.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/278.js#L6)

```diff
-       c: () => MU,
+       d: () => dU,
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L38` → after: `L9-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L9-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/278.js#L9-L53) · [Before (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/278.js#L9-L38)

```diff
-     var qU = yU(39110),
-       RU = yU(1440),
-       DU = yU(39149),
-       VU = yU(1548);
- 
-     function kU(UU) {
-       return `AchievementDifficulty-${UU}`
-     }
- 
-     function MU(UU) {
-       let {
-         difficulty: oU,
-         labelShown: yU = !0
-       } = UU;
-       const {
-         t: MU
- ... (14 more removed lines; see GitHub link above)
+     var tU = FU(39540);
+     const aU = ".",
+       gU = "#000000",
+       pU = tU.g - 2;
+ 
+     function nU(UU, uU, FU) {
+       const aU = (uU, FU) => uU >= 0 && uU < tU.g && FU >= 0 && FU < tU.g && UU(uU * tU.g + FU);
+       return aU(uU - 1, FU) || aU(uU + 1, FU) || aU(uU, FU - 1) || aU(uU, FU + 1)
+     }
+ 
+     function NU(UU) {
+       if (UU.grid.length !== pU || UU.grid.some((UU => UU.length !== pU))) throw new Error(`Item-style achievement icons are ${pU}\xd7${pU}`);
+       const uU = [gU],
+         FU = new Map;
+       for (const tU in UU.palette) {
+         const aU = UU.palette[tU].toLowerCase();
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L41-L43` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/278.js#L56-L58) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/278.js#L41-L43)

```diff
-   44363: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => kU
+   54473: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       globalAchievementIcons: () => KU
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L45-L511` → after: `L60-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L60-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/278.js#L60-L361) · [Before (L45-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/278.js#L45-L511)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1440),
-       VU = yU(1548);
- 
-     function kU(UU) {
-       let {
-         value: oU,
-         target: yU,
-         compact: qU = !1
-       } = UU;
-       const {
-         t: kU,
-         selectedLanguage: MU
-       } = (0, DU.J)(), ZU = kU("achievements:progress", {
-         value: oU.toLocaleString(MU.code),
- ... (451 more removed lines; see GitHub link above)
+     var tU = FU(39548);
+     const aU = {
+         light: "#eef1f4",
+         mid: "#b9c2cc",
+         dark: "#7a8594"
+       },
+       gU = {
+         light: "#c4f6ff",
+         mid: "#52d3ea",
+         dark: "#2b7fb5"
+       },
+       pU = {
+         light: "#fff3a6",
+         mid: "#f2c230",
+         dark: "#b47a16"
+       };
+ ... (286 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L12` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/279.js#L4-L11) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/279.js#L4-L12)

```diff
-   39218: (UU, oU, yU) => {
-     yU.d(oU, {
-       showInterestPopup: () => MU
-     });
-     yU(6021);
-     var qU = yU(68),
-       RU = yU(1687),
-       DU = yU(6023),
-       VU = yU(5617),
+   44756: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => NU,
+       g: () => nU
+     });
+     var tU = FU(39540),
+       aU = FU(1424),
+       gU = FU(39573),
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L16-L39` → after: `L169-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L169-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/279.js#L169-L480) · [Before (L16-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/279.js#L16-L39)

```diff
-       const UU = {
-         saved: !1
-       };
-       return RU.NotificationProvider.showCustomPopup({
-         body: oU => (0, kU.jsx)(ZU, {
-           onSave: yU => {
-             UU.saved = !0, (0, VU.o)(yU), oU()
-           },
-           onSkip: oU
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           UU.saved || (0, VU.p)("popup")
-         }
- ... (8 more removed lines; see GitHub link above)
+       const [UU, uU] = (0, tU.useState)((() => aU.achievementClientState.getSnapshot()));
+       return (0, tU.useEffect)((() => (uU(aU.achievementClientState.getSnapshot()), aU.achievementClientState.subscribe((() => {
+         uU(aU.achievementClientState.getSnapshot())
+       })))), []), UU
+     }
+     const AU = new class {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = UU, this.now = uU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       }
+       get() {
+         return this.rarities
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+ ... (296 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L41-L48` → after: `L482-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L482-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/279.js#L482-L545) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/279.js#L41-L48)

```diff
-         (0, VU.l)()
-       }), []), (0, kU.jsx)(DU.c, {
-         onSave: oU,
-         onSkip: yU,
-         padDefaultFocus: !0
-       })
-     }
-   }
+         const UU = () => {
+           LU((UU => UU + 1))
+         };
+         return WU.add(UU), () => {
+           WU.delete(UU)
+         }
+       }), []), (0, tU.useEffect)((() => {
+         if (null === NU || FU) return;
+         let UU = !0;
+         return oU((UU => UU.key === NU && UU.userContext === uU && "loaded" === UU.state.status ? UU : {
+           key: NU,
+           userContext: uU,
+           state: {
+             status: "loading"
+           }
+         })), eU(uU, {
+ ... (48 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   39243: (UU, oU, yU) => {
+   39635: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/280.js#L6) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/280.js#L6-L14)

```diff
-       c: () => Mo,
-       e: () => Fo,
-       h: () => Po,
-       l: () => no,
-       p: () => po,
-       r: () => ho,
-       u: () => eo,
-       v: () => To,
-       w: () => Co
+       showInterestPopup: () => NU
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L16-L193` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/280.js#L8-L32) · [Before (L16-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/280.js#L16-L193)

```diff
-     const qU = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       RU = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       DU = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       VU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       kU = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       MU = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       ZU = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       nU = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       TU = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       hU = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       PU = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       pU = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       mU = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       CU = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       wU = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
-       KU = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (162 more removed lines; see GitHub link above)
+     FU(6152);
+     var tU = FU(55),
+       aU = FU(1667),
+       gU = FU(6157),
+       pU = FU(5783),
+       nU = FU(1548);
+ 
+     function NU() {
+       const UU = {
+         saved: !1
+       };
+       return aU.NotificationProvider.showCustomPopup({
+         body: uU => (0, nU.jsx)(dU, {
+           onSave: FU => {
+             UU.saved = !0, (0, pU.t)(FU), uU()
+           },
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L197-L218` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/280.js#L36-L46) · [Before (L197-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/280.js#L197-L218)

```diff
-       return wo.get(UU)
-     }
-   },
-   39252: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU,
-       c: () => DU
-     });
-     const qU = "__default",
-       RU = ["end", "stop", "playerror"];
- 
-     function DU(UU, oU) {
-       const yU = () => {
-         if (function(UU) {
-             return "loaded" === UU.state() && !UU.playing() && !UU._playLock
-           }(UU)) {
- ... (6 more removed lines; see GitHub link above)
+       let {
+         onSave: uU,
+         onSkip: FU
+       } = UU;
+       return (0, tU.useEffect)((() => {
+         (0, pU.p)()
+       }), []), (0, nU.jsx)(gU.e, {
+         onSave: uU,
+         onSkip: FU,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   39363: (UU, oU, yU) => {
+   39651: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L6` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/281.js#L6-L14) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/281.js#L6)

```diff
-       settleGuestBackupConflict: () => PU
+       e: () => Nu,
+       f: () => Cu,
+       i: () => Ku,
+       m: () => Au,
+       n: () => xu,
+       q: () => Wu,
+       r: () => vu,
+       t: () => ou,
+       u: () => eu
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L8-L39` → after: `L16-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L16-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/281.js#L16-L138) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/281.js#L8-L39)

```diff
-     var qU = yU(1429),
-       RU = yU(2276),
-       DU = yU(1573),
-       VU = yU(2217),
-       kU = yU(21),
-       MU = yU(2665),
-       ZU = yU(1449),
-       nU = yU(919),
-       TU = yU(1377),
-       hU = yU(2682);
-     async function PU() {
-       try {
-         await VU.b;
-         const oU = await TU.userContextManager.getCurrentUserContext(),
-           yU = nU.e.heldConflict();
-         if (null === yU) return;
- ... (16 more removed lines; see GitHub link above)
+     const tU = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       aU = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       gU = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       pU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       nU = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       NU = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       dU = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       AU = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       oU = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       WU = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       KU = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       xU = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       LU = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       eU = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       bU = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       qU = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L41-L56` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/281.js#L140) · [Before (L41-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/281.js#L41-L56)

```diff
-           if (!pU(await TU.userContextManager.getCurrentUserContext(), UU)) return void mU("AZ", UU);
-           const {
-             backup: qU
-           } = UU;
-           mU("yielded", UU);
-           const {
-             gameAccountReleased: RU
-           } = oU, DU = await (0, hU.i)(qU, {
-             leftKeepsGameAccount: !RU,
-             gameAccountReleased: RU
-           });
-           if (DU !== qU.accountId) return void console.error(`The app's guest backup gave the device ${qU.accountId}, but it signed in as ${DU}`);
-           (0, MU.g)(await TU.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(yU, qU)
-       } catch (UU) {
-         console.error("Failed to settle the app's guest backup's conflict:", UU)
+         })
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L61-L65` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/281.js#L166-L171) · [Before (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/281.js#L61-L65)

```diff
-       let {
-         whamm: yU,
-         type: DU
-       } = UU;
-       return yU === oU.pageAccountId && null !== DU && (DU === qU.e.ANONYMOUS || (0, RU.b)(DU)) && !(0, kU.h)(kU.e.get("gameState"))
+       return xu(UU).includes(uU)
+     }
+ 
+     function xu(UU) {
+       if (!(UU in pu)) throw new Error(`Invalid sound group ${UU}`);
+       return Object.keys(pu[UU].sounds)
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L69-L79` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/281.js#L209-L218) · [Before (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/281.js#L69-L79)

```diff
-       let {
-         unread: yU,
-         pageAccountId: qU,
-         backup: RU
-       } = oU;
-       (0, DU.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: UU,
-         unread: yU ? "1" : "0",
-         page: qU,
-         backup: RU.accountId
-       })
+       const FU = () => {
+         if (function(UU) {
+             return "loaded" === UU.state() && !UU.playing() && !UU._playLock
+           }(UU)) {
+           for (const uU of aU) UU.off(uU, FU);
+           UU.unload(), null === uU || void 0 === uU || uU()
+         }
+       };
+       for (const tU of aU) UU.on(tU, FU);
+       FU()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L4-L6)

```diff
-   44431: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       LobbyManageView: () => Fo
+   39762: (UU, uU, FU) => {
+     FU.d(uU, {
+       settleGuestBackupConflict: () => KU
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L399` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L8-L22) · [Before (L8-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L8-L399)

```diff
-     var qU = yU(68),
-       RU = yU(1833),
-       DU = yU(39891),
-       VU = yU(3783),
-       kU = yU(3788),
-       MU = yU(3761),
-       ZU = yU(39500);
- 
-     function nU() {
-       const [UU, oU] = (0, qU.useState)(new Map);
-       return {
-         get: oU => UU.get(oU),
-         hold: (0, qU.useCallback)(((UU, yU, qU) => {
-           oU((oU => new Map(oU).set(UU, yU))), qU.then((() => {
-             oU((oU => {
-               const yU = new Map(oU);
- ... (376 more removed lines; see GitHub link above)
+     var tU = FU(1409),
+       aU = FU(2325),
+       gU = FU(1583),
+       pU = FU(2264),
+       nU = FU(22),
+       NU = FU(2697),
+       dU = FU(1437),
+       AU = FU(884),
+       oU = FU(1345),
+       WU = FU(2718);
+     async function KU() {
+       try {
+         await pU.b;
+         const uU = await oU.userContextManager.getCurrentUserContext(),
+           FU = AU.c.heldConflict();
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L401-L577` → after: `L24-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L24-L34) · [Before (L401-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L401-L577)

```diff
-         const yU = null === (UU = hU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(kU.name)}"]`);
-         null === yU || void 0 === yU || yU.scrollIntoView({
-           block: "center"
-         }), null === yU || void 0 === yU || null === (oU = yU.querySelector(".ProfilePreview")) || void 0 === oU || oU.focus({
-           preventScroll: !0
-         }), MU(kU.seq)
-       }), [null === kU || void 0 === kU ? void 0 : kU.seq]);
-       const GU = UU => (oU, yU) => (0, HU.jsx)(tU, {
-         name: oU,
-         place: (0, lU.e)(mU, oU),
-         openedIn: UU,
-         isYou: oU === wU,
-         manage: VU,
-         hiddenNames: TU,
-         zIndex: yU
-       }, oU);
- ... (161 more removed lines; see GitHub link above)
+         if (!xU(uU, FU)) return void LU("ld", FU);
+         let tU;
+         try {
+           tU = await (0, oU.postJsonWithMetricsCookiesAndJsonResponse)(`${dU.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: FU.backup.token,
+             unread: FU.unread
+           }, {
+             retries: 2
+           }, uU.getMetricsCookies())
+         } catch (UU) {
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", UU), void LU("ld", FU)
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L579-L938` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L36-L37) · [Before (L579-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L579-L938)

```diff
-       }(sU, lU, OU), QU = (UU, oU) => {
-         var yU, qU;
-         const DU = UU.toLowerCase(),
-           VU = eU.get(DU),
-           ZU = RU.here.find((UU => UU.name.toLowerCase() === DU)),
-           PU = RU.refused.find((UU => UU.name.toLowerCase() === DU)),
-           pU = null !== (yU = null === nU || void 0 === nU ? void 0 : nU(UU)) && void 0 !== yU ? yU : null;
-         let mU = null;
-         pU ? mU = (0, HU.jsx)(bU, {
-           status: pU
-         }) : PU ? mU = YU(TU, hU.code, "lobbyManage:triedToJoinAgo", PU.at, Date.now()) : VU && ZU ? mU = TU("lobbyManage:friendHere") : VU ? mU = "online" === VU.place ? TU("lobbyManage:friendOnline") : TU("lobbyManage:friend") : ZU && (mU = TU("lobbyManage:hereStatus"));
-         let CU = null !== (qU = null === VU || void 0 === VU ? void 0 : VU.friend) && void 0 !== qU ? qU : (0, aU.f)(UU, null);
-         return !VU && null !== ZU && void 0 !== ZU && ZU.id && (CU = (0, rU.e)(ZU.id, ZU.name).playerSocialPreview), (0, HU.jsx)(XU.c, {
-           playerSocialPreview: CU,
-           isFriend: void 0 !== VU,
-           hideFriendBadge: !0,
- ... (344 more removed lines; see GitHub link above)
+         await async function(UU, uU) {
+           if ("reason" in uU) {
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L940-L1229` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L39) · [Before (L940-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L940-L1229)

```diff
-             return null !== (oU = kU.get(UU.toLowerCase())) && void 0 !== oU ? oU : (0, dU.o)(MU, UU)
-           },
-           YF: (UU, oU) => {
-             (0, RU.reportAnalyticsClick)(oU ? {
-               id: "lobby_manage.whitelist_add",
-               value: "NT"
-             } : {
-               id: "lobby_manage.whitelist_remove"
-             });
-             const qU = UU.toLowerCase();
-             kU.hold(qU, oU, yU.send(oU ? {
-               type: "whitelistAdd",
-               names: [UU]
-             } : {
-               type: "whitelistRemove",
-               name: UU
- ... (274 more removed lines; see GitHub link above)
+             return "hasProgress" === uU.reason && (null === (FU = AU.c.heldConflict()) || void 0 === FU ? void 0 : FU.pageAccountId) !== UU.pageAccountId ? void LU("ld", UU) : (await AU.c.settle(), void LU("hasProgress" === uU.reason ? "oo" : uU.reason, UU))
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1231-L1250` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L41-L43) · [Before (L1231-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L1231-L1250)

```diff
-         }, `rule:${UU.key}`, void 0 === qU ? DU("lobbyManage:setJustNow") : void 0)
-       }), [oU, DU]), lU = UU => {
-         const yU = `rule:${UU.key}`;
-         return (0, HU.jsx)(ko, {
-           rule: UU,
-           value: ZU(UU),
-           status: oU.statusOf(yU),
-           pending: oU.isPending(yU),
-           hiddenNames: VU,
-           Hx: KU,
-           onAction: eU
-         }, UU.key)
-       };
-       return (0, HU.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: TU.map((UU => {
- ... (4 more removed lines; see GitHub link above)
+           if (!xU(await oU.userContextManager.getCurrentUserContext(), UU)) return void LU("ld", UU);
+           const {
+             backup: tU
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1252-L1742` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L45-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L45-L56) · [Before (L1252-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L1252-L1742)

```diff
-           const VU = RU.filter((UU => {
-             let {
-               rule: oU
-             } = UU;
-             return mU(oU)
-           }));
-           return 0 === VU.length ? null : (0, HU.jsxs)(qU.Fragment, {
-             children: [(0, HU.jsx)(CU.e, {
-               label: DU(yU)
-             }), VU.map((UU => {
-               let {
-                 rule: oU,
-                 children: yU
-               } = UU;
-               return 0 === yU.length ? lU(oU) : (0, HU.jsxs)("div", {
-                 className: "SettingBoxGroup",
- ... (475 more removed lines; see GitHub link above)
+           LU("yielded", UU);
+           const {
+             gameAccountReleased: aU
+           } = uU, gU = await (0, WU.f)(tU, {
+             leftKeepsGameAccount: !aU,
+             gameAccountReleased: aU
+           });
+           if (gU !== tU.accountId) return void console.error(`The app's guest backup gave the device ${tU.accountId}, but it signed in as ${gU}`);
+           (0, NU.i)(await oU.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(FU, tU)
+       } catch (UU) {
+         console.error("Failed to settle the app's guest backup's conflict:", UU)
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1963-L1964` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L62-L63) · [Before (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L1963-L1964)

```diff
-         worldCode: oU,
-         message: yU
+         whamm: FU,
+         type: gU
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L1966-L2019` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L65) · [Before (L1966-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L1966-L2019)

```diff
-       const {
-         t: pU
-       } = (0, RU.J)(), {
-         isTouchScreen: mU
-       } = (0, kU.q)(["isTouchScreen"]), CU = VU.featureFlags.canUseInviteLinks, wU = (0, nU.i)(CU && null === yU), [KU, FU] = (0, ZU.j)(), eU = (0, qU.useRef)(null);
-       if (null !== yU) return (0, PU.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, PU.jsx)(hU.c, {
-           name: "lock"
-         }), (0, PU.jsx)("span", {
-           children: yU
-         })]
-       });
-       const lU = CU ? wU : oU,
-         sU = mU && CU && (0, ZU.e)();
-       return (0, PU.jsxs)("div", {
- ... (38 more removed lines; see GitHub link above)
+       return FU === uU.pageAccountId && null !== gU && (gU === tU.d.ANONYMOUS || (0, aU.e)(gU)) && !(0, nU.e)(nU.d.get("gameState"))
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2099-L2104` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L70-L72) · [Before (L2099-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L2099-L2104)

```diff
-         row: oU,
-         NT: yU,
-         canInvite: qU,
-         invited: DU,
-         onInvite: VU,
-         zIndex: kU
+         unread: FU,
+         pageAccountId: tU,
+         backup: aU
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2106-L2122` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/282.js#L74-L78) · [Before (L2106-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/282.js#L2106-L2122)

```diff
-       const {
-         t: ZU
-       } = (0, RU.J)(), TU = "online" === oU.place ? MU.e : MU.g;
-       return (0, nU.jsx)(hU, {
-         player: oU.friend,
-         isFriend: !0,
-         status: "here" === oU.place ? ZU("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         NT: yU,
-         zIndex: kU,
-         actions: qU && (0, nU.jsx)(TU, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: DU,
-           onClick: VU,
-           ariaLabel: `${ZU("worldSocial:invite")} ${oU.friend.name}`,
-           children: ZU(DU ? "worldSocial:invited" : "worldSocial:invite")
- ... (1 more removed lines; see GitHub link above)
+       (0, gU.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: UU,
+         unread: FU ? "1" : "0",
+         page: tU,
+         backup: aU.accountId
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L4-L7)

```diff
-   39828: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => lU,
-       i: () => eU
+   42590: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       reportShaderPackCouldntRun: () => oU,
+       reportShaderPackFailedInGame: () => WU,
+       reportShaderPackSession: () => KU
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9-L26` → after: `L10-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L10-L21) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L9-L26)

```diff
-     var qU = yU(3489),
-       RU = yU(1793),
-       DU = yU(68),
-       VU = yU(7938),
-       kU = yU(3366),
-       MU = yU(1560),
-       ZU = yU(2335),
-       nU = yU(2306),
-       TU = yU(1799),
-       hU = yU(1440),
-       PU = yU(39831),
-       pU = yU(1350),
-       mU = yU.n(pU),
-       CU = yU(1653),
-       wU = yU(1721),
-       KU = yU(1532),
- ... (2 more removed lines; see GitHub link above)
+     var tU = FU(177),
+       aU = FU(209),
+       gU = FU(1841),
+       pU = FU(2204),
+       nU = FU(1849),
+       NU = FU(39794),
+       dU = FU(763),
+       AU = FU(4578);
+ 
+     function oU(UU) {
+       (0, pU.reportClientError)("matchmake_failed", UU, tU.i[tU.i.SHADER_PACK])
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L29-L138` → after: `L24-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L24-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L24-L44) · [Before (L29-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L29-L138)

```diff
-       const {
-         t: UU
-       } = (0, hU.J)(), [oU, yU] = (0, DU.useState)(!1), [pU, lU] = (0, DU.useState)(null), [rU, aU] = (0, DU.useState)(1), [OU, JU] = (0, DU.useState)(!1), [GU, YU] = (0, DU.useState)(!1), QU = (0, DU.useRef)(0), AU = (0, DU.useRef)(!1), HU = (0, DU.useRef)(!1), bU = (0, DU.useRe … [truncated]
- 
-       function NU() {
-         const UU = null !== pU && void 0 !== pU ? pU : "Rested Speed";
-         ZU.gameBridge.send("wakeUp", GU ? UU : null), xU.current = null, yU(!1), lU(null), aU(1), JU(!1), YU(!1)
-       }
- 
-       function zU() {
-         return !OU && (NU(), !0)
-       }
-       return (0, RU.i)("PlayerPhysicsTypeUpdate", (UU => {
-         UU !== xU.current && (xU.current = UU, UU === VU.n.SLEEPING ? (HU.current || (QU.current = ZU.gameBridge.lookup("cameraZoom", null), HU.current = !0), AU.current = !0, ZU.gameBridge.send("setCameraZoom", 3), yU(!0), aU(function() {
-           for (const UU of ZU.gameBridge.lookup("blocksStandingOn", null)) {
-             if (PU.c.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
- ... (94 more removed lines; see GitHub link above)
+       oU("shaderPack:failedToCompile"), AU.shaderPackPage.loadActive().then((async UU => {
+         if (null !== UU && void 0 !== UU && UU.presetCopy) {
+           const {
+             turnOffFailedPreset: uU
+           } = await FU.e(157).then((() => FU(8318)));
+           await uU(UU.presetCopy)
+         }
+       })).catch((UU => {
+         console.error("Failed to turn off the shader pack preset", UU)
+       }))
+     }
+     async function KU(UU, uU) {
+       var FU;
+       const tU = null === (FU = await AU.shaderPackPage.preload()) || void 0 === FU ? void 0 : FU.listing,
+         pU = (0, NU.c)();
+       tU && null !== pU && await nU.e.reportShaderPackSession(UU, {
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L161` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L48) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L161)

```diff
-   43943: (UU, oU, yU) => {
+   39794: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L163` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L50-L53) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L163)

```diff
-       b: () => iU
+       c: () => WU,
+       g: () => AU,
+       k: () => KU,
+       o: () => oU
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L165-L197` → after: `L55-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L55-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L55-L69) · [Before (L165-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L165-L197)

```diff
-     var qU = yU(21),
-       RU = yU(28),
-       DU = yU(5533),
-       VU = yU(390),
-       kU = yU(1980),
-       MU = yU(9915),
-       ZU = yU(5557),
-       nU = yU(10459),
-       TU = yU(9940),
-       hU = yU(9923),
-       PU = yU(9949),
-       pU = yU(1744),
-       mU = yU(2037),
-       CU = yU(9958),
-       wU = yU(10419),
-       KU = yU(10562),
- ... (17 more removed lines; see GitHub link above)
+     var tU = FU(384),
+       aU = FU(761),
+       gU = FU(768),
+       pU = FU(34);
+     const nU = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       NU = "playSessionGameNameWithVariation",
+       dU = "wasMatchmakePlayer";
+ 
+     function AU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
+       (0, gU.g)(UU, nU)
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L199-L219` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L71-L73) · [Before (L199-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L199-L219)

```diff
-     class GU {
-       constructor(UU, oU) {
-         this.press = UU, this.release = oU, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(UU, oU, yU, qU) {
-         if (UU && null === this.downAtMs) return this.downAtMs = yU, this.latched = qU, void(this.token = this.press(qU));
-         null !== this.downAtMs && (this.latched ? UU && this.end() : !oU && yU - this.downAtMs >= 40 && this.end())
-       }
-       isLatched() {
-         return null !== this.downAtMs && this.latched
-       }
-       unlatch() {
-         this.latched = !1
-       }
-       cancel() {
-         null !== this.downAtMs && this.end()
- ... (5 more removed lines; see GitHub link above)
+ 
+     function oU() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).setItem(dU, !0)
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L221-L319` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L75-L78) · [Before (L221-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L221-L319)

```diff
-     const YU = {
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       QU = UU => {
-         let oU = null;
-         const yU = new OU.b,
-           qU = () => {
-             oU && (((UU, oU, yU) => {
-               switch (yU.kind) {
-                 case "reload":
-                   return void oU.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void oU.specialActionUp(yU.action);
-                 case "customButton":
-                   return void lU.gameBridge.send("pressCustomButton", {
- ... (83 more removed lines; see GitHub link above)
+ 
+     function WU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
+       return (0, gU.d)(UU, nU)
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L321-L575` → after: `L80-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L80-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/283.js#L80-L101) · [Before (L321-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/283.js#L321-L575)

```diff
-     var dU = yU(10423),
-       uU = yU(10475);
-     const XU = () => dU.e[(0, hU.k)().tapHoldTime].wheelMs,
-       EU = () => ((0, nU.e)(), (0, uU.e)("controllerMenuKey")),
-       WU = (UU, oU, yU) => new GU((yU => {
-         const qU = UU.bodies();
-         return {
-           bodies: qU,
-           press: oU(qU, yU)
-         }
-       }), (UU => {
-         let {
-           bodies: oU,
-           press: qU
-         } = UU;
-         yU(oU, qU)
- ... (239 more removed lines; see GitHub link above)
+ 
+     function KU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.i;
+       const FU = (0, gU.d)(uU, nU),
+         AU = function(UU) {
+           const uU = UU.getItem(NU);
+           return "string" !== typeof uU ? null : uU
+         }(uU),
+         oU = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).getItem(dU)
+         }(uU);
+       let WU;
+       return WU = null !== FU && null !== AU && (0, gU.f)(uU, nU) && function(UU, uU, FU) {
+           const aU = (0, tU.Yb)(UU),
+             gU = (0, tU.Yb)(uU),
+             pU = (0, tU.Ub)(UU),
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   43197: (UU, oU, yU) => {
+   44846: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L6-L10)

```diff
-       getBlockFaces: () => hU,
-       getIngameIconUrl: () => mU,
-       getItemIconUrl: () => pU,
-       getItemTextureUrl: () => PU,
-       getParticleTextureUrl: () => CU
+       LobbyManageView: () => Cu
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L12-L18` → after: `L8-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L8-L62) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L12-L18)

```diff
-     var qU = yU(5835),
-       RU = yU(39906),
-       DU = yU(11117),
-       VU = yU(5004);
-     const kU = new Set,
-       MU = new Set;
-     let ZU = null;
+     var tU = FU(55),
+       aU = FU(1833),
+       gU = FU(40311),
+       pU = FU(3905),
+       nU = FU(3913),
+       NU = FU(3888),
+       dU = FU(39904);
+ 
+     function AU() {
+       const [UU, uU] = (0, tU.useState)(new Map);
+       return {
+         get: uU => UU.get(uU),
+         hold: (0, tU.useCallback)(((UU, FU, tU) => {
+           uU((uU => new Map(uU).set(UU, FU))), tU.then((() => {
+             uU((uU => {
+               const FU = new Map(uU);
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L21-L23` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L65-L75) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L21-L23)

```diff
-       kU.has(UU) || (kU.add(UU), MU.add(UU), ZU ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${MU.size} names`, [...MU]), MU.clear(), ZU = null
-       }), 1e3))
+       let {
+         status: uU
+       } = UU;
+       return (0, SU.jsx)("span", {
+         className: WU()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !uU.ok
+         }),
+         children: (0, SU.jsx)(zU.c, {
+           text: uU.text
+         })
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L26-L31` → after: `L78-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L78-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L78-L524) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L26-L31)

```diff
-     function TU(UU, oU) {
-       try {
-         return (0, DU.getDefaultTexture)(UU, oU).url
-       } catch {
-         return nU(UU), null
-       }
+     function jU(UU) {
+       let {
+         names: uU,
+         cap: FU,
+         filterFrom: aU,
+         moreLabel: gU,
+         reveal: pU = null,
+         renderRow: nU
+       } = UU;
+       const {
+         t: NU
+       } = (0, KU.C)(), [dU, AU] = (0, tU.useState)(!1), [oU, WU] = (0, tU.useState)(""), LU = dU || null !== pU && uU.indexOf(pU) >= FU, bU = (LU || uU.length <= FU) && null !== aU && uU.length > aU, qU = oU.trim().toLowerCase();
+       let CU = LU ? uU : uU.slice(0, FU);
+       return bU && "" !== qU && (CU = CU.filter((UU => UU.toLowerCase().includes(qU)))), (0, SU.jsxs)(SU.Fragment, {
+         children: [bU && (0, SU.jsx)(JU.c, {
+           className: "LobbyManageFilter",
+ ... (431 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L36-L49` → after: `L529-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L529-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L529-L769) · [Before (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L36-L49)

```diff
-       const DU = RU.p[UU];
-       if (!DU || DU.itemTexture || !DU.textureInfo) return null;
-       const {
-         textureInfo: kU,
-         texturePerSide: MU
-       } = DU, ZU = UU => {
-         return "string" === typeof(oU = MU && Array.isArray(kU) ? kU[MU[UU]] : kU) ? TU(oU, VU.m.BLOCK) : oU && "object" === typeof oU && "animTextures" in oU ? TU((0, qU.j)(oU), VU.m.BLOCK) : null;
-         var oU
-       }, nU = ZU(2);
-       return nU ? {
-         top: nU,
-         left: null !== (oU = ZU(4)) && void 0 !== oU ? oU : nU,
-         right: null !== (yU = ZU(0)) && void 0 !== yU ? yU : nU
-       } : null
+       let {
+         state: aU,
+         lobbyName: gU,
+         listed: pU,
+         isListed: nU,
+         rC: NU,
+         vy: dU,
+         statusOf: AU
+       } = UU;
+       const {
+         t: oU,
+         selectedLanguage: WU
+       } = (0, KU.C)(), xU = (0, XU.k)(), LU = (0, CU.h)("players"), bU = null === LU.localId ? null : null !== (uU = null === (FU = LU.byId[LU.localId]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : null, qU = (0, tU.useMemo)((() => (0, OU.f)(xU.friends, gU, aU.her … [truncated]
+         let {
+           refused: uU,
+           listed: FU,
+ ... (225 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L54-L55` → after: `L774-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L774-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L774-L910) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L54-L55)

```diff
-       const yU = RU.p[UU];
-       return TU(null !== (oU = null === yU || void 0 === yU ? void 0 : yU.itemTexture) && void 0 !== oU ? oU : "string" === typeof(null === yU || void 0 === yU ? void 0 : yU.textureInfo) ? yU.textureInfo : UU, VU.m.ITEM)
+       let {
+         manage: FU,
+         lobbyName: gU,
+         worldCode: pU
+       } = UU;
+       const {
+         t: nU
+       } = (0, KU.C)(), {
+         settings: NU,
+         loading: dU,
+         change: AU,
+         retry: oU,
+         refresh: WU
+       } = (0, RU.l)(gU), xU = (0, XU.k)(), {
+         state: bU
+       } = FU, qU = (0, tU.useRef)(NU);
+ ... (121 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L59-L60` → after: `L914-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L914-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L914-L1335) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L59-L60)

```diff
-       var oU, yU;
-       return RU.p[UU] ? null !== (oU = null === (yU = hU(UU)) || void 0 === yU ? void 0 : yU.top) && void 0 !== oU ? oU : PU(UU) : null
+       var uU;
+       let {
+         manage: FU,
+         lobbyName: tU
+       } = UU;
+       const {
+         t: gU
+       } = (0, KU.C)(), {
+         state: pU
+       } = FU, nU = AU(), NU = null !== (uU = pU.whitelist) && void 0 !== uU ? uU : [];
+       return (0, SU.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, SU.jsxs)("div", {
+           className: "LobbyManageBox",
+           children: [(0, SU.jsx)(eU.c, {
+             label: gU("worldSocial:whoCanJoin")
+ ... (406 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L64` → after: `L1339-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1339-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L1339-L1491) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L64)

```diff
-       return TU(UU, VU.m.ICON)
+       var uU;
+       const {
+         t: FU
+       } = (0, KU.C)(), {
+         pages: gU,
+         landing: pU
+       } = UU, NU = (0, tU.useRef)(null), dU = (0, tU.useRef)(null), AU = (0, tU.useRef)(null), oU = (0, tU.useRef)(new Map), [xU, LU] = (0, tU.useState)(null), CU = (0, tU.useRef)(xU), vU = (0, tU.useRef)(0), [iU, sU] = (0, tU.useState)(gU[0]), GU = null !== xU && void 0 !== xU ? … [truncated]
+         const uU = ou(Au(UU.manage.state.rules, (UU => UU.value)));
+         return Math.max(1, Math.ceil(uU.length / xu))
+       })), yU = hU.flatMap((UU => "rules" === UU ? Array(EU).fill(UU) : [UU])), cU = function(UU, uU) {
+         const [FU, aU] = (0, tU.useState)(UU), gU = FU >= uU;
+         return gU && FU !== 1 / 0 && aU(1 / 0), (0, tU.useLayoutEffect)((() => {
+           if (gU) return;
+           let UU = !0;
+           return (0, qU.d)().then((() => {
+             UU && aU((UU => UU + 1))
+ ... (137 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L68-L71` → after: `L1495-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1495-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L1495-L1497) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L68-L71)

```diff
-       try {
-         return yU(5160)(`./${UU}.png`)
-       } catch {
-         return nU(UU), null
+       return void 0 === (null === UU || void 0 === UU ? void 0 : UU.page) ? null : {
+         page: UU.page,
+         seq: UU.seq
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L75` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L1558) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L75)

```diff
-   39933: (UU, oU, yU) => {
+   39904: (UU, uU, FU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L77` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L1560-L1561) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L77)

```diff
-       b: () => qU
+       e: () => AU,
+       i: () => NU
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L80-L178` → after: `L1714-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1714-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L1714-L1780) · [Before (L80-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L80-L178)

```diff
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
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
- ... (83 more removed lines; see GitHub link above)
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
+ 
+     function dU(UU) {
+       const uU = UU.can.roles.filter((uU => "none" !== uU || "none" !== UU.role));
+       return uU.some((uU => uU !== UU.role)) ? uU : []
+     }
+ 
+     function AU(UU, uU) {
+       if ("banned" === UU.section) return {
+         ...NU,
+ ... (51 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L181-L195` → after: `L1840-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1840-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L1840-L2046) · [Before (L181-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L181-L195)

```diff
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
+       AU = ["unlisted", "public", "whitelist", "private"];
+ 
+     function oU(UU) {
+       let {
+         visibility: uU,
+         onPick: FU
+       } = UU;
+       const {
+         t: aU
+       } = (0, pU.C)(), oU = (0, tU.useRef)([]);
+       return (0, NU.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": aU("worldSocial:whoCanJoin"),
+         children: AU.map(((UU, tU) => {
+           const pU = UU === uU;
+ ... (191 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L197-L206` → after: `L2048-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2048-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/284.js#L2048-L2211) · [Before (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/284.js#L197-L206)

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
+       }
+     }
+ 
+     function WU(UU) {
+       let {
+         player: uU,
+         isFriend: FU = !1,
+         status: tU,
+         showLocation: NU = void 0 === tU,
+         Bo: oU,
+         onSendFriendRequest: WU,
+         actions: KU,
+         zIndex: xU
+       } = UU;
+       const {
+         t: LU
+ ... (148 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/285.js#L4-L549) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   39979: (UU, oU, yU) => {
+   40232: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => iU,
+       e: () => vU
+     });
+     var tU = FU(3563),
+       aU = FU(1789),
+       gU = FU(55),
+       pU = FU(8141),
+       nU = FU(3438),
+       NU = FU(1565),
+       dU = FU(2400),
+       AU = FU(2363),
+       oU = FU(1796),
+       WU = FU(1424),
+       KU = FU(40237),
+ ... (530 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/285.js#L663) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/285.js#L8)

```diff
-       h: () => RU
+       e: () => tU
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L10-L211` → after: `L665-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L665-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/285.js#L665-L703) · [Before (L10-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/285.js#L10-L211)

```diff
-     const qU = 1 / 2.2,
-       RU = 2.2;
-     Math.sqrt(5);
-     let DU = .001
-   },
-   40012: (UU, oU, yU) => {
-     function qU(UU) {
-       return parseInt(UU.toString().replace(/\W/g, ""))
-     }
- 
-     function RU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(UU - oU) <= yU
-     }
- 
-     function DU(UU, oU, yU) {
- ... (186 more removed lines; see GitHub link above)
+     const tU = UU => {
+       let {
+         mode: uU,
+         sneakHeld: FU,
+         sneakPressed: tU,
+         sneakTogglePressed: aU,
+         descending: gU,
+         canCrouch: pU,
+         toggled: nU
+       } = UU;
+       return pU ? gU ? {
+         crouchHeld: FU,
+         toggled: !1
+       } : "hold" === uU ? {
+         crouchHeld: FU,
+         toggled: aU ? !nU : nU
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L215` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/285.js#L707-L710) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/285.js#L215)

```diff
-   40021: (UU, oU, yU) => {
+   44341: (UU, uU, FU) => {
+     FU(10843)
+   },
+   44344: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L217-L218` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/285.js#L712) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/285.js#L217-L218)

```diff
-       b: () => DU,
-       e: () => RU
+       b: () => CU
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L220-L228` → after: `L714-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/285.js#L714-L801) · [Before (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/285.js#L220-L228)

```diff
-     const qU = {};
- 
-     function RU(UU, oU) {
-       qU[UU] = oU
-     }
- 
-     function DU(UU) {
-       return qU[UU]
-     }
+     var tU = FU(25),
+       aU = FU(10797),
+       gU = FU(10804),
+       pU = FU(10132),
+       nU = FU(10167),
+       NU = FU(10145),
+       dU = FU(44350),
+       AU = FU(44354),
+       oU = FU(10181),
+       WU = FU(10120),
+       KU = FU(10706),
+       xU = FU(10809);
+     const LU = [{
+         isOpen: aU.h,
+         openButton: () => (0, pU.k)("emoteWheel"),
+         aim: UU => {
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L3)

```diff
- export const ids = [286, 293];
+ export const ids = [286];
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L5-L25` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L4-L10) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L5-L25)

```diff
-   41221: UU => {
-     UU.exports = function(UU) {
-       return null != UU && null != UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
-     }
-   },
-   41204: (UU, oU, yU) => {
-     var qU = yU(41211),
-       RU = yU(41217),
-       DU = yU(41221);
-     yU.g.__TYPEDARRAY_POOL || (yU.g.__TYPEDARRAY_POOL = {
-       UINT8: RU([32, 0]),
-       UINT16: RU([32, 0]),
-       UINT32: RU([32, 0]),
-       INT8: RU([32, 0]),
-       INT16: RU([32, 0]),
-       INT32: RU([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   43584: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       getBlockFaces: () => WU,
+       getIngameIconUrl: () => LU,
+       getItemIconUrl: () => xU,
+       getItemTextureUrl: () => KU,
+       getParticleTextureUrl: () => eU
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L27-L31` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L12-L18) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L27-L31)

```diff
-     var VU = "undefined" !== typeof Uint8ClampedArray,
-       kU = yU.g.__TYPEDARRAY_POOL;
-     kU.UINT8C || (kU.UINT8C = RU([32, 0])), kU.BUFFER || (kU.BUFFER = RU([32, 0]));
-     var MU = kU.DATA,
-       ZU = kU.BUFFER;
+     var tU = FU(5978),
+       aU = FU(40334),
+       gU = FU(11308),
+       pU = FU(5147);
+     const nU = new Set,
+       NU = new Set;
+     let dU = null;
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L34-L38` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L21-L23) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L34-L38)

```diff
-       if (UU) {
-         var oU = UU.length || UU.byteLength,
-           yU = qU.log2(oU);
-         MU[yU].push(UU)
-       }
+       nU.has(UU) || (nU.add(UU), NU.add(UU), dU ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${NU.size} names`, [...NU]), NU.clear(), dU = null
+       }), 1e3))
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L41-L73` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L26-L31) · [Before (L41-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L41-L73)

```diff
-     function TU(UU) {
-       UU = qU.nextPow2(UU);
-       var oU = qU.log2(UU),
-         yU = MU[oU];
-       return yU.length > 0 ? yU.pop() : new ArrayBuffer(UU)
-     }
- 
-     function hU(UU) {
-       return new Uint8Array(TU(UU), 0, UU)
-     }
- 
-     function PU(UU) {
-       return new Uint16Array(TU(2 * UU), 0, UU)
-     }
- 
-     function pU(UU) {
- ... (17 more removed lines; see GitHub link above)
+     function oU(UU, uU) {
+       try {
+         return (0, gU.getDefaultTexture)(UU, uU).url
+       } catch {
+         return AU(UU), null
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L77` → after: `L35-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L35-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L35-L49) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L77)

```diff
-       return new Float64Array(TU(8 * UU), 0, UU)
+       var uU, FU;
+       const gU = aU.o[UU];
+       if (!gU || gU.itemTexture || !gU.textureInfo) return null;
+       const {
+         textureInfo: nU,
+         texturePerSide: NU
+       } = gU, dU = UU => {
+         return "string" === typeof(uU = NU && Array.isArray(nU) ? nU[NU[UU]] : nU) ? oU(uU, pU.j.BLOCK) : uU && "object" === typeof uU && "animTextures" in uU ? oU((0, tU.h)(uU), pU.j.BLOCK) : null;
+         var uU
+       }, AU = dU(2);
+       return AU ? {
+         top: AU,
+         left: null !== (uU = dU(4)) && void 0 !== uU ? uU : AU,
+         right: null !== (FU = dU(0)) && void 0 !== FU ? FU : AU
+       } : null
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L81` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L53-L55) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L81)

```diff
-       return VU ? new Uint8ClampedArray(TU(UU), 0, UU) : hU(UU)
+       var uU;
+       const FU = aU.o[UU];
+       return oU(null !== (uU = null === FU || void 0 === FU ? void 0 : FU.itemTexture) && void 0 !== uU ? uU : "string" === typeof(null === FU || void 0 === FU ? void 0 : FU.textureInfo) ? FU.textureInfo : UU, pU.j.ITEM)
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L153-L186` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L60) · [Before (L153-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L153-L186)

```diff
-       return oU = (UU > 65535) << 4, oU |= yU = ((UU >>>= oU) > 255) << 3, oU |= yU = ((UU >>>= yU) > 15) << 2, (oU |= yU = ((UU >>>= yU) > 3) << 1) | (UU >>>= yU) >> 1
-     }, oU.log10 = function(UU) {
-       return UU >= 1e9 ? 9 : UU >= 1e8 ? 8 : UU >= 1e7 ? 7 : UU >= 1e6 ? 6 : UU >= 1e5 ? 5 : UU >= 1e4 ? 4 : UU >= 1e3 ? 3 : UU >= 100 ? 2 : UU >= 10 ? 1 : 0
-     }, oU.popCount = function(UU) {
-       return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
-     }, oU.countTrailingZeros = yU, oU.nextPow2 = function(UU) {
-       return UU += 0 === UU, --UU, UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) + 1
-     }, oU.prevPow2 = function(UU) {
-       return UU |= UU >>> 1, UU |= UU >>> 2, UU |= UU >>> 4, UU |= UU >>> 8, (UU |= UU >>> 16) - (UU >>> 1)
-     }, oU.parity = function(UU) {
-       return UU ^= UU >>> 16, UU ^= UU >>> 8, UU ^= UU >>> 4, 27030 >>> (UU &= 15) & 1
-     };
-     var qU = new Array(256);
-     ! function(UU) {
-       for (var oU = 0; oU < 256; ++oU) {
-         var yU = oU,
- ... (18 more removed lines; see GitHub link above)
+       return aU.o[UU] ? null !== (uU = null === (FU = WU(UU)) || void 0 === FU ? void 0 : FU.top) && void 0 !== uU ? uU : KU(UU) : null
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L266-L529` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L64) · [Before (L266-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L266-L529)

```diff
-       var oU = "bruteForce" + (UU ? "Full" : "Partial"),
-         qU = [],
-         VU = hU.slice();
-       UU || VU.splice(3, 0, RU);
-       var kU = ["function " + oU + "(" + VU.join() + "){"];
- 
-       function MU(oU, RU) {
-         var VU = function(UU, oU, qU) {
-           var RU = "bruteForce" + (UU ? "Red" : "Blue") + (oU ? "Flip" : "") + (qU ? "Full" : ""),
-             VU = ["function ", RU, "(", hU.join(), "){", "var ", DU, "=2*", yU, ";"],
-             kU = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             MU = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (qU ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return UU ? VU.push(kU, "Q", ":", MU) : VU.push(MU, "Q", ":", kU), qU ? VU.push("if(y1<x0||x1<y0)continue;") : oU ? VU.push("if(y0<=x0||x1<y0)continue;") : VU.push("if(y0<x0||x1<y0)continue;"), VU.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: RU,
-             code: VU.join("")
-           }
- ... (248 more removed lines; see GitHub link above)
+       return oU(UU, pU.j.ICON)
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L532-L579` → after: `L67-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L67-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L67-L71) · [Before (L532-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L532-L579)

```diff
-     function RU(UU, oU, yU) {
-       oU *= 2, yU[UU *= 2] = yU[oU], yU[UU + 1] = yU[oU + 1]
-     }
- 
-     function DU(UU, oU, yU, qU) {
-       oU *= 2, yU *= 2;
-       var RU = qU[UU *= 2],
-         DU = qU[UU + 1];
-       qU[UU] = qU[oU], qU[UU + 1] = qU[oU + 1], qU[oU] = qU[yU], qU[oU + 1] = qU[yU + 1], qU[yU] = RU, qU[yU + 1] = DU
-     }
- 
-     function VU(UU, oU, yU, qU, RU) {
-       oU *= 2, RU[UU *= 2] = RU[oU], RU[oU] = yU, RU[UU + 1] = RU[oU + 1], RU[oU + 1] = qU
-     }
- 
-     function kU(UU, oU, yU) {
- ... (32 more removed lines; see GitHub link above)
+     function eU(UU) {
+       try {
+         return FU(5317)(`./${UU}.png`)
+       } catch {
+         return AU(UU), null
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L595-L606` → after: `L75-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L75-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L75-L85) · [Before (L595-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L595-L606)

```diff
-   41225: (UU, oU, yU) => {
-     UU.exports = {
-       init: function(UU) {
-         var oU = RU.nextPow2(UU);
-         MU.length < oU && (qU.free(MU), MU = qU.mallocInt32(oU));
-         ZU.length < oU && (qU.free(ZU), ZU = qU.mallocInt32(oU));
-         nU.length < oU && (qU.free(nU), nU = qU.mallocInt32(oU));
-         TU.length < oU && (qU.free(TU), TU = qU.mallocInt32(oU));
-         hU.length < oU && (qU.free(hU), hU = qU.mallocInt32(oU));
-         PU.length < oU && (qU.free(PU), PU = qU.mallocInt32(oU));
-         var yU = 8 * oU;
-         pU.length < yU && (qU.free(pU), pU = qU.mallocDouble(yU))
+   40361: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     const tU = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L608-L641` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L87-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L87-L92) · [Before (L608-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L608-L641)

```diff
-       sweepBipartite: function(UU, oU, yU, qU, RU, kU, hU, PU, wU, KU) {
-         for (var FU = 0, eU = 2 * UU, lU = UU - 1, sU = eU - 1, rU = yU; rU < qU; ++rU) {
-           var aU = kU[rU],
-             OU = eU * rU;
-           pU[FU++] = RU[OU + lU], pU[FU++] = -(aU + 1), pU[FU++] = RU[OU + sU], pU[FU++] = aU
-         }
-         for (rU = hU; rU < PU; ++rU) {
-           aU = KU[rU] + VU;
-           var JU = eU * rU;
-           pU[FU++] = wU[JU + lU], pU[FU++] = -aU, pU[FU++] = wU[JU + sU], pU[FU++] = aU
-         }
-         var GU = FU >>> 1;
-         DU(pU, GU);
-         var YU = 0,
-           QU = 0;
-         for (rU = 0; rU < GU; ++rU) {
- ... (18 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
```

#### 13. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L643-L680` → after: `L94-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L94-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L94-L99) · [Before (L643-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L643-L680)

```diff
-       sweepComplete: function(UU, oU, yU, qU, RU, VU, kU, wU, KU, FU) {
-         for (var eU = 0, lU = 2 * UU, sU = UU - 1, rU = lU - 1, aU = yU; aU < qU; ++aU) {
-           var OU = VU[aU] + 1 << 1,
-             JU = lU * aU;
-           pU[eU++] = RU[JU + sU], pU[eU++] = -OU, pU[eU++] = RU[JU + rU], pU[eU++] = OU
-         }
-         for (aU = kU; aU < wU; ++aU) {
-           OU = FU[aU] + 1 << 1;
-           var GU = lU * aU;
-           pU[eU++] = KU[GU + sU], pU[eU++] = 1 | -OU, pU[eU++] = KU[GU + rU], pU[eU++] = 1 | OU
-         }
-         var YU = eU >>> 1;
-         DU(pU, YU);
-         var QU = 0,
-           AU = 0,
-           HU = 0;
- ... (22 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "starfall"
```

#### 14. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L682-L725` → after: `L101-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L101-L106) · [Before (L682-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L682-L725)

```diff
-       scanBipartite: function(UU, oU, yU, qU, RU, kU, nU, TU, hU, PU, wU, KU) {
-         var FU = 0,
-           eU = 2 * UU,
-           lU = oU,
-           sU = oU + UU,
-           rU = 1,
-           aU = 1;
-         qU ? aU = VU : rU = VU;
-         for (var OU = RU; OU < kU; ++OU) {
-           var JU = OU + rU,
-             GU = eU * OU;
-           pU[FU++] = nU[GU + lU], pU[FU++] = -JU, pU[FU++] = nU[GU + sU], pU[FU++] = JU
-         }
-         for (OU = hU; OU < PU; ++OU) {
-           JU = OU + aU;
-           var YU = eU * OU;
- ... (28 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-sanguine-magmasteel": {
+         name: "Triune Flame",
+         lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "magmaWave"
```

#### 15. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L727-L1044` → after: `L108-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L108-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L108-L178) · [Before (L727-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L727-L1044)

```diff
-       scanComplete: function(UU, oU, yU, qU, RU, kU, ZU, nU, TU, hU, PU) {
-         for (var mU = 0, CU = 2 * UU, wU = oU, KU = oU + UU, FU = qU; FU < RU; ++FU) {
-           var eU = FU + VU,
-             lU = CU * FU;
-           pU[mU++] = kU[lU + wU], pU[mU++] = -eU, pU[mU++] = kU[lU + KU], pU[mU++] = eU
-         }
-         for (FU = nU; FU < TU; ++FU) {
-           eU = FU + 1;
-           var sU = CU * FU;
-           pU[mU++] = hU[sU + wU], pU[mU++] = -eU
-         }
-         var rU = mU >>> 1;
-         DU(pU, rU);
-         var aU = 0;
-         for (FU = 0; FU < rU; ++FU) {
-           var OU = 0 | pU[2 * FU + 1];
- ... (302 more removed lines; see GitHub link above)
+       "skyblock:forged:magmasteel-magmasteel-magmasteel": {
+         name: "Vulcan's Bane",
+         lore: "Forged in the heat of his own rift. It remembers the way down.",
+         damageMultiplier: 1.56,
+         cooldownMultiplier: .83,
+         ability: "magmaWave"
+       },
+       "skyblock:forged:magmasteel-astral-sanguine": {
+         name: "Comet's Wake",
+         lore: "It leaves a trail of fire through the air, like something falling from very far up.",
+         damageMultiplier: 1.56,
+         cooldownMultiplier: .83,
+         ability: "starfall"
+       },
+       "skyblock:forged:magmasteel-sanguine-astral": {
+         name: "Vulcan's Ruin",
+ ... (55 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1046-L1316` → after: `L180-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L180-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L180-L195) · [Before (L1046-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L1046-L1316)

```diff
-         return MU && (MU[0] = oU + nU * RU, MU[1] = yU + nU * DU, MU[2] = qU + nU * VU), ZU && (ZU[0] = ZU[1] = ZU[2] = 0), 0
-       }(UU, VU, kU, MU, ZU /= hU, nU /= hU, TU /= hU, qU = "undefined" === typeof qU ? 64 : +qU, RU, DU)
-     }
-   },
-   40991: (UU, oU, yU) => {
-     UU = yU.nmd(UU);
-     var qU = "__lodash_hash_undefined__",
-       RU = 9007199254740991,
-       DU = "[object Arguments]",
-       VU = "[object Boolean]",
-       kU = "[object Date]",
-       MU = "[object Function]",
-       ZU = "[object GeneratorFunction]",
-       nU = "[object Map]",
-       TU = "[object Number]",
-       hU = "[object Object]",
- ... (255 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

#### 17. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1438-L1523` → after: `L198-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L198-L206) · [Before (L1438-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L1438-L1523)

```diff
-       jo = function(UU) {
-         return yo.call(UU)
-       };
- 
-     function So(UU, oU) {
-       return !!(oU = null == oU ? RU : oU) && ("number" == typeof UU || bU.test(UU)) && UU > -1 && UU % 1 == 0 && UU < oU
-     }
- 
-     function uo(UU) {
-       var oU = UU && UU.constructor;
-       return UU === ("function" == typeof oU && oU.prototype || cU)
-     }
- 
-     function Xo(UU) {
-       if (null != UU) {
-         try {
- ... (70 more removed lines; see GitHub link above)
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
```

#### 18. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L1525-L1793` → after: `L208-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L208-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/286.js#L208-L235) · [Before (L1525-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/286.js#L1525-L1793)

```diff
-         if (MU < RU || kU > DU) return 1 / 0;
-         kU > RU && (RU = kU), MU < DU && (DU = MU)
-       }
-       return RU > DU ? 1 / 0 : RU
-     }
-     UU.exports = function(UU, yU, qU, RU) {
-       var DU = oU(yU, qU, RU);
-       if (DU === 1 / 0) UU = null;
-       else {
-         UU = UU || [];
-         for (var VU = 0; VU < yU.length; VU++) UU[VU] = yU[VU] + qU[VU] * DU
-       }
-       return UU
-     }, UU.exports.distance = oU
-   },
-   40624: (UU, oU, yU) => {
- ... (253 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
+       },
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287, 293, 297];
+ export const ids = [287];
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   43621: (UU, oU, yU) => {
+   40409: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6-L335` → after: `L6-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L6-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/287.js#L6-L164) · [Before (L6-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/287.js#L6-L335)

```diff
-       b: () => VU,
-       d: () => kU
-     });
-     var qU = yU(41680),
-       RU = yU(43411),
-       DU = yU(43587),
-       VU = {};
-     class kU {
-       constructor(UU) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
-       }
-       add(UU) {
-         const oU = UU.getSimpleName();
-         this.attached[oU] ? qU.d.Warn("camera input of type " + oU + " already exists on camera") : (this.attached[oU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
-       }
-       remove(UU) {
- ... (314 more removed lines; see GitHub link above)
+       d: () => gU,
+       h: () => tU,
+       k: () => aU
+     });
+     const tU = 1 / 2.2,
+       aU = 2.2;
+     Math.sqrt(5);
+     let gU = .001
+   },
+   40429: (UU, uU, FU) => {
+     function tU(UU) {
+       return parseInt(UU.toString().replace(/\W/g, ""))
+     }
+ 
+     function aU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+ ... (143 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L339-L426` → after: `L168-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/287.js#L168-L180) · [Before (L339-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/287.js#L339-L426)

```diff
-       RegisterMathVector: () => qU.i,
-       TmpVectors: () => qU.l,
-       Vector2: () => qU.p,
-       cp: () => qU.q,
-       Vector4: () => qU.u
-     });
-     var qU = yU(39975);
-     (0, qU.i)()
-   },
-   41034: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => qU
-     });
-     class qU {
-       constructor(UU, oU, yU, qU) {
-         this.x = UU, this.y = oU, this.width = yU, this.height = qU
- ... (72 more removed lines; see GitHub link above)
+       RegisterMathVector: () => tU.j,
+       TmpVectors: () => tU.m,
+       Vector2: () => tU.n,
+       tL: () => tU.p,
+       Vector4: () => tU.s
+     });
+     var tU = FU(40401);
+     (0, tU.j)()
+   },
+   40417: (UU, uU, FU) => {
+     function tU(UU, uU) {
+       const FU = [];
+       for (let tU = 0; tU < UU; ++tU) FU.push(uU());
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L430-L588` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/287.js#L184-L186) · [Before (L430-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/287.js#L430-L588)

```diff
-     function ZU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const qU = new DU.b(UU, yU);
-       oU.sideOrientation = DU.b._GetDefaultSideOrientation(oU.sideOrientation), qU._originalBuilderSideOrientation = oU.sideOrientation;
-       return MU(oU).applyToMesh(qU, oU.updatable), qU
-     }
-     let nU = !1;
-     nU || (nU = !0, VU.e.CreateBox = MU, DU.b.CreateBox = function(UU, oU) {
-       return ZU(UU, {
-         size: oU,
-         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
-         updatable: arguments.length > 3 ? arguments[3] : void 0
-       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-     })
-   },
- ... (143 more removed lines; see GitHub link above)
+     function aU(UU, uU) {
+       return tU(UU, uU)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L593-L602` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/287.js#L192-L211) · [Before (L593-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/287.js#L593-L602)

```diff
-     var qU, RU, DU = yU(40088),
-       VU = yU(43520),
-       kU = yU(43778),
-       MU = yU(43843),
-       ZU = yU(43664),
-       nU = yU(43849),
-       TU = yU(43262);
-     class hU extends kU.b {
-       _isShaderMaterial(UU) {
-         return !!UU && "ShaderMaterial" === UU.getClassName()
+     const gU = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function pU(UU, uU) {
+       const FU = gU.map((FU => function(UU, uU, FU) {
+         const tU = UU[uU];
+         if ("function" !== typeof tU) return null;
+         const aU = function() {
+           const tU = UU.length,
+             gU = aU.previous.apply(UU, arguments);
+           return FU(uU, tU), gU
+         };
+         return tU.next = aU, aU.previous = tU, UU[uU] = aU, () => {
+           const FU = aU.previous;
+           if (!FU) return;
+           const tU = aU.next;
+           tU ? (FU.next = tU, tU.previous = FU) : (FU.next = void 0, UU[uU] = FU), aU.next = void 0, aU.previous = void 0
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L604-L708` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/287.js#L213-L215) · [Before (L604-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/287.js#L604-L708)

```diff
-       constructor(UU) {
-         let oU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           qU = arguments.length > 5 ? arguments[5] : void 0,
-           RU = arguments.length > 6 ? arguments[6] : void 0,
-           kU = arguments.length > 7 ? arguments[7] : void 0;
-         super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, oU, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = qU, this.useVertexAlpha = RU, this.color = new  … [truncated]
-         const MU = {
-           attributes: [VU.n.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? MU.defines.push("#define VERTEXALPHA") : MU.needAlphaBlending = !1, this.useVertexColor ? (MU.defines.push("#define VERTEXCOLOR"), MU.attributes.push(VU.n.ColorKind)) : (MU.uniforms.push("color"), this._color4 = new DU.e), kU) this.material = kU;
-         else {
- ... (89 more removed lines; see GitHub link above)
+     }
+   },
+   40440: (UU, uU, FU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L710-L838` → after: `L217-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L217-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/287.js#L217-L228) · [Before (L710-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/287.js#L710-L838)

```diff
-       e: () => DU
-     });
-     var qU = yU(41680);
-     const RU = (UU, oU, yU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : yU && "object" === typeof UU ? {
-       ...UU
-     } : null : UU.clone(oU) : null;
-     class DU {
-       static DeepCopy(UU, oU, yU, DU) {
-         let VU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const kU = function(UU) {
-           const oU = [];
-           do {
-             const yU = Object.getOwnPropertyNames(UU);
-             for (const UU of yU) - 1 === oU.indexOf(UU) && oU.push(UU)
-           } while (UU = Object.getPrototypeOf(UU));
-           return oU
- ... (113 more removed lines; see GitHub link above)
+       c: () => gU,
+       f: () => aU
+     });
+     const tU = {};
+ 
+     function aU(UU, uU) {
+       tU[UU] = uU
+     }
+ 
+     function gU(UU) {
+       return tU[UU]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288, 293];
+ export const ids = [288, 295];
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L13666` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L5-L7) · [Before (L4-L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L4-L13666)

```diff
-   56276: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
-     });
-     var qU = yU(56214),
-       RU = yU(43375);
-     let DU = !1;
- 
-     function VU() {
-       DU || (DU = !0, RU.c.prototype._sphericalPolynomialTargetSize = 0, RU.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(RU.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = qU.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
- ... (13647 more removed lines; see GitHub link above)
+   41619: UU => {
+     UU.exports = function(UU) {
+       return null != UU && null != UU.constructor && "function" === typeof UU.constructor.isBuffer && UU.constructor.isBuffer(UU)
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13668` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L9-L31) · [Before (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13668)

```diff
-     let fD = !1;
+   },
+   41607: (UU, uU, FU) => {
+     var tU = FU(41612),
+       aU = FU(41617),
+       gU = FU(41619);
+     FU.g.__TYPEDARRAY_POOL || (FU.g.__TYPEDARRAY_POOL = {
+       UINT8: aU([32, 0]),
+       UINT16: aU([32, 0]),
+       UINT32: aU([32, 0]),
+       INT8: aU([32, 0]),
+       INT16: aU([32, 0]),
+       INT32: aU([32, 0]),
+       FLOAT: aU([32, 0]),
+       DOUBLE: aU([32, 0]),
+       DATA: aU([32, 0]),
+       UINT8C: aU([32, 0]),
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13670-L13690` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L33-L37) · [Before (L13670-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13670-L13690)

```diff
-     function UV() {
-       fD || (fD = !0, zq.RegisterExtension(cD, (UU => new iD(UU))))
-     }
-     UV();
-     const oV = "EXT_texture_webp";
-     class yV {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(UU) {
-         this.name = oV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
-       }
-       dispose() {}
-       postExportTexture(UU, oU) {
-         const yU = this._exporter._textures[oU.index],
-           qU = yU.source;
- ... (5 more removed lines; see GitHub link above)
+     function AU(UU) {
+       if (UU) {
+         var uU = UU.length || UU.byteLength,
+           FU = tU.log2(uU);
+         NU[FU].push(UU)
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13695-L13716` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L41-L45) · [Before (L13695-L13716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13695-L13716)

```diff
-     function RV() {
-       qV || (qV = !0, zq.RegisterExtension(oV, (UU => new yV(UU))))
-     }
-     RV();
-     const DV = "EXT_texture_avif";
-     class VV {
-       get wasUsed() {
-         return this._wasUsed
-       }
-       constructor(UU) {
-         this.name = DV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
-       }
-       dispose() {}
-       postExportTexture(UU, oU) {
-         const yU = this._exporter._textures[oU.index],
-           qU = yU.source;
- ... (6 more removed lines; see GitHub link above)
+     function oU(UU) {
+       UU = tU.nextPow2(UU);
+       var uU = tU.log2(UU),
+         FU = NU[uU];
+       return FU.length > 0 ? FU.pop() : new ArrayBuffer(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13720-L13792` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L48-L49) · [Before (L13720-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13720-L13792)

```diff
-     function MV() {
-       kV || (kV = !0, zq.RegisterExtension(DV, (UU => new VV(UU))))
-     }
-     MV();
-     class ZV {
-       static CreateSTL(UU) {
-         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
-           RU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           DU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           VU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           MU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-         const ZU = function(UU, oU, yU) {
-             const RU = [3 * UU[yU], 3 * UU[yU + 1], 3 * UU[yU + 2]],
-               DU = [new qU.cp(oU[RU[0]], oU[RU[0] + 2], oU[RU[0] + 1]), new qU.cp(oU[RU[1]], oU[RU[1] + 2], oU[RU[1] + 1]), new qU.cp(oU[RU[2]], oU[RU[2] + 2], oU[RU[2] + 1])],
- ... (57 more removed lines; see GitHub link above)
+     function WU(UU) {
+       return new Uint8Array(oU(UU), 0, UU)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13795-L13805` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L52-L53) · [Before (L13795-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13795-L13805)

```diff
-     function nV(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const RU = [];
-       for (let DU = 0; DU < UU.length / yU; DU++) {
-         const VU = UU[DU * yU] * (qU ? -1 : 1),
-           kU = UU[DU * yU + 1],
-           MU = UU[DU * yU + 2];
-         RU.push(`(${VU.toPrecision(oU.precision)}, ${kU.toPrecision(oU.precision)}, ${MU.toPrecision(oU.precision)})`)
-       }
-       return RU.join(", ")
+     function KU(UU) {
+       return new Uint16Array(oU(2 * UU), 0, UU)
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13808-L13815` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L56-L57) · [Before (L13808-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13808-L13815)

```diff
-     function TV(UU, oU) {
-       const yU = [];
-       for (let qU = 0; qU < UU.length / 2; qU++) {
-         const RU = UU[2 * qU],
-           DU = UU[2 * qU + 1];
-         yU.push(`(${RU.toPrecision(oU.precision)}, ${(1-DU).toPrecision(oU.precision)})`)
-       }
-       return yU.join(", ")
+     function xU(UU) {
+       return new Uint32Array(oU(4 * UU), 0, UU)
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13818-L13825` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L60-L61) · [Before (L13818-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13818-L13825)

```diff
-     function hV(UU, oU, yU, qU) {
-       const RU = UU.getVerticesData(nU.d.PositionKind),
-         DU = UU.getVerticesData(nU.d.NormalKind);
-       if (RU && DU) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${yU}"\n\t\tint[] faceVertexCounts = [${function(UU){const oU=UU.IVU()?.length?UU.getTotalIndices():UU.getTotalVertices();return Array(oU/3).fill(3).join(", ")}(UU)}]\n\t\tint[] faceVer … [truncated]
-       n\ tcolor3f[] primvars: displayColor = [$ {
-         nV(qU, oU, qU.length / UU.getTotalVertices())
-       }](\n\ t\ tinterpolation = "vertex"\
-         n\ t\ t)`),yU}(UU,oU)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
+     function LU(UU) {
+       return new Int8Array(oU(UU), 0, UU)
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13828-L13829` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L64-L65) · [Before (L13828-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13828-L13829)

```diff
-     function PV(UU, oU, yU, qU) {
-       return `\n        def "Geometry"\n        {\n        ${hV(UU,oU,yU,qU)}\n        }\n        `
+     function eU(UU) {
+       return new Int16Array(oU(2 * UU), 0, UU)
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13833-L13834` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L69) · [Before (L13833-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13833-L13834)

```diff
-       let oU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
-       return oU += UU, fflate.strToU8(oU)
+       return new Int32Array(oU(4 * UU), 0, UU)
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13838-L13839` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L73) · [Before (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13838-L13839)

```diff
-       const oU = UU.m;
-       return `( ${CV(oU,0)}, ${CV(oU,4)}, ${CV(oU,8)}, ${CV(oU,12)} )`
+       return new Float32Array(oU(4 * UU), 0, UU)
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13842-L13843` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L76-L77) · [Before (L13842-L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13842-L13843)

```diff
-     function CV(UU, oU) {
-       return `(${UU[oU+0]}, ${UU[oU+1]}, ${UU[oU+2]}, ${UU[oU+3]})`
+     function CU(UU) {
+       return new Float64Array(oU(8 * UU), 0, UU)
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13846-L13849` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L80-L81) · [Before (L13846-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13846-L13849)

```diff
-     function wV(UU, oU) {
-       const yU = "Object_" + UU.uniqueId,
-         qU = mV(oU);
-       return `def Xform "${yU}" (\n\tprepend references = @./geometries/Geometry_${UU.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${qU}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
+     function vU(UU) {
+       return pU ? new Uint8ClampedArray(oU(UU), 0, UU) : WU(UU)
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13854-L13858` → after: `L102-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L102-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L102-L126) · [Before (L13854-L13858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13854-L13858)

```diff
-         case rU.d.TEXTURE_CLAMP_ADDRESSMODE:
-           return "clamp";
-         case rU.d.TEXTURE_MIRROR_ADDRESSMODE:
-           return "mirror";
-         case rU.d.TEXTURE_WRAP_ADDRESSMODE:
+         case "uint8":
+           return WU(UU);
+         case "uint16":
+           return KU(UU);
+         case "uint32":
+           return xU(UU);
+         case "int8":
+           return LU(UU);
+         case "int16":
+           return eU(UU);
+         case "int32":
+           return bU(UU);
+         case "float":
+         case "float32":
+           return qU(UU);
+         case "double":
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13860` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L128) · [Before (L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13860)

```diff
-           return "repeat"
+           return null
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13863` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L134-L135) · [Before (L13863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13863)

```diff
- 
+   },
+   41612: (UU, uU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13865` → after: `L137-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L137-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L137-L186) · [Before (L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13865)

```diff
-       return `(${UU.x}, ${UU.y})`
+       var uU = 32;
+       return (UU &= -UU) && uU--, 65535 & UU && (uU -= 16), 16711935 & UU && (uU -= 8), 252645135 & UU && (uU -= 4), 858993459 & UU && (uU -= 2), 1431655765 & UU && (uU -= 1), uU
+     }
+     uU.INT_BITS = 32, uU.INT_MAX = 2147483647, uU.INT_MIN = -1 << 31, uU.sign = function(UU) {
+       return (UU > 0) - (UU < 0)
+     }, uU.abs = function(UU) {
+       var uU = UU >> 31;
+       return (UU ^ uU) - uU
+     }, uU.min = function(UU, uU) {
+       return uU ^ (UU ^ uU) & -(UU < uU)
+     }, uU.max = function(UU, uU) {
+       return UU ^ (UU ^ uU) & -(UU < uU)
+     }, uU.isPow2 = function(UU) {
+       return !(UU & UU - 1) && !!UU
+     }, uU.log2 = function(UU) {
+       var uU, FU;
+ ... (34 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13868-L13869` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L209-L212) · [Before (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13868-L13869)

```diff
-     function eV(UU) {
-       return `(${UU.r}, ${UU.g}, ${UU.b})`
+     function nU(UU, uU) {
+       for (var FU = 0; FU < UU; ++FU)
+         if (!(uU[FU] <= uU[FU + UU])) return !0;
+       return !1
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13872-L13873` → after: `L215-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L215-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L215-L223) · [Before (L13872-L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13872-L13873)

```diff
-     function lV(UU) {
-       return "image/jpeg" === UU || "image/png" === UU
+     function NU(UU, uU, FU, tU) {
+       for (var aU = 0, gU = 0, pU = 0, NU = UU.length; pU < NU; ++pU) {
+         var dU = UU[pU];
+         if (!nU(uU, dU)) {
+           for (var AU = 0; AU < 2 * uU; ++AU) FU[aU++] = dU[AU];
+           tU[gU++] = pU
+         }
+       }
+       return gU
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13876-L13892` → after: `L226-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L226-L245) · [Before (L13876-L13892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13876-L13892)

```diff
-     function sV(UU, oU, yU, RU, DU, VU) {
-       const kU = UU.getInternalTexture().uniqueId + "_" + UU.invertY,
-         ZU = UU.mimeType || (0, MU.b)(UU.getInternalTexture()?.url ?? ""),
-         nU = lV(ZU) ? ZU : "image/png",
-         TU = "image/jpeg" === nU ? "jpg" : "png";
-       DU[kU] = {
-         texture: UU,
-         mimeType: nU,
-         ext: TU
-       };
-       const hU = UU.coordinatesIndex > 0 ? "st" + UU.coordinatesIndex : "st",
-         PU = new qU.Vector2(UU.uScale, UU.vScale),
-         pU = new qU.Vector2(UU.uOffset, UU.vOffset),
-         mU = UU.wAng,
-         CU = Math.sin(mU),
-         wU = Math.cos(mU);
- ... (1 more removed lines; see GitHub link above)
+     function dU(UU, uU, FU, tU) {
+       var nU = UU.length,
+         dU = uU.length;
+       if (!(nU <= 0 || dU <= 0)) {
+         var AU = UU[0].length >>> 1;
+         if (!(AU <= 0)) {
+           var oU, WU = aU.mallocDouble(2 * AU * nU),
+             KU = aU.mallocInt32(nU);
+           if ((nU = NU(UU, AU, WU, KU)) > 0) {
+             if (1 === AU && tU) gU.init(nU), oU = gU.sweepComplete(AU, FU, 0, nU, WU, KU, 0, nU, WU, KU);
+             else {
+               var xU = aU.mallocDouble(2 * AU * dU),
+                 LU = aU.mallocInt32(dU);
+               (dU = NU(uU, AU, xU, LU)) > 0 && (gU.init(nU + dU), oU = 1 === AU ? gU.sweepBipartite(AU, FU, 0, nU, WU, KU, 0, dU, xU, LU) : pU(AU, FU, tU, nU, WU, KU, dU, xU, LU), aU.free(xU), aU.free(LU))
+             }
+             aU.free(WU), aU.free(KU)
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13895-L13982` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L248-L249) · [Before (L13895-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13895-L13982)

```diff
-     function rV(UU, oU, yU) {
-       const qU = "\t\t\t",
-         RU = [],
-         DU = [],
-         {
-           diffuseMap: VU,
-           diffuse: kU,
-           alphaCutOff: MU,
-           emissiveMap: ZU,
-           emissive: nU,
-           normalMap: TU,
-           roughnessMap: hU,
-           roughnessChannel: PU,
-           roughness: pU,
-           metalnessMap: mU,
-           metalnessChannel: wU,
- ... (72 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       tU.push([UU, uU])
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13986-L14002` → after: `L266-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L266-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L266-L283) · [Before (L13986-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L13986-L14002)

```diff
-       UU.computeWorldMatrix(!0);
-       const oU = UU.getWorldMatrix().clone(),
-         yU = UU.iW().useRightHandedSystem;
-       let qU = UU.material?._getEffectiveOrientation(UU) ?? UU.sideOrientation,
-         VU = !yU,
-         kU = UU.parent;
-       for (; kU;) {
-         if (vy(kU, yU) && null === kU.parent) {
-           yU || (oU.multiplyToRef(kU.getWorldMatrix().invert(), oU), qU = qU === DU.d.ClockWiseSideOrientation ? DU.d.CounterClockWiseSideOrientation : DU.d.ClockWiseSideOrientation), VU = !1;
-           break
-         }
-         kU = kU.parent
-       }
-       return oU.determinant() < 0 && RU.Tools.Warn(`Mesh ${UU.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
-         matrix: oU,
-         windingOrder: qU === DU.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
- ... (1 more removed lines; see GitHub link above)
+       var uU = "bruteForce" + (UU ? "Full" : "Partial"),
+         tU = [],
+         pU = WU.slice();
+       UU || pU.splice(3, 0, aU);
+       var nU = ["function " + uU + "(" + pU.join() + "){"];
+ 
+       function NU(uU, aU) {
+         var pU = function(UU, uU, tU) {
+           var aU = "bruteForce" + (UU ? "Red" : "Blue") + (uU ? "Flip" : "") + (tU ? "Full" : ""),
+             pU = ["function ", aU, "(", WU.join(), "){", "var ", gU, "=2*", FU, ";"],
+             nU = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             NU = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (tU ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return UU ? pU.push(nU, "Q", ":", NU) : pU.push(NU, "Q", ":", nU), tU ? pU.push("if(y1<x0||x1<y0)continue;") : uU ? pU.push("if(y0<=x0||x1<y0)continue;") : pU.push("if(y0<x0||x1<y0)continue;"), pU.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: aU,
+             code: pU.join("")
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14005-L14040` → after: `L289-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L289-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L289-L336) · [Before (L14005-L14040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14005-L14040)

```diff
-     async function OV(UU, oU, yU) {
-       const DU = {
-         fflateUrl: "https://unpkg.com/fflate@0.8.2",
-         includeAnchoringProperties: !0,
-         anchoringType: "plane",
-         planeAnchoringAlignment: "horizontal",
-         modelFileName: "model.usda",
-         precision: 5,
-         exportCamera: !1,
-         cameraSensorWidth: 35,
-         ...oU
-       };
-       "undefined" === typeof fflate && await RU.Tools.LoadScriptAsync(DU.fflateUrl);
-       const VU = {};
-       VU[DU.modelFileName] = null;
-       let kU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
- ... (20 more removed lines; see GitHub link above)
+     uU.partial = KU(!1), uU.full = KU(!0)
+   },
+   41635: (UU, uU, FU) => {
+     UU.exports = function(UU, uU, FU, gU, AU, yU, cU, zU, JU) {
+       ! function(UU, uU) {
+         var FU = 8 * aU.log2(uU + 1) * (UU + 1) | 0,
+           gU = aU.nextPow2(vU * FU);
+         sU.length < gU && (tU.free(sU), sU = tU.mallocInt32(gU));
+         var pU = aU.nextPow2(iU * FU);
+         GU.length < pU && (tU.free(GU), GU = tU.mallocDouble(pU))
+       }(UU, gU + cU);
+       var SU, ZU = 0,
+         jU = 2 * UU;
+       PU(ZU++, 0, 0, gU, 0, cU, FU ? 16 : 0, -1 / 0, 1 / 0), FU || PU(ZU++, 0, 0, cU, 0, gU, 1, -1 / 0, 1 / 0);
+       for (; ZU > 0;) {
+         var QU = (ZU -= 1) * vU,
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14042-L14088` → after: `L338-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L338-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L338-L361) · [Before (L14042-L14088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14042-L14088)

```diff
-           ZU.uniqueId in MU || (MU[ZU.uniqueId] = ZU), kU += wV(UU, qU)
-         } else RU.Tools.Warn("USDZExportAsync does not support this material type: " + ZU.getClassName())
-       }
-       UU.activeCamera && DU.exportCamera && (kU += function(UU, oU) {
-         const yU = "Camera_" + UU.uniqueId,
-           RU = mV(qU.Matrix.RotationY(Math.PI).multiply(UU.getWorldMatrix()));
-         if (UU.mode === rU.d.ORTHOGRAPHIC_CAMERA) return `def Camera "${yU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${RU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(oU.precision)}, ${UU.maxZ.toPrecision(o … [truncated]
-         {
-           const qU = UU.Ep().getAspectRatio(UU),
-             DU = oU.cameraSensorWidth || 35;
-           return `def Camera "${yU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${RU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(oU.precision)}, ${UU.maxZ.toPrecision(oU.precision)})\n\t\t\tfloat focalLength  … [truncated]
-         }
-       }(UU.activeCamera, DU)), kU += "\n            }\n        }";
-       const ZU = {};
-       kU += function(UU, oU, yU) {
-         const qU = [];
- ... (31 more removed lines; see GitHub link above)
+           var Uu = xU(UU, rU, IU, kU, HU, mU, fU, lU);
+           if (IU < Uu)
+             if (UU * (Uu - IU) < oU) {
+               if (void 0 !== (SU = nU(UU, rU + 1, uU, IU, Uu, HU, mU, BU, MU, wU, YU))) return SU
+             } else if (rU === UU - 2) {
+             if (void 0 !== (SU = OU ? NU.sweepBipartite(UU, uU, BU, MU, wU, YU, IU, Uu, HU, mU) : NU.sweepBipartite(UU, uU, IU, Uu, HU, mU, BU, MU, wU, YU))) return SU
+           } else PU(ZU++, rU + 1, IU, Uu, BU, MU, OU, -1 / 0, 1 / 0), PU(ZU++, rU + 1, BU, MU, IU, Uu, 1 ^ OU, -1 / 0, 1 / 0);
+           if (Uu < kU) {
+             var uu = dU(UU, rU, BU, MU, wU, YU),
+               Fu = wU[jU * uu + rU],
+               tu = LU(UU, rU, uu, MU, wU, YU, Fu);
+             if (tu < MU && PU(ZU++, rU, Uu, kU, tu, MU, (4 | OU) + (TU ? 16 : 0), Fu, lU), BU < uu && PU(ZU++, rU, Uu, kU, BU, uu, (2 | OU) + (TU ? 16 : 0), fU, Fu), uu + 1 === tu) {
+               if (void 0 !== (SU = TU ? EU(UU, rU, uU, Uu, kU, HU, mU, uu, wU, YU[uu]) : hU(UU, rU, uU, OU, Uu, kU, HU, mU, uu, wU, YU[uu]))) return SU
+             } else if (uu < tu) {
+               var au;
+               if (TU) {
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14090-L14141` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L363) · [Before (L14090-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14090-L14141)

```diff
-           }]
-         }
-         nU = UU.length
-       }
-       return fflate.zipSync(VU, {
-         level: 0
-       })
-     }
-     var JV = yU(44462);
-     class GV {
-       static Export(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           yU = arguments.length > 2 ? arguments[2] : void 0;
-         if (!UU || 0 === UU.bones.length) throw new Error("Invalid or empty skeleton provided");
-         let qU = oU;
-         oU && 0 !== oU.length || (qU = UU.animations.map((UU => UU.name)));
- ... (36 more removed lines; see GitHub link above)
+           }
```

#### 27. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14145-L14159` → after: `L366-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L366-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L366-L432) · [Before (L14145-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14145-L14159)

```diff
-       static _ExportHierarchy(UU, oU) {
-         let yU = "";
-         const qU = "    ".repeat(oU);
-         for (const RU of UU) {
-           const UU = RU.bone;
-           if (this._IsEndSite(RU)) {
-             yU += `${qU}End Site\n`, yU += `${qU}{\n`;
-             const oU = this._GetBoneOffset(UU);
-             yU += `${qU}    OFFSET ${oU.x.toFixed(6)} ${oU.y.toFixed(6)} ${oU.z.toFixed(6)}\n`, yU += `${qU}}\n`
-           } else {
-             yU += `${0===oU?"ROOT":`${qU}JOINT`} ${UU.name}\n`, yU += `${qU}{\n`;
-             const DU = this._GetBoneOffset(UU);
-             yU += `${qU}    OFFSET ${DU.x.toFixed(6)} ${DU.y.toFixed(6)} ${DU.z.toFixed(6)}\n`;
-             const VU = [];
-             RU.hasPositionChannels && VU.push("Xposition", "Yposition", "Zposition"), RU.hasRotationChannels && VU.push("Zrotation", "Xrotation", "Yrotation"), VU.length > 0 && (yU += `${qU}    CHANNELS ${VU.length} ${VU.join(" ")}\n`), RU.children.length > 0 && (yU += this._Expo … [truncated]
+     };
+     var tU = FU(41607),
+       aU = FU(41612),
+       gU = FU(41643),
+       pU = gU.partial,
+       nU = gU.full,
+       NU = FU(41622),
+       dU = FU(41646),
+       AU = FU(41651),
+       oU = 128,
+       WU = 1 << 22,
+       KU = 1 << 22,
+       xU = AU("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       LU = AU("lo===p0", ["p0"]),
+       eU = AU("lo<p0", ["p0"]),
+       bU = AU("hi<=p0", ["p0"]),
+ ... (51 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14167-L14172` → after: `L436-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L436-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L436-L450) · [Before (L14167-L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14167-L14172)

```diff
-       static _GetBoneOffset(UU) {
-         try {
-           if (!UU.getParent()) return UU.getRestMatrix().getTranslation();
-           return UU.getLocalMatrix().getTranslation()
-         } catch (oU) {
-           return qU.cp.Zero()
+     }
+   },
+   41646: (UU, uU, FU) => {
+     UU.exports = function(UU, uU, FU, pU, nU, NU) {
+       if (pU <= FU + 1) return FU;
+       var dU = FU,
+         AU = pU,
+         oU = pU + FU >>> 1,
+         WU = 2 * UU,
+         KU = oU,
+         xU = nU[WU * oU + uU];
+       for (; dU < AU;) {
+         if (AU - dU < aU) {
+           gU(UU, uU, dU, AU, nU, NU), xU = nU[WU * oU + uU];
+           break
```

#### 29. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14174-L14179` → after: `L452-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L452-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L452-L476) · [Before (L14174-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14174-L14179)

```diff
-       }
-       static _ExportMotionData(UU, oU, yU, qU) {
-         let RU = "";
-         for (let DU = 0; DU < oU; DU++) {
-           const oU = [];
-           this._CollectFrameValues(UU, DU + yU, oU, qU), RU += oU.map((UU => UU.toFixed(6))).join(" ") + "\n"
+         var LU = AU - dU,
+           eU = Math.random() * LU + dU | 0,
+           bU = nU[WU * eU + uU],
+           qU = Math.random() * LU + dU | 0,
+           CU = nU[WU * qU + uU],
+           vU = Math.random() * LU + dU | 0,
+           iU = nU[WU * vU + uU];
+         bU <= CU ? iU >= CU ? (KU = qU, xU = CU) : bU >= iU ? (KU = eU, xU = bU) : (KU = vU, xU = iU) : CU >= iU ? (KU = qU, xU = CU) : iU >= bU ? (KU = eU, xU = bU) : (KU = vU, xU = iU);
+         for (var sU = WU * (AU - 1), GU = WU * KU, PU = 0; PU < WU; ++PU, ++sU, ++GU) {
+           var hU = nU[sU];
+           nU[sU] = nU[GU], nU[GU] = hU
+         }
+         var EU = NU[AU - 1];
+         NU[AU - 1] = NU[KU], NU[KU] = EU;
+         for (sU = WU * (AU - 1), GU = WU * (KU = tU(UU, uU, dU, AU - 1, nU, NU, xU)), PU = 0; PU < WU; ++PU, ++sU, ++GU) {
+           hU = nU[sU];
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14230-L14269` → after: `L479-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L479-L482) · [Before (L14230-L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14230-L14269)

```diff
-     }
- 
-     function xV() {
-       return (UU, oU) => HV(oU, {
-         kind: "none",
-         prop: String(oU.name),
-         ignore: !0
-       })
-     }
- 
-     function NV(UU) {
-       return (oU, yU) => HV(yU, {
-         kind: "attr",
-         prop: String(yU.name),
-         ...UU
-       })
- ... (24 more removed lines; see GitHub link above)
+       return tU(UU, uU, FU, oU, nU, NU, nU[WU * oU + uU])
+     };
+     var tU = FU(41651)("lo<p0", ["p0"]),
+       aU = 8;
```

#### 31. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14271-L14272` → after: `L484-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L484-L493) · [Before (L14271-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14271-L14272)

```diff
-     function gV(UU) {
-       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(UU)
+     function gU(UU, uU, FU, tU, aU, gU) {
+       for (var pU = 2 * UU, nU = pU * (FU + 1) + uU, NU = FU + 1; NU < tU; ++NU, nU += pU)
+         for (var dU = aU[nU], AU = NU, oU = pU * (NU - 1); AU > FU && aU[oU + uU] > dU; --AU, oU -= pU) {
+           for (var WU = oU, KU = oU + pU, xU = 0; xU < pU; ++xU, ++WU, ++KU) {
+             var LU = aU[WU];
+             aU[WU] = aU[KU], aU[KU] = LU
+           }
+           var eU = gU[AU];
+           gU[AU] = gU[AU - 1], gU[AU - 1] = eU
+         }
```

#### 32. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14275-L14294` → after: `L512-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L512-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L512-L521) · [Before (L14275-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14275-L14294)

```diff
-     function LV(UU) {
-       if (YV(UU)) return UU;
-       const oU = (UU ?? "").trim();
-       if (!oU) return {
-         name: ""
-       };
-       const yU = oU.indexOf(":");
-       if (-1 === yU) return {
-         name: oU
-       };
-       if (-1 !== oU.indexOf(":", yU + 1)) return {
-         name: oU
-       };
-       const qU = oU.slice(0, yU),
-         RU = oU.slice(yU + 1);
-       return gV(qU) && gV(RU) ? {
- ... (4 more removed lines; see GitHub link above)
+     function FU(UU, uU, FU) {
+       for (var tU = 2 * (UU + 1), aU = UU + 1; aU <= uU; ++aU) {
+         for (var gU = FU[tU++], pU = FU[tU++], nU = aU, NU = tU - 2; nU-- > UU;) {
+           var dU = FU[NU - 2],
+             AU = FU[NU - 1];
+           if (dU < gU) break;
+           if (dU === gU && AU < pU) break;
+           FU[NU] = dU, FU[NU + 1] = AU, NU -= 2
+         }
+         FU[NU] = gU, FU[NU + 1] = pU
```

#### 33. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14298-L14299` → after: `L525-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L525-L529) · [Before (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14298-L14299)

```diff
-     function IV(UU, oU) {
-       return oU ? `${oU}:${UU}` : UU
+     function tU(UU, uU, FU) {
+       uU *= 2;
+       var tU = FU[UU *= 2],
+         aU = FU[UU + 1];
+       FU[UU] = FU[uU], FU[UU + 1] = FU[uU + 1], FU[uU] = tU, FU[uU + 1] = aU
```

#### 34. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14312-L14323` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L532-L533) · [Before (L14312-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14312-L14323)

```diff
-     function SV(UU) {
-       const oU = UU?.eps ?? BV.eps;
-       return {
-         eps: oU,
-         maxDecimalsCap: UU?.maxDecimalsCap ?? BV.maxDecimalsCap,
-         trimTrailingZeros: UU?.trimTrailingZeros ?? BV.trimTrailingZeros,
-         fixedDecimals: UU?.fixedDecimals,
-         allowScientific: UU?.allowScientific ?? BV.allowScientific,
-         snapNearZero: UU?.snapNearZero ?? BV.snapNearZero,
-         zeroThreshold: UU?.zeroThreshold ?? oU,
-         perAttributeEps: UU?.perAttributeEps
-       }
+     function aU(UU, uU, FU) {
+       uU *= 2, FU[UU *= 2] = FU[uU], FU[UU + 1] = FU[uU + 1]
```

#### 35. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14326-L14351` → after: `L536-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L536-L540) · [Before (L14326-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14326-L14351)

```diff
-     function dV(UU) {
-       return {
-         number: SV(UU?.number)
-       }
-     }
-     class uV {
-       constructor(UU) {
-         if (this.o = UU, this._o = UU.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
-       }
-       toString(UU) {
-         if (!Number.isFinite(UU)) throw new Error(`Cannot format non-finite number: ${UU}`);
-         const oU = this._o,
-           yU = this._clampInt(oU.maxDecimalsCap ?? 15, 0, 20),
-           qU = oU.trimTrailingZeros ?? !0,
-           RU = oU.snapNearZero ?? !0,
-           DU = oU.zeroThreshold ?? oU.eps,
- ... (10 more removed lines; see GitHub link above)
+     function gU(UU, uU, FU, tU) {
+       uU *= 2, FU *= 2;
+       var aU = tU[UU *= 2],
+         gU = tU[UU + 1];
+       tU[UU] = tU[uU], tU[UU + 1] = tU[uU + 1], tU[uU] = tU[FU], tU[uU + 1] = tU[FU + 1], tU[FU] = aU, tU[FU + 1] = gU
```

#### 36. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14354-L14355` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L543-L544) · [Before (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14354-L14355)

```diff
-     function XV(UU) {
-       return UU instanceof Date
+     function pU(UU, uU, FU, tU, aU) {
+       uU *= 2, aU[UU *= 2] = aU[uU], aU[uU] = FU, aU[UU + 1] = aU[uU + 1], aU[uU + 1] = tU
```

#### 37. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14358-L14359` → after: `L547-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L547-L551) · [Before (L14358-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14358-L14359)

```diff
-     function EV(UU) {
-       return "string" === typeof UU
+     function nU(UU, uU, FU) {
+       uU *= 2;
+       var tU = FU[UU *= 2],
+         aU = FU[uU];
+       return !(tU < aU) && (tU !== aU || FU[UU + 1] > FU[uU + 1])
```

#### 38. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14362-L14363` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L554-L556) · [Before (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14362-L14363)

```diff
-     function WV(UU) {
-       return "string" === typeof UU || "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || XV(UU)
+     function NU(UU, uU, FU, tU) {
+       var aU = tU[UU *= 2];
+       return aU < uU || aU === uU && tU[UU + 1] < FU
```

#### 39. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14366-L14390` → after: `L559-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L559-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L559-L590) · [Before (L14366-L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14366-L14390)

```diff
-     function cV(UU) {
-       return "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || XV(UU)
-     }
-     class iV {
-       constructor(UU, oU) {
-         this._ns = new Map, this._prefixCount = 0, this._builder = UU, this._format = dV(oU), this._nFmt = new uV(this._format)
-       }
-       withNamespace() {
-         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-         for (const qU of oU) this._assignNamespace(qU);
-         return this
-       }
-       serialize(UU, oU) {
-         if (!(oU = oU ?? tV(UU))) throw new Error("can not find name for given object");
-         const yU = LV(oU);
-         yU.ns && this._assignNamespace(yU.ns, "xmlns"), this._gatherNamespaces(UU, new WeakSet);
- ... (9 more removed lines; see GitHub link above)
+     function dU(UU, AU, oU) {
+       var WU = (AU - UU + 1) / 6 | 0,
+         KU = UU + WU,
+         xU = AU - WU,
+         LU = UU + AU >> 1,
+         eU = LU - WU,
+         bU = LU + WU,
+         qU = KU,
+         CU = eU,
+         vU = LU,
+         iU = bU,
+         sU = xU,
+         GU = UU + 1,
+         PU = AU - 1,
+         hU = 0;
+       nU(qU, CU, oU) && (hU = qU, qU = CU, CU = hU), nU(iU, sU, oU) && (hU = iU, iU = sU, sU = hU), nU(qU, vU, oU) && (hU = qU, qU = vU, vU = hU), nU(CU, vU, oU) && (hU = CU, CU = vU, vU = hU), nU(qU, iU, oU) && (hU = qU, qU = iU, iU = hU), nU(vU, iU, oU) && (hU = vU, vU = iU, iU … [truncated]
+ ... (16 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14392-L14402` → after: `L592-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L592-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L592-L640) · [Before (L14392-L14402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14392-L14402)

```diff
-         const qU = tV(oU);
-         if (!qU) return;
-         const RU = LV(qU),
-           DU = this._getPrefix(RU),
-           VU = IV(RU.name, DU);
-         UU.ele(null, VU), this._writeObjectContent(UU, oU, yU), this._builder.end()
-       }
-       _getPrefix(UU) {
-         if (UU.ns) {
-           const oU = this._ns.get(UU.ns.toLowerCase());
-           if ("xmlns" !== oU) return oU
+       pU(UU, GU - 1, EU, yU, oU), pU(AU, PU + 1, cU, zU, oU), GU - 2 - UU <= uU ? FU(UU, GU - 2, oU) : dU(UU, GU - 2, oU), AU - (PU + 2) <= uU ? FU(PU + 2, AU, oU) : dU(PU + 2, AU, oU), PU - GU <= uU ? FU(GU, PU, oU) : dU(GU, PU, oU)
+     }
+   },
+   41622: (UU, uU, FU) => {
+     UU.exports = {
+       init: function(UU) {
+         var uU = aU.nextPow2(UU);
+         NU.length < uU && (tU.free(NU), NU = tU.mallocInt32(uU));
+         dU.length < uU && (tU.free(dU), dU = tU.mallocInt32(uU));
+         AU.length < uU && (tU.free(AU), AU = tU.mallocInt32(uU));
+         oU.length < uU && (tU.free(oU), oU = tU.mallocInt32(uU));
+         WU.length < uU && (tU.free(WU), WU = tU.mallocInt32(uU));
+         KU.length < uU && (tU.free(KU), KU = tU.mallocInt32(uU));
+         var FU = 8 * uU;
+         xU.length < FU && (tU.free(xU), xU = tU.mallocDouble(FU))
+       },
+ ... (33 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14404-L14410` → after: `L642-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L642-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L642-L679) · [Before (L14404-L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14404-L14410)

```diff
-       }
-       _writeObjectContent(UU, oU, yU) {
-         const qU = vV(oU) ?? [],
-           RU = new Map;
-         for (const VU of qU) {
-           const UU = RU.get(VU.prop) ?? [];
-           UU.push(VU), RU.set(VU.prop, UU)
+       },
+       sweepComplete: function(UU, uU, FU, tU, aU, pU, nU, bU, qU, CU) {
+         for (var vU = 0, iU = 2 * UU, sU = UU - 1, GU = iU - 1, PU = FU; PU < tU; ++PU) {
+           var hU = pU[PU] + 1 << 1,
+             EU = iU * PU;
+           xU[vU++] = aU[EU + sU], xU[vU++] = -hU, xU[vU++] = aU[EU + GU], xU[vU++] = hU
+         }
+         for (PU = nU; PU < bU; ++PU) {
+           hU = CU[PU] + 1 << 1;
+           var yU = iU * PU;
+           xU[vU++] = qU[yU + sU], xU[vU++] = 1 | -hU, xU[vU++] = qU[yU + GU], xU[vU++] = 1 | hU
+         }
+         var cU = vU >>> 1;
+         gU(xU, cU);
+         var zU = 0,
+           JU = 0,
+ ... (22 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14412-L14436` → after: `L681-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L681-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L681-L720) · [Before (L14412-L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14412-L14436)

```diff
-         const DU = Object.keys(oU).sort(((UU, oU) => {
-           const yU = (RU.get(UU) ?? []).some((UU => "attr" === UU.kind));
-           return yU === (RU.get(oU) ?? []).some((UU => "attr" === UU.kind)) ? 0 : yU ? -1 : 1
-         }));
-         for (const VU of DU) {
-           const qU = oU[VU];
-           if (null === qU || void 0 === qU) continue;
-           const DU = RU.get(VU);
-           if (DU) {
-             if (DU.some((UU => !0 === UU.ignore || "none" === UU.kind))) continue;
-             for (const oU of DU) {
-               const yU = oU.name ?? oU.prop.toLowerCase();
-               if (yU) switch (oU.kind) {
-                 case "attr": {
-                   let RU = null;
-                   if ("number" === typeof qU && this._nFmt && (RU = this._nFmt.toString(qU)), oU.formatter) {
- ... (9 more removed lines; see GitHub link above)
+       },
+       scanBipartite: function(UU, uU, FU, tU, aU, nU, AU, oU, WU, KU, bU, qU) {
+         var CU = 0,
+           vU = 2 * UU,
+           iU = uU,
+           sU = uU + UU,
+           GU = 1,
+           PU = 1;
+         tU ? PU = pU : GU = pU;
+         for (var hU = aU; hU < nU; ++hU) {
+           var EU = hU + GU,
+             yU = vU * hU;
+           xU[CU++] = AU[yU + iU], xU[CU++] = -EU, xU[CU++] = AU[yU + sU], xU[CU++] = EU
+         }
+         for (hU = WU; hU < KU; ++hU) {
+           EU = hU + PU;
+ ... (24 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14440-L14455` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L724) · [Before (L14440-L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14440-L14455)

```diff
-           } else cV(qU) || (EV(qU) ? this._builder.text(qU) : this._writeObject(UU, qU, yU))
-         }
-       }
-       _gatherNamespaces(UU, oU) {
-         if (oU.has(UU)) return;
-         if (oU.add(UU), Array.isArray(UU)) {
-           for (const yU of UU) WV(yU) || this._gatherNamespaces(yU, oU);
-           return
-         }
-         const yU = tV(UU);
-         yU && this._assignNamespace(yU);
-         const qU = vV(UU) ?? [],
-           RU = new Map;
-         for (const VU of qU) {
-           const UU = RU.get(VU.prop) ?? [];
-           UU.push(VU), RU.set(VU.prop, UU)
+           } else LU(NU, dU, JU--, SU - GU)
```

#### 44. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14457-L14464` → after: `L726-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L726-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L726-L768) · [Before (L14457-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14457-L14464)

```diff
-         const DU = [];
-         for (const VU of Object.keys(UU)) {
-           const oU = UU[VU];
-           if (null === oU || void 0 === oU) continue;
-           const yU = RU.get(VU);
-           if (yU) {
-             if (yU.some((UU => !0 === UU.ignore || "none" === UU.kind))) continue;
-             for (const UU of yU) UU.name && this._assignNamespace(UU.name)
+       },
+       scanComplete: function(UU, uU, FU, tU, aU, nU, dU, AU, oU, WU, KU) {
+         for (var LU = 0, eU = 2 * UU, bU = uU, qU = uU + UU, CU = tU; CU < aU; ++CU) {
+           var vU = CU + pU,
+             iU = eU * CU;
+           xU[LU++] = nU[iU + bU], xU[LU++] = -vU, xU[LU++] = nU[iU + qU], xU[LU++] = vU
+         }
+         for (CU = AU; CU < oU; ++CU) {
+           vU = CU + 1;
+           var sU = eU * CU;
+           xU[LU++] = WU[sU + bU], xU[LU++] = -vU
+         }
+         var GU = LU >>> 1;
+         gU(xU, GU);
+         var PU = 0;
+         for (CU = 0; CU < GU; ++CU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14470-L14490` → after: `L772-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L772-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L772-L817) · [Before (L14470-L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14470-L14490)

```diff
-       _assignNamespace(UU, oU) {
-         const yU = LV(UU);
-         if (yU?.ns) {
-           const UU = yU.ns.toLowerCase();
-           this._ns.get(UU) || this._ns.set(UU, oU ?? this._buildNsPrefix(UU))
-         } else if ("xmlns" === oU) {
-           const UU = yU.name.toLowerCase();
-           this._ns.get(UU) || this._ns.set(UU, oU ?? this._buildNsPrefix(UU))
-         }
-       }
-       _buildNsPrefix(UU) {
-         let oU, yU = !1;
-         do {
-           oU = "ns" + this._prefixCount++;
-           for (const UU of Array.from(this._ns.values()))
-             if (UU === oU) {
- ... (5 more removed lines; see GitHub link above)
+     };
+     var tU = FU(41607),
+       aU = FU(41612),
+       gU = FU(41626),
+       pU = 1 << 28,
+       nU = 1024,
+       NU = tU.mallocInt32(nU),
+       dU = tU.mallocInt32(nU),
+       AU = tU.mallocInt32(nU),
+       oU = tU.mallocInt32(nU),
+       WU = tU.mallocInt32(nU),
+       KU = tU.mallocInt32(nU),
+       xU = tU.mallocDouble(8192);
+ 
+     function LU(UU, uU, FU, tU) {
+       var aU = uU[tU],
+ ... (30 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14493-L14501` → after: `L821-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L821-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L821-L843) · [Before (L14493-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14493-L14501)

```diff
-     class fV {}
-     var Uk;
-     fV.OpenTag = "<", fV.CloseTag = ">", fV.Slash = "/", fV.Question = "?", fV.Quote = '"', fV.Equal = "=", fV.Space = " ", fV.Semicolon = ":", fV.Dec = "<?xml", fV.Xml = "xml", fV.Xmlns = "xmlns", fV.Xsi = "xsi", fV.VersionKeyword = "version", fV.EncodingKeyword = "encoding", fV … [truncated]
-       function(UU) {
-         UU[UU.Declaration = 0] = "Declaration", UU[UU.Tag = 1] = "Tag", UU[UU.Attribute = 2] = "Attribute", UU[UU.Text = 3] = "Text"
-       }(Uk || (Uk = {}));
-     class yk {
-       constructor(UU) {
-         this._ctxStack = [], this._d = 0, this._w = UU
+   },
+   41571: (UU, uU, FU) => {
+     UU.exports = function() {
+       var UU = this;
+       this.components = {}, this.comps = this.components;
+       var uU = this.components,
+         FU = 1,
+         aU = {},
+         gU = [],
+         pU = [],
+         nU = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+         };
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14503-L14504` → after: `L845-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L845-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L845-L847) · [Before (L14503-L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14503-L14504)

```diff
-       dec(UU, oU, yU) {
-         return this._w.write(fV.Dec), this._writeAttStr(fV.VersionKeyword, UU), oU && this._writeAttStr(fV.EncodingKeyword, oU), void 0 !== yU && this._writeAttStr(fV.StandaloneKeyword, yU ? "yes" : "no"), this._w.write(fV.Question, fV.CloseTag), this
+ 
+       function dU() {
+         nU.timeout || (nU.timeout = !0, setTimeout(AU, 1))
```

#### 48. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14506-L14523` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L849-L851) · [Before (L14506-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14506-L14523)

```diff
-       att(UU, oU, yU) {
-         const qU = this._peekContext();
-         if (!qU) throw new Error("att() without open element");
-         if (qU.closed) throw new Error(`att() after start tag closed for <${qU.name}>`);
-         if (this._isXmlnsDecl(UU, oU)) {
-           if (oU === fV.Xmlns) qU.defaultNs = yU, this._registerNamespace(qU, "", yU), this._writeAttStr(fV.Xmlns, yU);
-           else if (UU) this._registerNamespace(qU, oU, yU), this._writeAttStr(`${UU}:${oU}`, yU);
-           else {
-             const UU = oU.slice(6);
-             this._registerNamespace(qU, UU, yU), this._writeAttStr(oU, yU)
-           }
-           return qU.lastToken = Uk.Attribute, this
-         }
-         let RU = oU;
-         if (UU) {
-           RU = `${this._ensurePrefixDeclared(qU,UU)}:${oU}`
- ... (2 more removed lines; see GitHub link above)
+ 
+       function AU() {
+         nU.timeout = !1, oU()
```

#### 49. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14525-L14530` → after: `L853-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L853-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L853-L962) · [Before (L14525-L14530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14525-L14530)

```diff
-       ele(UU, oU) {
-         const yU = this._peekContext();
-         yU && this._closeOpenTagIfNeeded(yU);
-         let qU = oU;
-         if (UU) {
-           qU = `${this._lookupPrefix(UU)??UU}:${oU}`
+ 
+       function oU() {
+         nU.multiComps.length && function(UU) {
+           for (var uU = 0; uU < UU.length; uU++) {
+             var {
+               entID: FU,
+               data: tU
+             } = UU[uU], aU = tU.hash[FU];
+             if (aU) {
+               for (var gU = 0; gU < aU.length; gU++) aU[gU] || (aU.splice(gU, 1), gU--);
+               0 === aU.length && (tU.remove(FU), nU.removals.push(tU))
+             }
+           }
+           UU.length = 0
+         }(nU.multiComps), nU.removals.length && function(UU) {
+           for (var uU = 0; uU < UU.length; uU++) {
+ ... (94 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14532-L14590` → after: `L964-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L964-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L964-L971) · [Before (L14532-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14532-L14590)

```diff
-         return this._pushContext(qU, ++this._d), this._w.write(fV.OpenTag, qU), this
-       }
-       text(UU) {
-         const oU = this._peekContext();
-         if (!oU) throw new Error("text() without open element");
-         return this._closeOpenTagIfNeeded(oU), oU.lastToken = Uk.Text, this._w.write(this._escText(UU)), this
-       }
-       end() {
-         const UU = this._popContext();
-         return UU && (this._d--, UU.closed ? this._w.write(fV.OpenTag, fV.Slash, UU.name, fV.CloseTag) : this._w.write(fV.Slash, fV.CloseTag)), this
-       }
-       _pushContext(UU, oU) {
-         const yU = new yk.Context(UU, oU);
-         return this._ctxStack.push(yU), yU
-       }
-       _popContext() {
- ... (43 more removed lines; see GitHub link above)
+         return UU
+       }, this.render = function(FU) {
+         oU();
+         for (var tU = 0; tU < pU.length; tU++) {
+           var gU = pU[tU],
+             nU = uU[gU],
+             NU = aU[gU];
+           nU.Py(FU, NU.list), oU()
```

#### 51. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14593-L14601` → after: `L990-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L990-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L990-L1001) · [Before (L14593-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14593-L14601)

```diff
-       _ensurePrefixDeclared(UU, oU) {
-         const yU = this._lookupPrefix(oU);
-         if (yU) return yU;
-         if (UU.closed) throw new Error(`can not declare namespace after start tag closed for <${UU.name}>`);
-         const qU = this._allocPrefix(UU);
-         return this._writeAttStr(`${fV.Xmlns}:${qU}`, oU), this._registerNamespace(UU, qU, oU), qU
-       }
-       _closeOpenTagIfNeeded(UU) {
-         UU.closed || (this._w.write(fV.CloseTag), UU.closed = !0)
+     };
+     var tU = FU(41579)
+   },
+   41579: UU => {
+     function uU(UU, uU) {
+       var FU = UU._map[uU];
+       if (delete UU.hash[uU], delete UU._map[uU], FU === UU.list.length - 1) UU.list.pop(), UU._idList.pop();
+       else {
+         var tU = UU.list.pop();
+         UU.list[FU] = tU;
+         var aU = UU._idList.pop();
+         UU._idList[FU] = aU, UU._map[aU] = FU
```

#### 52. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14604-L14609` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1004) · [Before (L14604-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14604-L14609)

```diff
-     yk.Context = class {
-       constructor(UU, oU) {
-         this.name = "", this.closed = !1, this.lastToken = null, this.ns2prefix = new Map, this.prefix2ns = new Map, this.defaultNs = null, this.name = UU, this.depth = oU
-       }
-     };
-     class qk {
+     UU.exports = class {
```

#### 53. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14611-L14620` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1006) · [Before (L14611-L14620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14611-L14620)

```diff
-         this.count = 0, this._chunks = []
-       }
-       write() {
-         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-         if (0 === oU.length) return this;
-         const qU = oU.join("");
-         return this._chunks.push(qU), this.count += qU.length, this
-       }
-       toString() {
-         return this._chunks.join("")
+         this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
```

#### 54. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14622-L14623` → after: `L1008-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1008-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1008-L1012) · [Before (L14622-L14623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14622-L14623)

```diff
-       clear() {
-         this._chunks = [], this.count = 0
+       add(UU, uU) {
+         if ("number" === typeof this._map[UU]) {
+           var FU = this._map[UU];
+           this.hash[UU] = uU, this.list[FU] = uU, this._idList[FU] = UU
+         } else this._map[UU] = this.list.length, this.hash[UU] = uU, this.list.push(uU), this._idList.push(UU)
```

#### 55. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14625-L14629` → after: `L1014-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1014-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1014-L1016) · [Before (L14625-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14625-L14629)

```diff
-     }
-     class Rk {
-       constructor(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this._sink = UU, this._opts = oU, this.count = 0, this._encoder = new TextEncoder, this._pending = "", this._pendingChars = 0
+       remove(UU) {
+         var uU = this._map[UU];
+         this.hash[UU] = null, this.list[uU] = null, this._pendingRemovals.push(UU)
```

#### 56. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14631-L14638` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1018-L1019) · [Before (L14631-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14631-L14638)

```diff
-       write() {
-         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
-         if (0 === oU.length) return this;
-         const qU = oU.join("");
-         if (0 === qU.length) return this;
-         this._pending += qU, this._pendingChars += qU.length;
-         const RU = this._opts.flushChars ?? 65536;
-         return this._pendingChars >= RU && this.flush(), this
+       dispose() {
+         this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
```

#### 57. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14641-L14649` → after: `L1022-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1022-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1022-L1026) · [Before (L14641-L14649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14641-L14649)

```diff
-         if (0 === this._pendingChars) return this;
-         const UU = this._encoder.encode(this._pending);
-         return this._sink.push(UU), this.count += UU.length, this._pending = "", this._pendingChars = 0, this
-       }
-       finish() {
-         this.flush(), this._sink.push(new Uint8Array(0), !0)
-       }
-       clear() {
-         this._pending = "", this._pendingChars = 0, this.count = 0
+         for (var UU = 0; UU < this._pendingRemovals.length; UU++) {
+           var FU = this._pendingRemovals[UU];
+           null === this.hash[FU] && uU(this, FU)
+         }
+         this._pendingRemovals.length = 0
```

#### 58. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14652-L14678` → after: `L1029-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1029-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1029-L1072) · [Before (L14652-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14652-L14678)

```diff
-     const Dk = "http://schemas.microsoft.com/3dmanufacturing/core/2015/02",
-       Vk = "http://schemas.microsoft.com/3dmanufacturing/trianglesets/2021/07";
-     var kk, Mk;
-     ! function(UU) {
-       UU.micron = "micron", UU.millimeter = "millimeter", UU.centimeter = "centimeter", UU.inch = "inch", UU.foot = "foot", UU.meter = "meter"
-     }(kk || (kk = {})),
-     function(UU) {
-       UU.model = "model", UU.solidsupport = "solidsupport", UU.support = "support", UU.surface = "surface", UU.other = "other"
-     }(Mk || (Mk = {}));
-     const Zk = "http://schemas.openxmlformats.org/package/2006/content-types",
-       nk = "http://schemas.openxmlformats.org/package/2006/relationships";
-     var Tk;
-     ! function(UU) {
-       UU.Relationships = "application/vnd.openxmlformats-package.relationships+xml", UU.Model = "application/vnd.ms-package.3dmanufacturing-3dmodel+xml", UU.Materials = "application/vnd.ms-package.3dmanufacturing-material+xml", UU.Colors = "application/vnd.ms-package.3dmanufactur … [truncated]
-     }(Tk || (Tk = {}));
-     const hk = "_rels/",
- ... (11 more removed lines; see GitHub link above)
+   },
+   41390: (UU, uU, FU) => {
+     UU = FU.nmd(UU);
+     var tU = "__lodash_hash_undefined__",
+       aU = 9007199254740991,
+       gU = "[object Arguments]",
+       pU = "[object Boolean]",
+       nU = "[object Date]",
+       NU = "[object Function]",
+       dU = "[object GeneratorFunction]",
+       AU = "[object Map]",
+       oU = "[object Number]",
+       WU = "[object Object]",
+       KU = "[object Promise]",
+       xU = "[object RegExp]",
+       LU = "[object Set]",
+ ... (28 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14680-L14883` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1074-L1076) · [Before (L14680-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14680-L14883)

```diff
-     wk.ThreeDimModel = "http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel", wk.Thumbnail = "http://schemas.openxmlformats.org/package/2006/relationships/metadata/thumbnail", wk.PrintTicket = "http://schemas.microsoft.com/3dmanufacturing/2013/01/printticket", wk.MustPre … [truncated]
-     let Kk = (() => {
-         let UU, oU, yU = [bV({
-             ns: Zk,
-             name: "Types"
-           })],
-           qU = [];
-         oU = class {
-           constructor() {
-             this.items = []
-           }
-         };
-         return (0, OU.m)(oU, "ThreeMfContentTypes"), (() => {
-           const RU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           (0, OU.g)(null, UU = {
-             value: oU
- ... (188 more removed lines; see GitHub link above)
+ 
+     function RU(UU, uU) {
+       return UU.add(uU), UU
```

#### 60. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14885-L14893` → after: `L1078-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1078-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1078-L1104) · [Before (L14885-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14885-L14893)

```diff
-     class rk {
-       static Zero() {
-         return new rk([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0])
-       }
-       constructor(UU) {
-         this.values = UU
-       }
-       toString() {
-         return this.values.join(" ")
+ 
+     function fU(UU, uU, FU, tU) {
+       var aU = -1,
+         gU = UU ? UU.length : 0;
+       for (tU && gU && (FU = UU[++aU]); ++aU < gU;) FU = uU(FU, UU[aU], aU, UU);
+       return FU
+     }
+ 
+     function lU(UU) {
+       var uU = !1;
+       if (null != UU && "function" != typeof UU.toString) try {
+         uU = !!(UU + "")
+       } catch (FU) {}
+       return uU
+     }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14896-L14898` → after: `L1107-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1107-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1107-L1156) · [Before (L14896-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14896-L14898)

```diff
-     class ak {
-       constructor(UU) {
-         this.o = UU, this._f = new uV(UU)
+ 
+     function HU(UU) {
+       var uU = -1,
+         FU = Array(UU.size);
+       return UU.forEach((function(UU) {
+         FU[++uU] = UU
+       })), FU
+     }
+     var mU = Array.prototype,
+       wU = Function.prototype,
+       YU = Object.prototype,
+       VU = IU["__core-js_shared__"],
+       DU = function() {
+         var UU = /[^.]+$/.exec(VU && VU.keys && VU.keys.IE_PROTO || "");
+         return UU ? "Symbol(src)_1." + UU : ""
+       }(),
+ ... (34 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14900-L14901` → after: `L1158-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1158-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1158-L1165) · [Before (L14900-L14901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14900-L14901)

```diff
-       toString(UU) {
-         return UU.values.map((UU => this._f.toString(UU))).join(" ")
+     }
+ 
+     function cu(UU) {
+       var uU = -1,
+         FU = UU ? UU.length : 0;
+       for (this.clear(); ++uU < FU;) {
+         var tU = UU[uU];
+         this.set(tU[0], tU[1])
```

#### 63. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14904-L15871` → after: `L1168-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1168-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1168-L1174) · [Before (L14904-L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L14904-L15871)

```diff
-     let Ok = (() => {
-         let UU, oU, yU, qU, RU, DU = [bV({
-             ns: Dk,
-             name: "model"
-           })],
-           VU = [],
-           kU = [],
-           MU = [],
-           ZU = [],
-           nU = [],
-           TU = [],
-           hU = [];
-         oU = class {
-           constructor() {
-             this.unit = (0, OU.j)(this, kU, kk.millimeter), this.requiredextensions = ((0, OU.j)(this, MU), (0, OU.j)(this, ZU, void 0)), this.recommendedextensions = ((0, OU.j)(this, nU), (0, OU.j)(this, TU, void 0)), this.metadata = (0, OU.j)(this, hU)
-           }
- ... (952 more removed lines; see GitHub link above)
+ 
+     function zu(UU) {
+       var uU = -1,
+         FU = UU ? UU.length : 0;
+       for (this.clear(); ++uU < FU;) {
+         var tU = UU[uU];
+         this.set(tU[0], tU[1])
```

#### 64. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15873-L15874` → after: `L1176-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1176-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1176-L1297) · [Before (L15873-L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15873-L15874)

```diff
-       withName(UU) {
-         return this._object.name = UU, this
+     }
+ 
+     function Ju(UU) {
+       this.__data__ = new cu(UU)
+     }
+ 
+     function Su(UU, uU) {
+       var FU = Hu(UU) || function(UU) {
+           return function(UU) {
+             return function(UU) {
+               return !!UU && "object" == typeof UU
+             }(UU) && mu(UU)
+           }(UU) && uu.call(UU, "callee") && (!du.call(UU, "callee") || Fu.call(UU) == gU)
+         }(UU) ? function(UU, uU) {
+           for (var FU = -1, tU = Array(UU); ++FU < UU;) tU[FU] = uU(FU);
+           return tU
+ ... (106 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15876-L15877` → after: `L1299-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1299-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1299-L1333) · [Before (L15876-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15876-L15877)

```diff
-       withThumbnail(UU) {
-         return this._object.thumbnail = UU, this
+       qU || (qU = new Ju);
+       var IU = qU.get(UU);
+       if (IU) return IU;
+       if (qU.set(UU, SU), !ZU) var kU = FU ? function(UU) {
+         return function(UU, uU, FU) {
+           var tU = uU(UU);
+           return Hu(UU) ? tU : function(UU, uU) {
+             for (var FU = -1, tU = uU.length, aU = UU.length; ++FU < tU;) UU[aU + FU] = uU[FU];
+             return UU
+           }(tU, FU(UU))
+         }(UU, Du, Xu)
+       }(UU) : Du(UU);
+       return function(UU, uU) {
+         for (var FU = -1, tU = UU ? UU.length : 0; ++FU < tU && !1 !== uU(UU[FU], FU, UU););
+       }(kU || UU, (function(aU, gU) {
+         kU && (aU = UU[gU = aU]), Zu(SU, gU, Qu(aU, uU, FU, tU, gU, UU, qU))
+ ... (19 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15879-L15881` → after: `L1335-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1335-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1335-L1438) · [Before (L15879-L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15879-L15881)

```diff
-       withProperty(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return this._object.pid = UU, this._object.id = oU, this
+       return FU
+     }
+ 
+     function Bu(UU, uU) {
+       var FU = UU.__data__;
+       return function(UU) {
+         var uU = typeof UU;
+         return "string" == uU || "number" == uU || "symbol" == uU || "boolean" == uU ? "__proto__" !== UU : null === UU
+       }(uU) ? FU["string" == typeof uU ? "string" : "hash"] : FU.map
+     }
+ 
+     function Mu(UU, uU) {
+       var FU = function(UU, uU) {
+         return null == UU ? void 0 : UU[uU]
+       }(UU, uU);
+       return ru(FU) ? FU : void 0
+ ... (88 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15883-L15884` → after: `L1440-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1440-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1440-L1459) · [Before (L15883-L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15883-L15884)

```diff
-       build() {
-         return this._object
+       return ""
+     }
+ 
+     function Tu(UU, uU) {
+       return UU === uU || UU !== UU && uU !== uU
+     }(xu && Ru(new xu(new ArrayBuffer(1))) != vU || Lu && Ru(new Lu) != AU || eu && Ru(eu.resolve()) != KU || bu && Ru(new bu) != LU || qu && Ru(new qu) != qU) && (Ru = function(UU) {
+       var uU = Fu.call(UU),
+         FU = uU == WU ? UU.constructor : void 0,
+         tU = FU ? Ou(FU) : void 0;
+       if (tU) switch (tU) {
+         case vu:
+           return vU;
+         case iu:
+           return AU;
+         case su:
+           return KU;
+ ... (4 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15886-L15887` → after: `L1461-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1461-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1461-L1506) · [Before (L15886-L15887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15886-L15887)

```diff
-       reset(UU, oU) {
-         this._object = new Qk(UU, oU)
+       return uU
+     });
+     var Hu = Array.isArray;
+ 
+     function mu(UU) {
+       return null != UU && function(UU) {
+         return "number" == typeof UU && UU > -1 && UU % 1 == 0 && UU <= aU
+       }(UU.length) && !Yu(UU)
+     }
+     var wu = Wu || function() {
+       return !1
+     };
+ 
+     function Yu(UU) {
+       var uU = Vu(UU) ? Fu.call(UU) : "";
+       return uU == NU || uU == dU
+ ... (30 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15890-L15892` → after: `L1510-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1510-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1510-L1515) · [Before (L15890-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15890-L15892)

```diff
-     class jk extends Bk {
-       constructor(UU) {
-         super(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.model), this._object.content = new zk
+     UU.exports = function(UU, FU, tU, aU) {
+       var gU = uU(FU, tU, aU);
+       if (gU === 1 / 0) UU = null;
+       else {
+         UU = UU || [];
+         for (var pU = 0; pU < FU.length; pU++) UU[pU] = FU[pU] + tU[pU] * gU
```

#### 70. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15894-L15895` → after: `L1517-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1517-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1517-L1526) · [Before (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15894-L15895)

```diff
-       withComponent(UU, oU) {
-         return this._object.content.component.push(new vk(UU, oU)), this
+       return UU
+     }, UU.exports.distance = uU
+   },
+   41041: (UU, uU, FU) => {
+     var tU = FU(41044);
+ 
+     function aU(UU) {
+       for (var uU, FU, aU = 0, gU = UU.length, pU = 0; pU < UU.length;) {
+         for (uU = UU[pU], FU = 0; pU < gU && UU[pU] === uU;) ++pU, ++FU;
+         aU += tU.log2(FU) / 7 | 0, aU += tU.log2(uU >>> 0) / 7 | 0, aU += 2
```

#### 71. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15898-L15900` → after: `L1530-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1530-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1530-L1538) · [Before (L15898-L15900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15898-L15900)

```diff
-     class Sk extends Bk {
-       constructor(UU) {
-         super(UU, Mk.model)
+     uU.size = aU, uU.encode = function(UU, uU) {
+       uU || (uU = new Uint8Array(aU(UU)));
+       for (var FU, tU, gU = 0, pU = uU.length, nU = 0; nU < UU.length;) {
+         for (FU = UU[nU], tU = 0; nU < UU.length && UU[nU] === FU;) ++nU, ++tU;
+         for (; gU < pU && tU >= 128;) uU[gU++] = 128 + (127 & tU), tU >>>= 7;
+         if (gU >= pU) throw new Error("RLE buffer overflow");
+         for (uU[gU++] = tU, FU >>>= 0; gU < pU && FU >= 128;) uU[gU++] = 128 + (127 & FU), FU >>>= 7;
+         if (gU >= pU) throw new Error("RLE buffer overflow");
+         uU[gU++] = FU
```

#### 72. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15902-L15903` → after: `L1540-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1540-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1540-L1548) · [Before (L15902-L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15902-L15903)

```diff
-       withPostProcessHandlers(UU, oU) {
-         return this._vh = UU, this._th = oU, this
+       return uU
+     }, uU.decode = function(UU, uU) {
+       for (var FU, tU, aU, gU, pU = uU.length, nU = UU.length, NU = 0, dU = 0; dU < nU;) {
+         for (FU = 0, tU = 0; dU < nU && UU[dU] >= 128;) FU += (127 & UU[dU++]) << tU, tU += 7;
+         if (FU += UU[dU++] << tU, dU >= nU) throw new Error("RLE buffer underrun");
+         if (NU + FU > pU) throw new Error("Chunk buffer overflow");
+         for (aU = 0, tU = 0; dU < nU && UU[dU] >= 128;) aU += (127 & UU[dU++]) << tU, tU += 7;
+         if (dU >= nU) throw new Error("RLE buffer underrun");
+         for (aU += UU[dU++] << tU, gU = 0; gU < FU; ++gU) uU[NU++] = aU
```

#### 73. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15905-L15906` → after: `L1550-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1550-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1550-L1624) · [Before (L15905-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15905-L15906)

```diff
-       withData(UU) {
-         return this._object.content = this._buildMesh(UU), this
+       return uU
+     }
+   },
+   41044: (UU, uU) => {
+     function FU(UU) {
+       var uU = 32;
+       return (UU &= -UU) && uU--, 65535 & UU && (uU -= 16), 16711935 & UU && (uU -= 8), 252645135 & UU && (uU -= 4), 858993459 & UU && (uU -= 2), 1431655765 & UU && (uU -= 1), uU
+     }
+     uU.INT_BITS = 32, uU.INT_MAX = 2147483647, uU.INT_MIN = -1 << 31, uU.sign = function(UU) {
+       return (UU > 0) - (UU < 0)
+     }, uU.abs = function(UU) {
+       var uU = UU >> 31;
+       return (UU ^ uU) - uU
+     }, uU.min = function(UU, uU) {
+       return uU ^ (UU ^ uU) & -(UU < uU)
+     }, uU.max = function(UU, uU) {
+ ... (59 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15908-L15909` → after: `L1626-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1626-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1626-L1628) · [Before (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15908-L15909)

```diff
-       withMaterial(UU, oU) {
-         return this._object.pid = UU, this._object.pindex = oU, this
+       static GetNearPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
```

#### 75. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15911-L15914` → after: `L1630-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1630-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1630-L1632) · [Before (L15911-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15911-L15914)

```diff
-       _buildMesh(UU) {
-         const oU = this._buildVertices(UU.positions),
-           yU = this._buildTriangle(UU.indices);
-         return new Ak(oU, yU)
+       static GetFarPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
```

#### 76. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15916-L15926` → after: `L1634-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1634-L1636) · [Before (L15916-L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15916-L15926)

```diff
-       _buildVertices(UU) {
-         const oU = new Hk;
-         if (UU)
-           for (let yU = 0; yU < UU.length;) {
-             const qU = UU[yU++],
-               RU = UU[yU++],
-               DU = UU[yU++];
-             let VU = new bk(qU, RU, DU);
-             this._vh && (VU = this._vh(VU)), oU.vertex.push(VU)
-           }
-         return oU
+       static GetLeftPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
```

#### 77. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15928-L15938` → after: `L1638-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1638-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1638-L1640) · [Before (L15928-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15928-L15938)

```diff
-       _buildTriangle(UU) {
-         const oU = new xk;
-         if (UU)
-           for (let yU = 0; yU < UU.length;) {
-             const qU = UU[yU++],
-               RU = UU[yU++],
-               DU = UU[yU++];
-             let VU = new Nk(qU, RU, DU);
-             this._th && (VU = this._th(VU)), oU.triangle.push(VU)
-           }
-         return oU
+       static GetRightPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
```

#### 78. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15940-L15943` → after: `L1642-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1642-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1642-L1644) · [Before (L15940-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15940-L15943)

```diff
-     }
-     class dk {
-       constructor(UU) {
-         this._m = new tk(UU)
+       static GetTopPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
```

#### 79. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15945-L15948` → after: `L1646-L1648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1646-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1646-L1648) · [Before (L15945-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15945-L15948)

```diff
-       withColor(UU, oU) {
-         this._m.base = this._m.base ?? [];
-         let yU = this._m.base.find((oU => oU.name.toLowerCase() === UU.toLowerCase()));
-         return yU ? (yU.displaycolor = this._rgbaToHex(oU), this) : (yU = new gk(UU, this._rgbaToHex(oU)), this._m.base.push(yU), this)
+       static GetBottomPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
```

#### 80. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15950-L15951` → after: `L1650-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1650-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1650-L1651) · [Before (L15950-L15951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15950-L15951)

```diff
-       build() {
-         return this._m
+       static GetPlanesToRef(UU, uU) {
+         aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
```

#### 81. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15953-L15961` → after: `L1653-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1653-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1653-L1656) · [Before (L15953-L15961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15953-L15961)

```diff
-       _rgbaToHex(UU) {
-         const oU = UU => Math.round(Math.min(255, Math.max(0, 255 * Math.pow(UU, 1 / 2.2)))),
-           yU = oU(UU.r).toString(16).padStart(2, "0").toUpperCase(),
-           qU = oU(UU.g).toString(16).padStart(2, "0").toUpperCase(),
-           RU = oU(UU.b).toString(16).padStart(2, "0").toUpperCase();
-         if ("number" === typeof UU.a) {
-           return `#${yU}${qU}${RU}${Math.round(Math.min(255,Math.max(0,255*UU.a))).toString(16).padStart(2,"0").toUpperCase()}`
-         }
-         return `#${yU}${qU}${RU}`
+       static IsPointInFrustum(UU, uU) {
+         for (let FU = 0; FU < 6; FU++)
+           if (uU[FU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 82. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15965-L15969` → after: `L1666-L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1666-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1666-L1667) · [Before (L15965-L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15965-L15969)

```diff
-       constructor() {
-         this._model = new Ok, this._objects = new Map
-       }
-       withMetaData(UU, oU, yU, qU) {
-         return this._model.metadata || (this._model.metadata = new Array), this._model.metadata.push(new Jk(UU, oU, yU, qU)), this
+       constructor(UU, uU, FU, aU) {
+         this.normal = new tU.p(UU, uU, FU), this.d = aU
```

#### 83. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15971-L15972` → after: `L1669-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1669-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1669-L1670) · [Before (L15971-L15972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15971-L15972)

```diff
-       withMaterial(UU) {
-         return UU instanceof dk && (UU = UU.build()), UU && (this._model.resources = this._model.resources ?? new Yk, this._model.resources.basematerials = this._model.resources.basematerials ?? [], this._model.resources.basematerials.push(UU)), this
+       opU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 84. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15974-L15975` → after: `L1672-L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1672-L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1672-L1673) · [Before (L15974-L15975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15974-L15975)

```diff
-       withMesh(UU) {
-         return UU instanceof Sk && (UU = UU.build()), this._model.resources = this._model.resources ?? new Yk, this._model.resources.object.push(UU), this
+       clone() {
+         return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 85. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15977-L15978` → after: `L1675-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1675-L1676) · [Before (L15977-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15977-L15978)

```diff
-       withComponents(UU) {
-         return UU instanceof jk && (UU = UU.build()), this._model.resources = this._model.resources ?? new Yk, this._model.resources.object.push(UU), this
+       getClassName() {
+         return "Plane"
```

#### 86. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15980-L15981` → after: `L1678-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1678-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1678-L1680) · [Before (L15980-L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15980-L15981)

```diff
-       withBuild(UU, oU, yU) {
-         return this._model.build = this._model.build ?? new Lk, this._model.build.item?.push(new Ik(UU, oU, yU)), this
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 87. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15983-L15984` → after: `L1682-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1682-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1682-L1685) · [Before (L15983-L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15983-L15984)

```diff
-       withUnit(UU) {
-         return this._model.unit = UU, this
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let uU = 0;
+         return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
```

#### 88. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15986-L15987` → after: `L1687-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1687-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1687-L1699) · [Before (L15986-L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15986-L15987)

```diff
-       reset() {
-         return this._model = new Ok, this._objects = new Map, this
+       transform(UU) {
+         const uU = aU._TmpMatrix;
+         UU.invertToRef(uU);
+         const FU = uU.m,
+           tU = this.normal.x,
+           gU = this.normal.y,
+           pU = this.normal.z,
+           nU = this.d,
+           NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
+           dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
+           AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
+           oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
+         return new aU(NU, dU, AU, oU)
```

#### 89. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15989-L15992` → after: `L1701-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1701-L1702) · [Before (L15989-L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15989-L15992)

```diff
-       build() {
-         if (!this._model.resources?.object?.length) throw new Error("Invalid state: resources MUST be defined ");
-         if (!this._model.build?.item?.length) throw new Error("Invalid state: Build MUST be defined ");
-         return this._model
+       dotCoordinate(UU) {
+         return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
```

#### 90. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15994-L16000` → after: `L1704-L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1704-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1704-L1716) · [Before (L15994-L16000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L15994-L16000)

```diff
-     }
-     uk.KnownMetaSet = new Set(Ok.KnownMeta.map((UU => UU.toLowerCase())));
-     class Xk {
-       withContentType(UU) {
-         this._cts || (this._cts = new Kk);
-         const oU = this._cts.items;
-         return oU.some((oU => oU.ext === UU.ext && oU.ct === UU.ct)) || oU.push(UU), this
+       copyFromPoints(UU, uU, FU) {
+         const tU = uU.x - UU.x,
+           aU = uU.y - UU.y,
+           gU = uU.z - UU.z,
+           pU = FU.x - UU.x,
+           nU = FU.y - UU.y,
+           NU = FU.z - UU.z,
+           dU = aU * NU - gU * nU,
+           AU = gU * pU - tU * NU,
+           oU = tU * nU - aU * pU,
+           WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
+         let KU;
+         return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 91. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16002-L16005` → after: `L1718-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1718-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1718-L1719) · [Before (L16002-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16002-L16005)

```diff
-       withRelationship(UU) {
-         this._rs || (this._rs = new ek);
-         const oU = this._rs.items;
-         return oU.some((oU => oU.id === UU.id)) || oU.push(UU), this.withContentType(new Fk("rels", Tk.Relationships)), this
+       isFrontFacingTo(UU, uU) {
+         return tU.p.Dot(this.normal, UU) <= uU
```

#### 92. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16007-L16008` → after: `L1721-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1721-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1721-L1722) · [Before (L16007-L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16007-L16008)

```diff
-       withModel(UU) {
-         return UU instanceof uk && (UU = UU.build()), this._m = UU, this.withContentType(new Fk("model", Tk.Model)), this
+       signedDistanceTo(UU) {
+         return tU.p.Dot(UU, this.normal) + this.d
```

#### 93. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16010-L16017` → after: `L1724-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1724-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1724-L1725) · [Before (L16010-L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16010-L16017)

```diff
-       build() {
-         if (!this._m) throw new Error("Invalid state: you Must provide at least a model.");
-         const UU = `${Pk}${pk}`;
-         if (!this._rs) {
-           const oU = `/${UU}`;
-           this.withRelationship(new lk("rel0", wk.ThreeDimModel, oU))
-         }
-         return new sk(this._cts, this._rs, this._m)
+       static FromArray(UU) {
+         return new aU(UU[0], UU[1], UU[2], UU[3])
```

#### 94. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16019-L16022` → after: `L1727-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1727-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1727-L1729) · [Before (L16019-L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16019-L16022)

```diff
-     }
-     class Ek {
-       constructor(UU) {
-         this._o = UU
+       static FromPoints(UU, uU, FU) {
+         const tU = new aU(0, 0, 0, 0);
+         return tU.copyFromPoints(UU, uU, FU), tU
```

#### 95. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16024-L16025` → after: `L1731-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1731-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1731-L1733) · [Before (L16024-L16025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16024-L16025)

```diff
-       get options() {
-         return this._o
+       static FromPositionAndNormal(UU, uU) {
+         const FU = new aU(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(UU, uU, FU)
```

#### 96. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16027-L16051` → after: `L1735-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1735-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1735-L1736) · [Before (L16027-L16051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16027-L16051)

```diff
-       async serializeAsync(UU) {
-         const oU = await this.ensureZipLibReadyAsync();
-         if (!oU) return;
-         const yU = oU.Zip,
-           qU = oU.ZipDeflate;
-         if (!yU || !qU) throw new Error("fflate Zip / ZipDeflate not available");
-         const RU = function(UU, oU, yU) {
-           const RU = new qU(oU, {
-             level: 6
-           });
-           UU.add(RU);
-           const DU = function(UU) {
-               return {
-                 push: (oU, yU) => UU.push(oU, yU)
-               }
-             }(RU),
- ... (9 more removed lines; see GitHub link above)
+       static FromPositionAndNormalToRef(UU, uU, FU) {
+         return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
```

#### 97. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16053-L16058` → after: `L1738-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1738-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1738-L1740) · [Before (L16053-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16053-L16058)

```diff
-       toDocument() {
-         const UU = (new uk).withUnit(this._o?.unit ?? kk.millimeter);
-         if (this.options.metadata)
-           for (const RU in this.options.metadata) UU.withMetaData(RU, this.options.metadata[RU]);
-         for (var oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
-         return (new Xk).withModel(this.toModel(UU, ...yU)).build()
+       static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
+         const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
+         return tU.p.Dot(FU, uU) + aU
```

#### 98. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16062-L16072` → after: `L1763-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1763-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1763-L1764) · [Before (L16062-L16072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16062-L16072)

```diff
-       static async SerializeToMemoryAsync(UU) {
-         const oU = new Array;
-         let yU = 0;
-         for (var qU = arguments.length, RU = new Array(qU > 1 ? qU - 1 : 0), DU = 1; DU < qU; DU++) RU[DU - 1] = arguments[DU];
-         if (await UU.serializeAsync((function(UU, qU, RU) {
-             oU.push(qU), yU += qU.length
-           }), ...RU), !yU) return;
-         const VU = new Uint8Array(yU);
-         let kU = 0;
-         for (const MU of oU) VU.set(MU, kU), kU += MU.length;
-         return VU
+       constructor(UU, uU, FU, tU) {
+         this.x = UU, this.y = uU, this.width = FU, this.height = tU
```

#### 99. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16074-L16082` → after: `L1766-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1766-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1766-L1767) · [Before (L16074-L16082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16074-L16082)

```diff
-     }
-     class ck {}
-     ck.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class ik {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = UU, this._to = oU, this._step = yU, this._i = UU
+       toGlobal(UU, uU) {
+         return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
```

#### 100. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16084-L16087` → after: `L1769-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1769-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1769-L1770) · [Before (L16084-L16087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16084-L16087)

```diff
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const UU = this._i;
-         return this._i += this._step, UU
+       toGlobalToRef(UU, uU, FU) {
+         return FU.x = this.x * UU, FU.y = this.y * uU, FU.width = this.width * UU, FU.height = this.height * uU, this
```

#### 101. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16089-L16090` → after: `L1772-L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1772-L1773) · [Before (L16089-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16089-L16090)

```diff
-       reset() {
-         return this._i = this._from, this
+       clone() {
+         return new tU(this.x, this.y, this.width, this.height)
```

#### 102. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16093-L16192` → after: `L1776-L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1776-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1776-L1782) · [Before (L16093-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16093-L16192)

```diff
-     class fk extends Ek {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         super({
-           ...fk.DefaultOptions,
-           ...UU
-         })
-       }
-       toModel(UU) {
-         for (var oU = arguments.length, yU = new Array(oU > 1 ? oU - 1 : 0), qU = 1; qU < oU; qU++) yU[qU - 1] = arguments[qU];
-         yU = yU.filter((UU => UU instanceof Tq.d || UU instanceof PU.d));
-         const RU = new ik,
-           DU = UU,
-           VU = new Map,
-           kU = this.options.exportInstances ? [] : null;
-         for (let MU = 0; MU < yU.length; MU++) {
- ... (84 more removed lines; see GitHub link above)
+   },
+   41232: (UU, uU, FU) => {
+     function tU() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
+         const uU = 16 * Math.random() | 0;
+         return ("x" === UU ? uU : 3 & uU | 8).toString(16)
+       }))
```

#### 103. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16194-L16197` → after: `L1784-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1784-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/288.js#L1784-L1786) · [Before (L16194-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/288.js#L16194-L16197)

```diff
-     fk.DefaultOptions = {
-       unit: kk.meter,
-       exportInstances: !1
-     }, fk._PositionKind = "position", fk._R_BJS_TO_3MF = tU.e.RotationX(Math.PI / 2).multiply(tU.e.Scaling(1, -1, 1))
+     FU.d(uU, {
+       d: () => tU
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289];
+ export const ids = [289, 295, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   39996: (UU, oU, yU) => {
+   44008: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L1633` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L6-L15) · [Before (L6-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L6-L1633)

```diff
-       c: () => RU
-     });
-     var qU = yU(40003);
-     class RU {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     RU.Instances = [], RU.OnEnginesDisposedObservable = new qU.e, RU._LastCreatedScene = null, RU.UseFallbackTexture = !0, RU.FallbackTexture = ""
-   },
-   39994: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => qU
- ... (1612 more removed lines; see GitHub link above)
+       d: () => pU,
+       e: () => nU
+     });
+     var tU = FU(42047),
+       aU = FU(43795),
+       gU = FU(43972),
+       pU = {};
+     class nU {
+       constructor(UU) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = UU, this.checkInputs = () => {}
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1635-L1637` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L17-L19) · [Before (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1635-L1637)

```diff
-       toEulerAngles() {
-         const UU = hU.Zero();
-         return this.toEulerAnglesToRef(UU), UU
+       add(UU) {
+         const uU = UU.getSimpleName();
+         this.attached[uU] ? tU.c.Warn("camera input of type " + uU + " already exists on camera") : (this.attached[uU] = UU, UU.camera = this.camera, UU.checkInputs && (this.checkInputs = this._addCheckInputs(UU.checkInputs.bind(UU))), this.attachedToElement && UU.attachControl(t … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1639-L1653` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L21-L24) · [Before (L1639-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1639-L1653)

```diff
-       toEulerAnglesToRef(UU) {
-         const oU = this._z,
-           yU = this._x,
-           qU = this._y,
-           RU = this._w,
-           DU = qU * oU - yU * RU,
-           VU = .4999999;
-         if (DU < -VU) UU._y = 2 * Math.atan2(qU, RU), UU._x = Math.PI / 2, UU._z = 0, UU._isDirty = !0;
-         else if (DU > VU) UU._y = 2 * Math.atan2(qU, RU), UU._x = -Math.PI / 2, UU._z = 0, UU._isDirty = !0;
-         else {
-           const VU = RU * RU,
-             kU = oU * oU,
-             MU = yU * yU,
-             ZU = qU * qU;
-           UU._z = Math.atan2(2 * (yU * qU + oU * RU), -kU - MU + ZU + VU), UU._x = Math.asin(-2 * DU), UU._y = Math.atan2(2 * (oU * yU + qU * RU), kU - MU - ZU + VU), UU._isDirty = !0
+       remove(UU) {
+         for (const uU in this.attached) {
+           const FU = this.attached[uU];
+           if (FU === UU) return FU.detachControl(), FU.camera = null, delete this.attached[uU], void this.rebuildInputCheck()
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1657-L1684` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L27-L30) · [Before (L1657-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1657-L1684)

```diff
-       toAlphaBetaGammaToRef(UU) {
-         const oU = this._z,
-           yU = this._x,
-           qU = this._y,
-           RU = this._w,
-           DU = Math.sqrt(yU * yU + qU * qU),
-           VU = Math.sqrt(oU * oU + RU * RU),
-           kU = 2 * Math.atan2(DU, VU),
-           MU = 2 * Math.atan2(oU, RU),
-           ZU = 2 * Math.atan2(qU, yU),
-           nU = (MU + ZU) / 2,
-           TU = (MU - ZU) / 2;
-         return UU.set(TU, kU, nU), UU
-       }
-       toRotationMatrix(UU) {
-         return mU.FromQuaternionToRef(this, UU), UU
- ... (12 more removed lines; see GitHub link above)
+       removeByType(UU) {
+         for (const uU in this.attached) {
+           const FU = this.attached[uU];
+           FU.getClassName() === UU && (FU.detachControl(), FU.camera = null, delete this.attached[uU], this.rebuildInputCheck())
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1687-L1740` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L33-L37) · [Before (L1687-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1687-L1740)

```diff
-       toAxisAngleToRef(UU) {
-         let oU;
-         const yU = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
-           qU = this._w;
-         return yU > 0 ? (oU = 2 * Math.atan2(yU, qU), UU.set(this._x / yU, this._y / yU, this._z / yU)) : (oU = 0, UU.set(1, 0, 0)), oU
-       }
-       static FromRotationMatrix(UU) {
-         const oU = new pU;
-         return pU.FromRotationMatrixToRef(UU, oU), oU
-       }
-       static FromRotationMatrixToRef(UU, oU) {
-         const yU = UU.m,
-           qU = yU[0],
-           RU = yU[4],
-           DU = yU[8],
-           VU = yU[1],
- ... (38 more removed lines; see GitHub link above)
+       _addCheckInputs(UU) {
+         const uU = this.checkInputs;
+         return () => {
+           uU(), UU()
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1742-L1745` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L39-L40) · [Before (L1742-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1742-L1745)

```diff
-       static RotationAxisToRef(UU, oU, yU) {
-         yU._w = Math.cos(oU / 2);
-         const qU = Math.sin(oU / 2) / UU.length();
-         return yU._x = UU._x * qU, yU._y = UU._y * qU, yU._z = UU._z * qU, yU._isDirty = !0, yU
+       attachInput(UU) {
+         this.attachedToElement && UU.attachControl(this.noPreventDefault)
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1747-L1748` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L42-L47) · [Before (L1747-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1747-L1748)

```diff
-       static FromArray(UU, oU) {
-         return oU || (oU = 0), new pU(UU[oU], UU[oU + 1], UU[oU + 2], UU[oU + 3])
+       attachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           UU = !gU.d.ForceAttachControlToAlwaysPreventDefault && UU, this.attachedToElement = !0, this.noPreventDefault = UU;
+           for (const uU in this.attached) this.attached[uU].attachControl(UU)
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1750-L1751` → after: `L49-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L49-L59) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1750-L1751)

```diff
-       static FromArrayToRef(UU, oU, yU) {
-         return yU._x = UU[oU], yU._y = UU[oU + 1], yU._z = UU[oU + 2], yU._w = UU[oU + 3], yU._isDirty = !0, yU
+       detachElement() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const uU in this.attached) this.attached[uU].detachControl(), UU && (this.attached[uU].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const UU in this.attached) {
+           const uU = this.attached[UU];
+           uU.checkInputs && (this.checkInputs = this._addCheckInputs(uU.checkInputs.bind(uU)))
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1753-L1754` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L61-L71) · [Before (L1753-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1753-L1754)

```diff
-       static FromFloatsToRef(UU, oU, yU, qU, RU) {
-         return RU.KqU(UU, oU, yU, qU), RU
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(UU) {
+         const uU = {};
+         for (const FU in this.attached) {
+           const UU = this.attached[FU],
+             tU = aU.b.Serialize(UU);
+           uU[UU.getClassName()] = tU
+         }
+         UU.inputsmgr = uU
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1756-L1758` → after: `L73-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L73-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L73-L92) · [Before (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1756-L1758)

```diff
-       static FromEulerAngles(UU, oU, yU) {
-         const qU = new pU;
-         return pU.RotationYawPitchRollToRef(oU, UU, yU, qU), qU
+       parse(UU) {
+         const uU = UU.inputsmgr;
+         if (uU) {
+           this.clear();
+           for (const UU in uU) {
+             const FU = pU[UU];
+             if (FU) {
+               const tU = uU[UU],
+                 gU = aU.b.Parse((() => new FU), tU, null);
+               this.add(gU)
+             }
+           }
+         } else
+           for (const FU in this.attached) {
+             const uU = pU[this.attached[FU].getClassName()];
+             if (uU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1760-L1761` → after: `L94-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L94-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L94-L214) · [Before (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1760-L1761)

```diff
-       static FromEulerAnglesToRef(UU, oU, yU, qU) {
-         return pU.RotationYawPitchRollToRef(oU, UU, yU, qU), qU
+     }
+   },
+   44014: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => tU.c
+     });
+     var tU = FU(44019);
+     (0, tU.e)()
+   },
+   44019: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => AU,
+       e: () => WU
+     });
+     var tU = FU(43768),
+       aU = FU(43775),
+ ... (105 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1763-L1765` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L216-L218) · [Before (L1763-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1763-L1765)

```diff
-       static FromEulerVector(UU) {
-         const oU = new pU;
-         return pU.RotationYawPitchRollToRef(UU._y, UU._x, UU._z, oU), oU
+       static GetNearPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
```

#### 15. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1767-L1768` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L220-L222) · [Before (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1767-L1768)

```diff
-       static FromEulerVectorToRef(UU, oU) {
-         return pU.RotationYawPitchRollToRef(UU._y, UU._x, UU._z, oU), oU
+       static GetFarPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
```

#### 16. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1770-L1773` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L224-L226) · [Before (L1770-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1770-L1773)

```diff
-       static FromUnitVectorsToRef(UU, oU, yU) {
-         let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : qU.b;
-         const DU = hU.Dot(UU, oU) + 1;
-         return DU < RU ? Math.abs(UU.x) > Math.abs(UU.z) ? yU.set(-UU.y, UU.x, 0, 0) : yU.set(0, -UU.z, UU.y, 0) : (hU.CrossToRef(UU, oU, wU.cp[0]), yU.set(wU.cp[0].x, wU.cp[0].y, wU.cp[0].z, DU)), yU.normalize()
+       static GetLeftPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
```

#### 17. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1775-L1777` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L228-L230) · [Before (L1775-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1775-L1777)

```diff
-       static RotationYawPitchRoll(UU, oU, yU) {
-         const qU = new pU;
-         return pU.RotationYawPitchRollToRef(UU, oU, yU, qU), qU
+       static GetRightPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
```

#### 18. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1779-L1789` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L232-L234) · [Before (L1779-L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1779-L1789)

```diff
-       static RotationYawPitchRollToRef(UU, oU, yU, qU) {
-         const RU = .5 * yU,
-           DU = .5 * oU,
-           VU = .5 * UU,
-           kU = Math.sin(RU),
-           MU = Math.cos(RU),
-           ZU = Math.sin(DU),
-           nU = Math.cos(DU),
-           TU = Math.sin(VU),
-           hU = Math.cos(VU);
-         return qU._x = hU * ZU * MU + TU * nU * kU, qU._y = TU * nU * MU - hU * ZU * kU, qU._z = hU * nU * kU - TU * ZU * MU, qU._w = hU * nU * MU + TU * ZU * kU, qU._isDirty = !0, qU
+       static GetTopPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
```

#### 19. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1791-L1793` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L236-L238) · [Before (L1791-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1791-L1793)

```diff
-       static RotationAlphaBetaGamma(UU, oU, yU) {
-         const qU = new pU;
-         return pU.RotationAlphaBetaGammaToRef(UU, oU, yU, qU), qU
+       static GetBottomPlaneToRef(UU, uU) {
+         const FU = UU.m;
+         uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
```

#### 20. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1795-L1799` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L240-L241) · [Before (L1795-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1795-L1799)

```diff
-       static RotationAlphaBetaGammaToRef(UU, oU, yU, qU) {
-         const RU = .5 * (yU + UU),
-           DU = .5 * (yU - UU),
-           VU = .5 * oU;
-         return qU._x = Math.cos(DU) * Math.sin(VU), qU._y = Math.sin(DU) * Math.sin(VU), qU._z = Math.sin(RU) * Math.cos(VU), qU._w = Math.cos(RU) * Math.cos(VU), qU._isDirty = !0, qU
+       static GetPlanesToRef(UU, uU) {
+         aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
```

#### 21. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1801-L1803` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L243-L246) · [Before (L1801-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1801-L1803)

```diff
-       static RotationQuaternionFromAxis(UU, oU, yU) {
-         const qU = new pU(0, 0, 0, 0);
-         return pU.RotationQuaternionFromAxisToRef(UU, oU, yU, qU), qU
+       static IsPointInFrustum(UU, uU) {
+         for (let FU = 0; FU < 6; FU++)
+           if (uU[FU].dotCoordinate(UU) < 0) return !1;
+         return !0
```

#### 22. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1805-L1807` → after: `L248-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L248-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L248-L257) · [Before (L1805-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1805-L1807)

```diff
-       static RotationQuaternionFromAxisToRef(UU, oU, yU, qU) {
-         const RU = CU.Matrix[0];
-         return UU = UU.normalizeToRef(CU.cp[0]), oU = oU.normalizeToRef(CU.cp[1]), yU = yU.normalizeToRef(CU.cp[2]), mU.FromXYZAxesToRef(UU, oU, yU, RU), pU.FromRotationMatrixToRef(RU, qU), qU
+     }
+   },
+   41083: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU
+     });
+     var tU = FU(40401);
+     class aU {
+       constructor(UU, uU, FU, aU) {
+         this.normal = new tU.p(UU, uU, FU), this.d = aU
```

#### 23. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1809-L1811` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L259-L260) · [Before (L1809-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1809-L1811)

```diff
-       static FromLookDirectionLH(UU, oU) {
-         const yU = new pU;
-         return pU.FromLookDirectionLHToRef(UU, oU, yU), yU
+       opU() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 24. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1813-L1815` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L262-L263) · [Before (L1813-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1813-L1815)

```diff
-       static FromLookDirectionLHToRef(UU, oU, yU) {
-         const qU = CU.Matrix[0];
-         return mU.LookDirectionLHToRef(UU, oU, qU), pU.FromRotationMatrixToRef(qU, yU), yU
+       clone() {
+         return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 25. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1817-L1819` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L265-L266) · [Before (L1817-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1817-L1819)

```diff
-       static FromLookDirectionRH(UU, oU) {
-         const yU = new pU;
-         return pU.FromLookDirectionRHToRef(UU, oU, yU), yU
+       getClassName() {
+         return "Plane"
```

#### 26. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1821-L1823` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L268-L270) · [Before (L1821-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1821-L1823)

```diff
-       static FromLookDirectionRHToRef(UU, oU, yU) {
-         const qU = CU.Matrix[0];
-         return mU.LookDirectionRHToRef(UU, oU, qU), pU.FromRotationMatrixToRef(qU, yU)
+       getHashCode() {
+         let UU = this.normal.getHashCode();
+         return UU = 397 * UU ^ this.d, UU
```

#### 27. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1825-L1827` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L272-L275) · [Before (L1825-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1825-L1827)

```diff
-       static Slerp(UU, oU, yU) {
-         const qU = pU.Identity();
-         return pU.SlerpToRef(UU, oU, yU, qU), qU
+       normalize() {
+         const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let uU = 0;
+         return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
```

#### 28. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1829-L1850` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L277-L288) · [Before (L1829-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1829-L1850)

```diff
-       static SlerpToRef(UU, oU, yU, qU) {
-         let RU, DU, VU = UU._x * oU._x + UU._y * oU._y + UU._z * oU._z + UU._w * oU._w,
-           kU = !1;
-         if (VU < 0 && (kU = !0, VU = -VU), VU > .999999) DU = 1 - yU, RU = kU ? -yU : yU;
-         else {
-           const UU = Math.acos(VU),
-             oU = 1 / Math.sin(UU);
-           DU = Math.sin((1 - yU) * UU) * oU, RU = kU ? -Math.sin(yU * UU) * oU : Math.sin(yU * UU) * oU
-         }
-         return qU._x = DU * UU._x + RU * oU._x, qU._y = DU * UU._y + RU * oU._y, qU._z = DU * UU._z + RU * oU._z, qU._w = DU * UU._w + RU * oU._w, qU._isDirty = !0, qU
-       }
-       static Hermite(UU, oU, yU, qU, RU) {
-         const DU = RU * RU,
-           VU = RU * DU,
-           kU = 2 * VU - 3 * DU + 1,
-           MU = -2 * VU + 3 * DU,
- ... (6 more removed lines; see GitHub link above)
+       transform(UU) {
+         const uU = aU._TmpMatrix;
+         UU.invertToRef(uU);
+         const FU = uU.m,
+           tU = this.normal.x,
+           gU = this.normal.y,
+           pU = this.normal.z,
+           nU = this.d,
+           NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
+           dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
+           AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
+           oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
```

#### 29. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1853-L1889` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L291-L292) · [Before (L1853-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1853-L1889)

```diff
-       static Hermite1stDerivative(UU, oU, yU, qU, RU) {
-         const DU = new pU;
-         return this.Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU), DU
-       }
-       static Hermite1stDerivativeToRef(UU, oU, yU, qU, RU, DU) {
-         const VU = RU * RU;
-         return DU._x = 6 * (VU - RU) * UU._x + (3 * VU - 4 * RU + 1) * oU._x + 6 * (-VU + RU) * yU._x + (3 * VU - 2 * RU) * qU._x, DU._y = 6 * (VU - RU) * UU._y + (3 * VU - 4 * RU + 1) * oU._y + 6 * (-VU + RU) * yU._y + (3 * VU - 2 * RU) * qU._y, DU._z = 6 * (VU - RU) * UU._z + ( … [truncated]
-       }
-       static Normalize(UU) {
-         const oU = pU.Zero();
-         return pU.NormalizeToRef(UU, oU), oU
-       }
-       static NormalizeToRef(UU, oU) {
-         return UU.normalizeToRef(oU), oU
-       }
-       static Clamp(UU, oU, yU) {
- ... (21 more removed lines; see GitHub link above)
+       dotCoordinate(UU) {
+         return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
```

#### 30. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1891-L1894` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L294) · [Before (L1891-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1891-L1894)

```diff
-       static Distance(UU, oU) {
-         return Math.sqrt(pU.DistanceSquared(UU, oU))
-       }
-       static DistanceSquared(UU, oU) {
+       copyFromPoints(UU, uU, FU) {
```

#### 31. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1898-L1959` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L298-L300) · [Before (L1898-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1898-L1959)

```diff
-           DU = UU.w - oU.w;
-         return yU * yU + qU * qU + RU * RU + DU * DU
-       }
-       static Center(UU, oU) {
-         return pU.CenterToRef(UU, oU, pU.Zero())
-       }
-       static CenterToRef(UU, oU, yU) {
-         return yU.KqU((UU.x + oU.x) / 2, (UU.y + oU.y) / 2, (UU.z + oU.z) / 2, (UU.w + oU.w) / 2)
-       }
-     }
-     pU._V8PerformanceHack = new pU(.5, .5, .5, .5);
-     class mU {
-       static get Use64Bits() {
-         return DU.d.MatrixUse64Bits
-       }
-       get m() {
- ... (46 more removed lines; see GitHub link above)
+           pU = FU.x - UU.x,
+           nU = FU.y - UU.y,
+           NU = FU.z - UU.z,
```

#### 32. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1963-L1986` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L304-L306) · [Before (L1963-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1963-L1986)

```diff
-           sU = ZU * pU - PU * nU;
-         return oU * +(VU * wU - kU * KU + MU * FU) + yU * -(DU * wU - kU * eU + MU * lU) + qU * +(DU * KU - VU * eU + MU * sU) + RU * -(DU * FU - VU * lU + kU * sU)
-       }
-       toString() {
-         return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
-       }
-       toArray() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (!UU) return this._m;
-         const yU = this._m;
-         for (let qU = 0; qU < 16; qU++) UU[oU + qU] = yU[qU];
-         return this
-       }
-       LVU() {
-         return this._m
- ... (8 more removed lines; see GitHub link above)
+           WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
+         let KU;
+         return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
```

#### 33. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1988-L1991` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L308-L309) · [Before (L1988-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1988-L1991)

```diff
-       set() {
-         const UU = this._m;
-         for (let oU = 0; oU < 16; oU++) UU[oU] = oU < 0 || arguments.length <= oU ? void 0 : arguments[oU];
-         return this.markAsUpdated(), this
+       isFrontFacingTo(UU, uU) {
+         return tU.p.Dot(this.normal, UU) <= uU
```

#### 34. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1993-L1996` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L311-L312) · [Before (L1993-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1993-L1996)

```diff
-       jyU(UU) {
-         const oU = this._m;
-         for (let yU = 0; yU < 16; yU++) oU[yU] = UU;
-         return this.markAsUpdated(), this
+       signedDistanceTo(UU) {
+         return tU.p.Dot(UU, this.normal) + this.d
```

#### 35. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L1998-L1999` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L314-L315) · [Before (L1998-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L1998-L1999)

```diff
-       invert() {
-         return this.invertToRef(this), this
+       static FromArray(UU) {
+         return new aU(UU[0], UU[1], UU[2], UU[3])
```

#### 36. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2001-L2002` → after: `L317-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L317-L319) · [Before (L2001-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2001-L2002)

```diff
-       reset() {
-         return mU.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
+       static FromPoints(UU, uU, FU) {
+         const tU = new aU(0, 0, 0, 0);
+         return tU.copyFromPoints(UU, uU, FU), tU
```

#### 37. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2004-L2196` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L321-L323) · [Before (L2004-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2004-L2196)

```diff
-       add(UU) {
-         const oU = new mU;
-         return this.addToRef(UU, oU), oU
-       }
-       addToRef(UU, oU) {
-         const yU = this._m,
-           qU = oU._m,
-           RU = UU.m;
-         for (let DU = 0; DU < 16; DU++) qU[DU] = yU[DU] + RU[DU];
-         return oU.markAsUpdated(), oU
-       }
-       addToSelf(UU) {
-         const oU = this._m,
-           yU = UU.m;
-         return oU[0] += yU[0], oU[1] += yU[1], oU[2] += yU[2], oU[3] += yU[3], oU[4] += yU[4], oU[5] += yU[5], oU[6] += yU[6], oU[7] += yU[7], oU[8] += yU[8], oU[9] += yU[9], oU[10] += yU[10], oU[11] += yU[11], oU[12] += yU[12], oU[13] += yU[13], oU[14] += yU[14], oU[15] += yU[15 … [truncated]
-       }
- ... (177 more removed lines; see GitHub link above)
+       static FromPositionAndNormal(UU, uU) {
+         const FU = new aU(0, 0, 0, 0);
+         return this.FromPositionAndNormalToRef(UU, uU, FU)
```

#### 38. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2198-L2202` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L325-L326) · [Before (L2198-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2198-L2202)

```diff
-       PnU() {
-         const UU = this._m;
-         for (let oU = 0; oU < 16; oU++)
-           if (UU[oU] != (oU < 0 || arguments.length <= oU ? void 0 : arguments[oU])) return !1;
-         return !0
+       static FromPositionAndNormalToRef(UU, uU, FU) {
+         return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
```

#### 39. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2204-L2205` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L328-L330) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2204-L2205)

```diff
-       floor() {
-         return this.floorToRef(new mU)
+       static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
+         const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
+         return tU.p.Dot(FU, uU) + aU
```

#### 40. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2207-L2211` → after: `L332-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L332-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L332-L354) · [Before (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2207-L2211)

```diff
-       floorToRef(UU) {
-         const oU = this._m,
-           yU = UU._m;
-         for (let qU = 0; qU < 16; qU++) yU[qU] = Math.floor(oU[qU]);
-         return UU.markAsUpdated(), UU
+     }
+     aU._TmpMatrix = tU.e.Identity()
+   },
+   40392: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       Matrix: () => tU.e,
+       Quaternion: () => tU.h,
+       RegisterMathVector: () => tU.j,
+       TmpVectors: () => tU.m,
+       Vector2: () => tU.n,
+       tL: () => tU.p,
+       Vector4: () => tU.s
+     });
+     var tU = FU(40401);
+     (0, tU.j)()
+   },
+ ... (7 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2213-L2214` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/289.js#L356-L357) · [Before (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/289.js#L2213-L2214)

```diff
-       fract() {
-         return this.fractToRef(new mU)
+       toGlobal(UU, uU) {
+         return new tU(this.x * UU, this.y * uU, this.width * UU, this.height * uU)
```
