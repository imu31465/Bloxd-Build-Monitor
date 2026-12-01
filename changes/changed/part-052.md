# Changed — Bundle Modifications Report (Part 052 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `52 / 134` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 051](part-051.md) · [Part 053 →](part-053.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 34. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10235-L10258` → after: `L456-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L456-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L456-L464) · [Before (L10235-L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10235-L10258)

```diff
-             var ee, Me, Pe, Be, fe, Ee, ge, Ke, de, me, Oe, Re, ue, Ie, De;
-             se && qe.i.unsubscribe(se), null === (ee = oe) || void 0 === ee || ee(), ce.dispose(), null === (Me = Xe) || void 0 === Me || Me.dispose(), pe.dispose(), Ne.dispose(), null === (Pe = Qe) || void 0 === Pe || Pe(), null === (Be = Fe) || void 0 === Be || Be(), null === ( … [truncated]
-           },
-           onPlayerChangeBlock: (ee, Me, Be, fe, Qe, Fe) => {
-             if (ee === Ee && "Air" === Fe) {
-               const ee = we.getClientOption(Ee, "creative");
-               Ne.skills.predictBlock([Me, Be, fe], Qe, ee);
-               const Fe = function(ee, Me) {
-                   if ("hub" === Me || "farming_1" === Me || "mining_1" === Me) return !Le.has(ee) || "hub" !== Me && "mining_1" !== Me ? Object.hasOwn(Ve, ee) ? Ve[ee] : void 0 : Ge
-                 }(Qe, Pe),
-                 ge = ("hub" === Pe || "mining_1" === Pe) && (Ke.qd.some((ee => ee === Qe)) || Object.hasOwn(Ce, Qe) || "mining_1" === Pe && "Block of Coal" === Qe);
-               ee || void 0 === Fe && !ge || we.HO(Me, Be, fe, null !== Fe && void 0 !== Fe ? Fe : Ge)
-             }
-           },
-           onPlayerAttackEntity: (ee, Me) => {
-             if (ee !== Ee || "Player" !== we.getEntityType(Me)) return;
- ... (8 more removed lines; see GitHub link above)
+             kr("cancel", {})
+           },
+           onChosenEdit: (rr, Lr, tr, pr) => {
+             kr("save-to-profile", {
+               schematicId: rr,
+               name: Lr,
+               description: tr,
+               includeLobbyCode: pr
+             })
```

#### 35. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10260-L10436` → after: `L466-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L466-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L466-L504) · [Before (L10260-L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10260-L10436)

```diff
-           onReceivedMessageFromServer: (ee, Me) => {
-             if ("skyblockGatedPortal" === ee) {
-               var Pe;
-               const [ee, Be] = Me;
-               return void(null === (Pe = je.get(ee)) || void 0 === Pe || Pe.ZK(Be))
-             }
-             if ("skyblockDailyReward" === ee) return void Ne.dailyReward.ZK(Me);
-             if ("skyblockMailbox" === ee) return void Ne.mailbox.ZK(Me);
-             if ("skyblockPortalTransit" === ee) return void Ne.portalTransit.ZK(Me);
-             if ("skyblockLava" === ee) return void ce.ZK(Me);
-             if ("skyblockForge" === ee) return void Ne.forge.ZK(Me);
-             if ("skyblockMagmaward" === ee) return void Ne.magmaward.ZK(Me);
-             if ("skyblockGlowtide" === ee) return void Ne.glowtide.ZK(Me);
-             if ("skyblockGlowMeter" === ee) return void Ne.glowMeter.ZK(Me);
-             if ("skyblockHushWait" === ee) return void Ne.hushWait.ZK(Me);
-             if ("skyblockPassage" === ee) {
- ... (161 more removed lines; see GitHub link above)
+           onChosenNew: (rr, Lr, tr) => {
+             kr("save-to-profile", {
+               schematicId: null,
+               name: rr,
+               description: Lr,
+               includeLobbyCode: tr
+             })
+           }
+         });
+         else if ("Plugin|WorldBuilder|LoadSchematic" === rr) ! function(rr) {
+           let {
+             ownedSchematics: Lr,
+             onChosenFile: tr,
+             onChosenPreset: pr,
+             onClose: sr
+           } = rr;
+ ... (23 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10438-L10442` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L506-L507) · [Before (L10438-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10438-L10442)

```diff
-               content: (0, De.createElement)(KQ, {
-                 controller: Ne
-               }),
-               onClose: Ne.close
-             }))
+               retries: 1
+             }, Er.HttpPayloadType.json)
```

#### 37. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10444-L10447` → after: `L509-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L509-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L509-L515) · [Before (L10444-L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10444-L10447)

```diff
-           IK: () => {
-             var ee;
-             for (const Me of je.values()) Me.IK();
-             ce.IK(), null === (ee = Xe) || void 0 === ee || ee.IK(), Ne.skills.IK(), Ne.quests.IK(), Ne.dailyReward.IK(), Ne.mailbox.IK(), Ne.map.IK()
+           onChosenPreset: rr => {
+             kr("load-from-profile", {
+               schematicId: rr
+             })
+           },
+           onClose: () => {
+             kr("cancel", {})
```

#### 38. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L10449-L10488` → after: `L517-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L517-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/264.js#L517-L542) · [Before (L10449-L10488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/264.js#L10449-L10488)

```diff
-         }
-       }
-   },
-   41101: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Ee,
-       g: () => fe
-     });
-     var Be = Pe(349);
-     const fe = (0, Be.yb)([0, 0, -1]),
-       Ee = [{
-         name: "S",
-         bearing: (0, Be.yb)([0, 0, 1])
-       }, {
-         name: "E",
-         bearing: (0, Be.yb)([-1, 0, 0])
- ... (24 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === rr)(0, Cr.g)({
+           ownedSchematics: Array.isArray(Lr) ? Lr : Lr.schematics,
+           currentWorldSchematicId: Array.isArray(Lr) ? null : Lr.currentWorldSchematicId,
+           onClose: () => {
+             kr("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === rr) {
+           var Sr;
+           const rr = null !== (Sr = Lr.schematic) && void 0 !== Sr ? Sr : Lr;
+           (0, wr.k)({
+             schematic: rr,
+             inSourceWorld: rr.schematicId === Lr.currentWorldSchematicId,
+             presetGameCategory: (0, Hr.l)(),
+             onClose: () => {
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [265];
+ export const ids = [63, 265];
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L4-L101) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L4)

```diff
-   38813: (ee, Me, Pe) => {
+   40987: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => sr,
+       f: () => Kr
+     });
+     const pr = new WeakMap;
+ 
+     function sr(rr, Lr) {
+       return pr.set(rr, Lr), rr
+     }
+ 
+     function Kr(rr) {
+       var Lr;
+       return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
+     }
+   },
+ ... (82 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L29` → after: `L105-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L105-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L105-L1680) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L8-L29)

```diff
-     var Be = Pe(1251),
-       fe = Pe.n(Be),
-       Ee = Pe(1780),
-       Ne = Pe(1242),
-       Qe = Pe(928),
-       Fe = Pe(1355),
-       ge = Pe(1702),
-       Ue = Pe(1769),
-       Ke = Pe(5041),
-       ke = Pe(1585),
-       ie = Pe(4952),
-       de = Pe(3783),
-       me = Pe(1456);
-     const Oe = 2;
- 
-     function Re(ee) {
- ... (6 more removed lines; see GitHub link above)
+     const pr = "island";
+     var sr = tr(40806);
+ 
+     function Kr(rr, Lr, tr) {
+       const Kr = "local" === Lr,
+         br = rr.background,
+         kr = Lr => br ? (0, sr.b)(Lr[0] - rr.mapOrigin[0], Lr[2] - rr.mapOrigin[2], br.bounds) : [50, 50],
+         Sr = (rr.insideDungeon ? [] : rr.landmarks).map((rr => {
+           var Lr, pr;
+           return {
+             id: rr.id,
+             name: tr(rr.visited && rr.nameKey ? null !== (Lr = rr.mapLabelKey) && void 0 !== Lr ? Lr : rr.nameKey : "skyblockGame:mapUnknown"),
+             icon: rr.visited && null !== (pr = rr.icon) && void 0 !== pr ? pr : "unknown",
+             visited: rr.visited,
+             current: !1,
+             position: kr(rr.position),
+ ... (1560 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L35-L37` → after: `L8826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L8826) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L35-L37)

```diff
-         game: Me,
-         disabled: Pe,
-         showPlaceholder: Be
+         day: Lr
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L39-L48` → after: `L8828-L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8828-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L8828-L8858) · [Before (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L39-L48)

```diff
-       return null !== Me ? (0, me.jsx)(ie.h, {
-         source: Re(Me),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: Pe,
-         entrySource: "customGamePlace"
-       }) : Be ? (0, me.jsx)(ie.e, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       const tr = ur(Lr);
+       return (0, as.jsx)("ol", {
+         className: "SkyblockDailyRewardStrip",
+         children: lr.map(((rr, pr) => {
+           const sr = pr + 1;
+           return (0, as.jsxs)("li", {
+             className: Ks()("SkyblockDailyRewardTile", {
+               Claimed: sr < Lr && sr !== tr,
+               Today: sr === Lr,
+               Tomorrow: sr === tr,
+               Jackpot: sr === fr
+             }),
+             children: [(0, as.jsx)("span", {
+               className: "SkyblockDailyRewardTileDay",
+               children: sr
+             }), (0, as.jsxs)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L54-L78` → after: `L8863-L8921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8863-L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L8863-L8921) · [Before (L54-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L54-L78)

```diff
-         category: Pe,
-         title: Be,
-         tintColour: fe,
-         layout: Ee,
-         gameCount: Ne,
-         games: Qe,
-         landscape: Fe = !1
-       } = ee;
-       const {
-         followsLeader: ge
-       } = (0, de.f)(), Ke = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.slice(0, Ne)) && void 0 !== Me ? Me : [], ie = {
-         "--custom-game-place-tint": fe
-       }, Re = Ee.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", Ze = Ee.bigTiles ? 1 : Oe;
-       return (0, me.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
-         style: ie,
- ... (9 more removed lines; see GitHub link above)
+         view: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, qs.z)(), pr = (0, cr.useRef)(null), sr = (0, cr.useRef)(null), [Kr, Cr] = (0, cr.useState)(null);
+       (0, cr.useLayoutEffect)((() => {
+         var rr;
+         const Lr = null === (rr = pr.current) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
+         if (Lr) {
+           var tr, Kr;
+           const rr = Array.from(null !== (tr = null === (Kr = sr.current) || void 0 === Kr ? void 0 : Kr.children) && void 0 !== tr ? tr : [], (rr => dC(rr.getBoundingClientRect())));
+           Cr({
+             origin: dC(Lr),
+             target: AC(),
+             itemOrigins: rr,
+             itemTarget: IC()
+ ... (43 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L81-L82` → after: `L9034-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9034-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9034-L9189) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L81-L82)

```diff
-         }), (0, me.jsx)("div", {
-           className: "CustomGamePlacePanelGames",
+         }), (0, as.jsx)("div", {
+           className: "SkyblockMailboxReason",
+           children: Cr(sr.reasonKey, null !== (pr = sr.reasonParams) && void 0 !== pr ? pr : void 0)
+         }), (0, as.jsxs)("div", {
+           className: "SkyblockMailboxContents",
+           children: [sr.coins > 0 && (0, as.jsxs)("span", {
+             className: "SkyblockMailboxGift SkyblockMailboxCoins",
+             children: [(0, as.jsx)(Rs.b, {
+               itemName: zC,
+               amount: 0
+             }), "+", (0, ys.f)(sr.coins)]
+           }), sr.items.map(((rr, Lr) => (0, as.jsxs)("span", {
+             className: "SkyblockMailboxGift",
+             children: [(0, as.jsx)(Rs.b, {
+               itemName: rr.itemName,
+               amount: 0
+ ... (140 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L84-L85` → after: `L9191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9191) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L84-L85)

```diff
-             gridTemplateColumns: `repeat(${Fe?Ee.columnCount:Ze}, ${Fe?Re:"minmax(0, 1fr)"})`,
-             rowGap: Fe && Ee.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
+             "--glowtide-colour": sr.colour
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L87-L97` → after: `L9193-L9210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9193-L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9193-L9210) · [Before (L87-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L87-L97)

```diff
-           children: Array.from({
-             length: Ne
-           }, ((ee, Me) => {
-             var Pe;
-             return (0, me.jsx)(ue, {
-               game: null !== (Pe = Ke[Me]) && void 0 !== Pe ? Pe : null,
-               disabled: ge,
-               showPlaceholder: !Qe
-             }, Me)
-           }))
-         })]
+           "aria-label": tr("skyblockGame:glowtideChipLabel"),
+           children: [(0, as.jsx)("div", {
+             className: "SkyblockGlowtideChipOrb"
+           }), sr.inRange ? (0, as.jsx)("span", {
+             className: "SkyblockGlowtideChipCall SmallTextBold",
+             children: tr("skyblockGame:glowtideChipInRange")
+           }, `call:${sr.inRangeToken}`) : (0, as.jsxs)(as.Fragment, {
+             children: [(0, as.jsx)("div", {
+               ref: Lr.mountArrow,
+               className: "SkyblockGlowtideChipArrow"
+             }), (0, as.jsx)("span", {
+               className: "SkyblockGlowtideChipDistance SmallTextBold",
+               children: tr("skyblockGame:waypointDistance", {
+                 distance: xr(sr.distance, pr.code)
+               })
+             })]
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L100-L121` → after: `L9213-L9258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9213-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9213-L9258) · [Before (L100-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L100-L121)

```diff
-     const Se = {
-       parkourPlace: ee => (0, me.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, me.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, me.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, me.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [ee(0), ee(2)]
-             }), ee(1)]
-           }), ee(4)]
-         }), (0, me.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [ee(3), ee(5)]
-         })]
- ... (6 more removed lines; see GitHub link above)
+ 
+     function bb(rr) {
+       let {
+         controller: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, qs.z)(), pr = (0, Bs.g)(lp, Lr.getSnapshot());
+       return null === pr ? null : (0, as.jsx)(bs.g, {
+         placement: "statBars",
+         children: (0, as.jsxs)("div", {
+           className: Ks()("SkyblockGlowMeter", {
+             SkyblockGlowMeterFull: pr.full
+           }),
+           "aria-label": tr("skyblockGame:glowMeterLabel", {
+             fill: String(pr.fill),
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L124` → after: `L9261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9261) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L124)

```diff
-     };
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L128-L129` → after: `L9265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9265) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L128-L129)

```diff
-         place: Me,
-         categories: Pe
+         controller: Lr
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L131-L137` → after: `L9267-L9314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9267-L9314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9267-L9314) · [Before (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L131-L137)

```diff
-       return Se[Me]((ee => {
-         const Me = Pe[ee];
-         return (0, me.jsx)(Ze, {
-           ...Me,
-           landscape: !0
-         }, Me.id)
-       }))
+       const {
+         t: tr
+       } = (0, qs.z)(), pr = (0, Bs.g)(Hp, Lr.getSnapshot());
+       if (null === pr) return null;
+       const sr = "waiting" === pr.phase,
+         Kr = {
+           animationDuration: `${pr.waitMs}ms`,
+           animationDelay: -pr.elapsedMs + "ms"
+         },
+         Cr = sr ? void 0 : {
+           animationDuration: `${pr.waitMs}ms`
+         };
+       return (0, as.jsxs)("div", {
+         className: sr ? "SkyblockHushWait" : "SkyblockHushWait SkyblockHushWaitAbandoned",
+         children: [sr && (0, as.jsxs)("div", {
+           className: "SkyblockHushWaitRing",
+ ... (32 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L139-L141` → after: `L9316-L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9316-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9316-L9598) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L139-L141)

```diff
-     const Ie = {
-       parkourPlace: [{
-         columnCount: 2
+ 
+     function Sb(rr) {
+       let {
+         chart: Lr,
+         showHere: tr,
+         className: pr
+       } = rr;
+       return (0, as.jsx)("div", {
+         className: Ks()("SkyblockTideChartGrid", pr, null !== Lr.pictureName && "Complete"),
+         "aria-hidden": "true",
+         children: Lr.cells.map(((rr, pr) => {
+           const sr = 0 !== (Lr.pulseCells & 1 << pr),
+             Kr = Lr.castCell === pr;
+           return (0, as.jsx)("span", {
+             className: Ks()("SkyblockTideChartCell", `Cell-${rr}`, sr && "Pulse", Kr && "Cast", tr && Lr.hereCell === pr && "Here")
+           }, `${pr}:${sr?`p${Lr.pulseToken}`:""}:${Kr?`c${Lr.castToken}`:""}`)
+ ... (267 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L143` → after: `L9600-L9604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9600-L9604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9600-L9604) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L143)

```diff
-         columnCount: 6
+         sound: "sweep6",
+         beat: Wt,
+         lead: 140,
+         volume: .35,
+         rate: .85
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L145` → after: `L9606-L9610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9606-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9606-L9610) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L145)

```diff
-         columnCount: 4
+         sound: "rpgMetalPot1",
+         beat: Wt,
+         lead: 100,
+         volume: 1,
+         rate: .78 + .04 * Math.random()
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L147` → after: `L9612-L9616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9612-L9616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9612-L9616) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L147)

```diff
-         columnCount: 3
+         sound: "hit1",
+         beat: Wt,
+         lead: 0,
+         volume: .8,
+         rate: .7
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L149` → after: `L9618-L9622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9618-L9622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9618-L9622) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L149)

```diff
-         columnCount: 1
+         sound: "lowDrum1",
+         beat: Wt,
+         lead: 60,
+         volume: .6,
+         rate: 1
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L151-L155` → after: `L9624-L9628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9624-L9628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9624-L9628) · [Before (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L151-L155)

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

#### 20. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L157-L176` → after: `L9630-L9685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9630-L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9630-L9685) · [Before (L157-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L157-L176)

```diff
-         columnCount: 5
-       }]
-     };
-     var De = Pe(1266);
- 
-     function be() {
-       var ee;
-       const {
-         t: Me
-       } = (0, Fe.A)(), Pe = (0, Ee.A)(), Be = (0, De.i)(), ke = (0, Ke.e)({
-         refresh: !0
-       }), ie = Pe.customGamePlace;
-       if (!(0, Ne.k)(ie)) return (0, me.jsx)(Ue.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const de = Qe.d[ie],
- ... (4 more removed lines; see GitHub link above)
+         sound: "firecracker",
+         iq: !0,
+         beat: 420,
+         lead: 160,
+         volume: .25,
+         rate: 1.4,
+         cutAfter: 500
+       }, {
+         sound: "fireBurn",
+         beat: ab + 150,
+         lead: 400,
+         volume: .6,
+         rate: 1.2
+       }, {
+         sound: "bigDrumSwish",
+         iq: !0,
+ ... (40 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L179-L185` → after: `L9786-L9818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9786-L9818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9786-L9818) · [Before (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L179-L185)

```diff
-             id: ee.id,
-             category: ee.category,
-             title: Me(ee.displayTranslationKey),
-             tintColour: ee.tintColour,
-             layout: ue[Pe],
-             gameCount: ee.maxGames,
-             games: null !== (Be = null === Re || void 0 === Re ? void 0 : Re[ee.id]) && void 0 !== Be ? Be : null
+             texture: "glint",
+             pos1: [tr - .3, pr, sr - .3],
+             pos2: [tr + .3, pr + .2, sr + .3],
+             dir1: [-.6, Cr, -.6],
+             dir2: [.6, 1.4 * Cr, .6],
+             minLifeTime: .5,
+             maxLifeTime: .9,
+             minEmitPower: 1,
+             maxEmitPower: 1.6,
+             minSize: .12,
+             maxSize: .3,
+             manualEmitCount: Kr,
+             gravity: [0, -4, 0],
+             velocityGradients: [{
+               timeFraction: 0,
+               factor: 1,
+ ... (17 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L187-L215` → after: `L9820-L10495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R9820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L9820-L10495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/265.js#L9820-L10495) · [Before (L187-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/265.js#L187-L215)

```diff
-         }));
-       return (0, me.jsxs)("div", {
-         className: fe()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === ie
-         }),
-         children: [(0, me.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${ie}/${de.largePicture}.png)`
-           }
-         }), (0, me.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: Me(de.title)
-         }), (0, me.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, me.jsx)(ge.e, {
- ... (13 more removed lines; see GitHub link above)
+         }(rr.tier, Lr)))
+       }
+     }
+     var gb = tr(1389),
+       cb = tr(2246),
+       lb = tr(50),
+       fb = tr(40998),
+       ub = tr(192);
+     const Hb = ub.i.xZ * ub.i.playerEyeToHeightRatio;
+     class Eb {
+       constructor(rr) {
+         this.host = rr, this.lava = [], this.loop = null, this.nextUpdateAt = 0
+       }
+       WN(rr) {
+         this.lava = rr, this.nextUpdateAt = 0
+       }
+ ... (660 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/266.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   38842: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       showInterestPopup: () => Fe
+   38523: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       default: () => lr
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L13` → after: `L8-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L8-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/266.js#L8-L160) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/266.js#L8-L13)

```diff
-     Pe(5632);
-     var Be = Pe(59),
-       fe = Pe(1605),
-       Ee = Pe(5641),
-       Ne = Pe(5236),
-       Qe = Pe(1456);
+     var pr = tr(1218),
+       sr = tr.n(pr),
+       Kr = tr(1746),
+       Cr = tr(1212),
+       br = tr(906),
+       kr = tr(1317),
+       Sr = tr(1678),
+       Rr = tr(1735),
+       Nr = tr(5157),
+       yr = tr(1554),
+       qr = tr(5076),
+       Br = tr(3893),
+       ar = tr(1423);
+     const er = 2;
+ 
+     function Zr(rr) {
+ ... (137 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L16-L24` → after: `L163-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L163-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/266.js#L163-L190) · [Before (L16-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/266.js#L16-L24)

```diff
-       const ee = {
-         saved: !1
-       };
-       return fe.NotificationProvider.showCustomPopup({
-         body: Me => (0, Qe.jsx)(ge, {
-           onSave: Pe => {
-             ee.saved = !0, (0, Ne.o)(Pe), Me()
-           },
-           onSkip: Me
+       var rr;
+       const {
+         t: Lr
+       } = (0, kr.z)(), tr = (0, Kr.x)(), pr = (0, cr.g)(), yr = (0, Nr.d)({
+         refresh: !0
+       }), qr = tr.customGamePlace;
+       if (!(0, Cr.p)(qr)) return (0, ar.jsx)(Rr.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const Br = br.b[qr],
+         er = Cr.b[qr],
+         Zr = null !== (rr = null === yr || void 0 === yr ? void 0 : yr[qr]) && void 0 !== rr ? rr : null,
+         vr = gr[qr],
+         xr = er.map(((rr, tr) => {
+           var pr;
+           return {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L26-L45` → after: `L192-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L192-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/266.js#L192-L214) · [Before (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/266.js#L26-L45)

```diff
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ee.saved || (0, Ne.p)("popup")
-         }
-       })
-     }
- 
-     function ge(ee) {
-       let {
-         onSave: Me,
-         onSkip: Pe
-       } = ee;
-       return (0, Be.useEffect)((() => {
-         (0, Ne.k)()
- ... (4 more removed lines; see GitHub link above)
+         children: [(0, ar.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${qr}/${Br.largePicture}.png)`
+           }
+         }), (0, ar.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: Lr(Br.title)
+         }), (0, ar.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, ar.jsx)(Sr.b, {
+             onClick: () => (0, Rr.navigatePreserveSearch)("/"),
+             children: Lr("homePage:backToGames")
+           })
+         }), !pr && (0, ar.jsx)(jr, {
+           place: qr,
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   38855: (ee, Me, Pe) => {
+   38546: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/267.js#L6) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/267.js#L6-L14)

```diff
-       e: () => FM,
-       f: () => ZM,
-       g: () => iM,
-       i: () => UM,
-       m: () => dM,
-       q: () => kM,
-       u: () => SM,
-       y: () => KM,
-       C: () => OM
+       showInterestPopup: () => kr
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L16-L193` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/267.js#L8-L32) · [Before (L16-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/267.js#L16-L193)

```diff
-     const Be = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       fe = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       Ee = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       Ne = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       Qe = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       Fe = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       ge = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       Ue = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       Ke = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       ke = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       ie = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       de = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       me = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Oe = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       Re = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
-       ue = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (162 more removed lines; see GitHub link above)
+     tr(5795);
+     var pr = tr(72),
+       sr = tr(1583),
+       Kr = tr(5797),
+       Cr = tr(5360),
+       br = tr(1423);
+ 
+     function kr() {
+       const rr = {
+         saved: !1
+       };
+       return sr.NotificationProvider.showCustomPopup({
+         body: Lr => (0, br.jsx)(Sr, {
+           onSave: tr => {
+             rr.saved = !0, (0, Cr.m)(tr), Lr()
+           },
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L197-L218` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/267.js#L36-L46) · [Before (L197-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/267.js#L197-L218)

```diff
-       return RM.get(ee)
-     }
-   },
-   38859: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Be,
-       c: () => Ee
-     });
-     const Be = "__default",
-       fe = ["end", "stop", "playerror"];
- 
-     function Ee(ee, Me) {
-       const Pe = () => {
-         if (function(ee) {
-             return "loaded" === ee.state() && !ee.playing() && !ee._playLock
-           }(ee)) {
- ... (6 more removed lines; see GitHub link above)
+       let {
+         onSave: Lr,
+         onSkip: tr
+       } = rr;
+       return (0, pr.useEffect)((() => {
+         (0, Cr.k)()
+       }), []), (0, br.jsx)(Kr.b, {
+         onSave: Lr,
+         onSkip: tr,
+         padDefaultFocus: !0
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4-L240` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L4-L240)

```diff
-   41687: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       b: () => Qe,
-       d: () => Ee
-     });
-     var Be = Pe(2977);
-     let fe = null;
- 
-     function Ee(ee) {
-       return null !== fe && ee === fe
-     }
- 
-     function Ne() {
-       this.U_ = !1, this.stopPropagation = !1, this.k_ = !1, this.disabled = !1
-     }
-     class Qe {
- ... (221 more removed lines; see GitHub link above)
+   38565: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L243` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L8-L14) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L243)

```diff
-       h: () => Oe
+       i: () => qL,
+       l: () => RL,
+       o: () => BL,
+       s: () => yL,
+       u: () => xL,
+       x: () => NL,
+       y: () => eL
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L245-L261` → after: `L16-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L16-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L16-L140) · [Before (L245-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L245-L261)

```diff
-     var Be = Pe(59),
-       fe = Pe(1697),
-       Ee = Pe(2306),
-       Ne = Pe(39180),
-       Qe = Pe(666),
-       Fe = Pe(1251),
-       ge = Pe.n(Fe),
-       Ue = Pe(1456);
-     const Ke = [ke()];
- 
-     function ke() {
-       return {
-         source: null,
-         direction: null,
-         ZH: null,
-         timeout: void 0,
- ... (1 more removed lines; see GitHub link above)
+     const pr = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       sr = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       Kr = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       Cr = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       br = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       kr = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       Sr = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       Rr = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       Nr = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       yr = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       qr = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       Br = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       ar = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       er = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       Zr = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       vr = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (109 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L263-L267` → after: `L142-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L142-L145) · [Before (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L263-L267)

```diff
-     }
- 
-     function ie(ee) {
-       return Ke.find((Me => null !== Me.source && Me.source === ee))
-     }
+     const kL = new Map([...KL].map((rr => {
+       const Lr = Object.keys(CL).filter((Lr => Lr.startsWith(rr) && /^[A-Z]/.test(Lr.slice(rr.length))));
+       return [rr, Lr]
+     })));
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L270` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L148-L150) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L270)

```diff
-       clearTimeout(ee.timeout), ee.source = null, ee.direction = null, ee.writtenAngle = null, ee.ZH && (ee.ZH.style.rotate = "")
+       const Lr = bL.get(rr);
+       if (void 0 === Lr) throw new Error(`Invalid sound name ${rr} (not in any sound group)`);
+       return Lr
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L323-L327` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L154) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L323-L327)

```diff
-       for (const Me of Ke) {
-         if (null === Me.source || (0, Qe.M)(Me.direction)) continue;
-         const Pe = Me.direction - ee;
-         Pe !== Me.writtenAngle && (Me.writtenAngle = Pe, Me.ZH.style.rotate = `${Pe}rad`)
-       }
+       return SL(rr).group
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L365-L379` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L158) · [Before (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L365-L379)

```diff
-       const Me = "combat" === ee.kind || "explosion" === ee.kind,
-         Pe = null !== Re && null !== ee.writtenAngle && function(ee, Me, Pe, Be) {
-           const fe = Me.width / 3.8,
-             Ee = (Be ? .7 : .35) * fe + 1,
-             Ne = (Be ? .175 : .1) * fe + 1,
-             Qe = Me.width / 2 - Ne,
-             Fe = Math.sin(ee),
-             ge = Math.cos(ee),
-             Ue = Me.left + Me.width / 2 + Fe * Qe,
-             Ke = Me.top + Me.height / 2 - ge * Qe,
-             ke = Math.abs(ge) * Ee + Math.abs(Fe) * Ne,
-             ie = Math.abs(Fe) * Ee + Math.abs(ge) * Ne;
-           return Pe.some((ee => Ue + ke > ee.left - Ze && Ue - ke < ee.right + Ze && Ke + ie > ee.top - Ze && Ke - ie < ee.bottom + Ze))
-         }(ee.writtenAngle, Re, ue, Me);
-       Pe !== ee.away && ee.ZH && (ee.away = Pe, ee.ZH.classList.toggle("SoundCueAway", Pe))
+       return SL(rr).file
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L384-L385` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L162) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L384-L385)

```diff
-       var Me;
-       clearTimeout(ee.timeout), null === (Me = ee.fade) || void 0 === Me || Me.cancel(), ee.fade = null, ee.kind = null, ee.writtenAngle = null, ee.away = !1, ee.ZH && (ee.ZH.className = "SoundCue SoundCueIdle", ee.ZH.style.rotate = "")
+       return bL.has(rr)
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L389-L416` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L166) · [Before (L389-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L389-L416)

```diff
-       var Pe, Be, fe;
-       const Ee = performance.now();
-       if (Math.abs((0, Ne.D)(re, Me)) < ke || Ee - (null !== (Pe = ie.get(ee)) && void 0 !== Pe ? Pe : -1 / 0) < 250) return;
-       ie.set(ee, Ee), null === (Be = Oe) || void 0 === Be || Be();
-       const Qe = function(ee, Me) {
-           const Pe = me.find((Pe => Pe.kind === ee && Math.abs((0, Ne.D)(Pe.direction, Me)) < de));
-           if (Pe) return Pe;
-           return me.find((ee => null === ee.kind)) || me.reduce(((ee, Me) => Me.shownAt < ee.shownAt ? Me : ee))
-         }(ee, Me),
-         Fe = Qe.ZH;
-       Fe && (clearTimeout(Qe.timeout), null === (fe = Qe.fade) || void 0 === fe || fe.cancel(), Qe.kind = ee, Qe.direction = Me, Qe.shownAt = Ee, Fe.className = `SoundCue SoundCue-${ee}`, Qe.away = !1, be(Qe, re), Se(Qe), Qe.fade = Fe.animate([{
-         opacity: 1
-       }, {
-         opacity: 1,
-         offset: .5
-       }, {
- ... (12 more removed lines; see GitHub link above)
+       return BL(rr).includes(Lr)
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L420-L491` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L170-L171) · [Before (L420-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L420-L491)

```diff
-       re = ee;
-       for (const Me of me) null !== Me.kind && be(Me, ee)
-     }
-     const ne = (0, Be.memo)((function() {
-         const ee = (0, Be.useRef)(null);
-         return (0, Be.useEffect)((() => {
-           const Me = ee.current,
-             Pe = () => {
-               const {
-                 anywhere: ee,
-                 boxes: Pe
-               } = (0, Fe.e)();
-               Me.classList.toggle("SoundDirectionsHidden", ee), Re = Me.getBoundingClientRect(), ue = Pe;
-               for (const Me of me) Se(Me)
-             };
-           let Be = 0;
- ... (56 more removed lines; see GitHub link above)
+       if (!(rr in CL)) throw new Error(`Invalid sound group ${rr}`);
+       return Object.keys(CL[rr].sounds)
```

#### 11. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L495-L526` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L176-L177) · [Before (L495-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L495-L526)

```diff
-       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       (0, Be.useEffect)((() => ee ? function() {
-         const ee = {
-           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
-         };
-         return fe.add(ee), Ne(), () => {
-           fe.delete(ee) && Ne()
-         }
-       }(Me) : void 0), [ee, Me]), (0, Be.useEffect)((() => {
-         ee && Ne()
-       }), [ee, Pe])
-     }
- 
-     function Fe() {
-       const ee = [];
- ... (16 more removed lines; see GitHub link above)
+       let Lr = aL.get(rr);
+       return void 0 === Lr && (Lr = [...bL.keys()].filter((Lr => Lr.startsWith(rr))), aL.set(rr, Lr)), Lr
```

#### 12. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L530-L531` → after: `L183-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L183-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L183-L191) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L530-L531)

```diff
-       return Ee.add(ee), () => {
-         Ee.delete(ee)
+       const Lr = eL(rr),
+         tr = Lr[Math.floor(Math.random() * Lr.length)];
+       if (Lr.length > 1) {
+         const Lr = function(rr, Lr) {
+           const tr = `${Lr}\n${rr}`;
+           let pr = vL.get(tr);
+           return void 0 === pr && (pr = eL(rr).filter((rr => bL.get(rr).group === Lr)), vL.set(tr, pr)), pr
+         }(rr, bL.get(tr).group);
+         Lr.length > 1 ? ZL.set(tr, Lr) : ZL.delete(tr)
```

#### 13. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L547-L723` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L197) · [Before (L547-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L547-L723)

```diff
-       return Be !== ee && (Be = ee, !0)
-     }
-   },
-   43645: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       startPadGameplay: () => re
-     });
-     Pe(43551);
-     var Be = Pe(43560),
-       fe = Pe(2680),
-       Ee = Pe(24),
-       Ne = Pe(41642),
-       Qe = Pe(2588),
-       Fe = Pe(41674),
-       ge = Pe(26),
-       Ue = Pe(2595),
- ... (161 more removed lines; see GitHub link above)
+       return ZL.get(rr)
```

#### 14. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L726-L812` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L200) · [Before (L726-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L726-L812)

```diff
-   39198: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       A: () => ge,
-       D: () => Qe,
-       G: () => Ue,
-       d: () => Be,
-       f: () => ie,
-       i: () => ke,
-       l: () => Ne,
-       o: () => me,
-       r: () => Ke,
-       u: () => Fe,
-       x: () => Oe
-     });
-     const Be = Math.PI / 2 - .001,
-       fe = 2 * Math.PI,
- ... (71 more removed lines; see GitHub link above)
+   38573: (rr, Lr, tr) => {
```

#### 15. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L815-L817` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L203) · [Before (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L815-L817)

```diff
-       e: () => ie,
-       g: () => Ke,
-       i: () => ke
+       d: () => Kr
```

#### 16. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L819-L878` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L205-L206) · [Before (L819-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L819-L878)

```diff
-     const Be = "Plugin|SeasonPass|RewardsCredited",
-       fe = 40;
-     const Ee = "Plugin|RankBenefits|Popup",
-       Ne = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       Qe = 32;
- 
-     function Fe(ee) {
-       if ("object" !== typeof ee || null === ee) return null;
-       const {
-         benefit: Me,
-         titleKey: Pe,
-         textKey: Be,
-         params: fe,
-         lapsed: Ee,
-         textKeyNoPurchase: Fe,
-         details: ge,
- ... (44 more removed lines; see GitHub link above)
+     const pr = "__default",
+       sr = ["end", "stop", "playerror"];
```

#### 17. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L881-L952` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/268.js#L209-L218) · [Before (L881-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/268.js#L881-L952)

```diff
-       if ("refetchCode" !== ee)
-         if ("Plugin|MobAiPlugin|ShowPetUi" !== ee)
-           if (ee !== Be)
-             if (ee !== Ee) Promise.all([Pe.e(126), Pe.e(127), Pe.e(123), Pe.e(124), Pe.e(263)]).then((() => Pe(55165))).then((Pe => {
-               let {
-                 runClientGameMessage: Be
-               } = Pe;
-               Be(ee, Me)
-             })).catch((Me => {
-               console.error(`Game message ${ee} failed`, Me)
-             }));
-             else {
-               const Be = Fe(Me);
-               if (null === Be) return;
-               Promise.all([Pe.e(147), Pe.e(636)]).then((() => Pe(55162))).then((ee => {
-                 let {
- ... (56 more removed lines; see GitHub link above)
+       const tr = () => {
+         if (function(rr) {
+             return "loaded" === rr.state() && !rr.playing() && !rr._playLock
+           }(rr)) {
+           for (const Lr of sr) rr.off(Lr, tr);
+           rr.unload(), null === Lr || void 0 === Lr || Lr()
+         }
+       };
+       for (const pr of sr) rr.on(pr, tr);
+       tr()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L4-L6)

```diff
-   43877: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       LobbyManageView: () => ZM
+   41452: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => br,
+       h: () => Kr
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L62` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L9-L10) · [Before (L8-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L8-L62)

```diff
-     var Be = Pe(59),
-       fe = Pe(1729),
-       Ee = Pe(39483),
-       Ne = Pe(3538),
-       Qe = Pe(3543),
-       Fe = Pe(3529),
-       ge = Pe(39093);
- 
-     function Ue() {
-       const [ee, Me] = (0, Be.useState)(new Map);
-       return {
-         get: Me => ee.get(Me),
-         hold: (0, Be.useCallback)(((ee, Pe, Be) => {
-           Me((Me => new Map(Me).set(ee, Pe))), Be.then((() => {
-             Me((Me => {
-               const Pe = new Map(Me);
- ... (39 more removed lines; see GitHub link above)
+     var pr = tr(3034);
+     let sr = null;
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L65-L75` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L13) · [Before (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L65-L75)

```diff
-       let {
-         status: Me
-       } = ee;
-       return (0, Je.jsx)("span", {
-         className: ke()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !Me.ok
-         }),
-         children: (0, Je.jsx)(oe.e, {
-           text: Me.text
-         })
-       })
+       return null !== sr && rr === sr
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L78-L638` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L16-L17) · [Before (L78-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L78-L638)

```diff
-     function le(ee) {
-       let {
-         names: Me,
-         cap: Pe,
-         filterFrom: fe,
-         moreLabel: Ee,
-         reveal: Ne = null,
-         renderRow: Qe
-       } = ee;
-       const {
-         t: Fe
-       } = (0, ie.A)(), [ge, Ue] = (0, Be.useState)(!1), [Ke, ke] = (0, Be.useState)(""), me = ge || null !== Ne && Me.indexOf(Ne) >= Pe, Re = (me || Me.length <= Pe) && null !== fe && Me.length > fe, ue = Ke.trim().toLowerCase();
-       let Ze = me ? Me : Me.slice(0, Pe);
-       return Re && "" !== ue && (Ze = Ze.filter((ee => ee.toLowerCase().includes(ue)))), (0, Je.jsxs)(Je.Fragment, {
-         children: [Re && (0, Je.jsx)(we.d, {
-           className: "LobbyManageFilter",
- ... (545 more removed lines; see GitHub link above)
+     function Cr() {
+       this.Q_ = !1, this.stopPropagation = !1, this.U_ = !1, this.disabled = !1
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L640-L661` → after: `L19-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L19-L36) · [Before (L640-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L640-L661)

```diff
- 
-     function he(ee) {
-       let {
-         manage: Me,
-         listing: Pe
-       } = ee;
-       const {
-         t: Be
-       } = (0, ie.A)(), Ee = (ee, Pe) => ((0, fe.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: ee
-       }), Me.send({
-         type: "setListing",
-         field: ee,
-         value: Pe
-       }, `listing:${ee}`)), Ne = ee => {
- ... (6 more removed lines; see GitHub link above)
+     class br {
+       constructor(rr, Lr) {
+         this.version = "0.7.0";
+         var tr = Object.assign({}, new Cr, Lr || {});
+         this.element = rr || document, this.Q_ = !!tr.Q_, this.stopPropagation = !!tr.stopPropagation, this.U_ = !!tr.U_, this.disabled = !!tr.disabled, this.filterEvents = (rr, Lr) => !0, this.ignoreEvent = rr => !1, this.down = new pr.EventEmitter, this.up = new pr.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           Jpr: 0,
+           Wpr: 0,
+           Ppr: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? Sr(this) : document.addEventListener("DOMContentLoaded", (rr => {
+           Sr(this)
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L663-L733` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L38-L50) · [Before (L663-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L663-L733)

```diff
-       };
-       return (0, Je.jsxs)("div", {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, Je.jsx)(Oe.e, {
-           label: Be("lobbyManage:inWorldsList")
-         }), (0, Je.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, Je.jsx)("div", {
-             className: "SliderText",
-             children: Be("lobbyManage:description")
-           }), (0, Je.jsx)(Ge, {
-             value: Pe.description,
-             ariaLabel: Be("lobbyManage:description"),
-             wide: !0,
-             onSave: ee => Ee("description", ee)
-           })]
- ... (55 more removed lines; see GitHub link above)
+       }
+       bind(rr) {
+         for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
+         tr.forEach((Lr => {
+           var tr = this._keyBindmap[Lr] || [];
+           tr.includes(rr) || (tr.push(rr), this._keyBindmap[Lr] = tr)
+         })), this.state[rr] = !!this.state[rr], this.pressCount[rr] = this.pressCount[rr] || 0, this.releaseCount[rr] = this.releaseCount[rr] || 0
+       }
+       unbind(rr) {
+         for (var Lr in this._keyBindmap) {
+           var tr = this._keyBindmap[Lr],
+             pr = tr.indexOf(rr);
+           pr > -1 && tr.splice(pr, 1)
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L735-L745` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L52-L58) · [Before (L735-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L735-L745)

```diff
-       }), []), (0, Je.jsx)("input", {
-         ref: Ee,
-         type: "color",
-         className: "LobbyManageColour",
-         defaultValue: Me,
-         "aria-label": Pe,
-         onInput: () => {
-           Fe.current = !0
-         },
-         onBlur: ee => {
-           ge(ee.currentTarget)
+       }
+       getBindings() {
+         var rr = {};
+         for (var Lr in this._keyBindmap) {
+           this._keyBindmap[Lr].forEach((tr => {
+             rr[tr] = rr[tr] || [], rr[tr].push(Lr)
+           }))
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1008-L1175` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L61-L64) · [Before (L1008-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1008-L1175)

```diff
-       }(ee.label)))), ue = fe && (0, Je.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, Je.jsx)(Xe, {
-           status: fe
-         })
-       }), Ze = (0, Je.jsxs)("div", {
-         className: "SliderText",
-         children: [ke, void 0 !== de && (0, Je.jsx)(EM.d, {
-           className: "SettingsTextInputCircleInfo",
-           hoverInfo: de
-         })]
-       });
-       return "toggle" === Pe.kind ? (0, Je.jsxs)(Je.Fragment, {
-         children: [(0, Je.jsx)(fM.d, {
-           label: ke,
-           checked: !0 === Be,
- ... (152 more removed lines; see GitHub link above)
+       }
+       ON() {
+         kr(this.K9), kr(this.pressCount), kr(this.releaseCount)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1179-L1190` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L68) · [Before (L1179-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1179-L1190)

```diff
-       return ee.flatMap((ee => {
-         let {
-           items: Me
-         } = ee;
-         return Me.flatMap((ee => {
-           let {
-             rule: Me,
-             children: Pe
-           } = ee;
-           return [Me, ...Pe]
-         }))
-       }))
+       for (var Lr in rr) rr[Lr] = 0
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1194-L1242` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L72-L74) · [Before (L1194-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1194-L1242)

```diff
-       let {
-         manage: Me,
-         rowsShown: Pe
-       } = ee;
-       const {
-         t: Ee
-       } = (0, ie.A)(), Ne = (0, Ze.h)("hiddenPlayerNames"), {
-         rules: Qe
-       } = Me.state, Fe = Ue(), ge = ee => {
-         const Me = Fe.get(ee.key);
-         return void 0 === Me ? ee.value : Me
-       }, Ke = UM(Qe, ge), [ke] = (0, Be.useState)((() => KM(Ke).map((ee => ee.key)))), de = Pe === 1 / 0 ? null : new Set(ke.slice(0, Pe)), me = ee => null === de || de.has(ee.key), {
-         hold: Re
-       } = Fe, ue = (0, Be.useCallback)(((ee, Pe) => {
-         (0, fe.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (33 more removed lines; see GitHub link above)
+       window.addEventListener("keydown", er.bind(null, rr, !0), !1), window.addEventListener("keyup", er.bind(null, rr, !1), !1);
+       var Lr = {
+         passive: !0
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1244-L1273` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L76-L78) · [Before (L1244-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1244-L1273)

```diff
-       return (0, Je.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: Ke.map((ee => {
-           let {
-             group: Me,
-             title: Pe,
-             items: fe
-           } = ee;
-           const Ne = fe.filter((ee => {
-             let {
-               rule: Me
-             } = ee;
-             return me(Me)
-           }));
-           return 0 === Ne.length ? null : (0, Je.jsxs)(Be.Fragment, {
-             children: [(0, Je.jsx)(Oe.e, {
- ... (14 more removed lines; see GitHub link above)
+       rr.element.addEventListener("touchstart", qr.bind(void 0, rr), {
+         passive: !1
+       }), rr.element.addEventListener("touchend", ar.bind(void 0, rr), Lr), rr.element.addEventListener("mousedown", Zr.bind(null, rr, !0), Lr), window.document.addEventListener("mouseup", Zr.bind(null, rr, !1), Lr), rr.element.addEventListener("touchmove", vr.bind(null, rr), Lr) … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1275-L1319` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L80-L82) · [Before (L1275-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1275-L1319)

```diff
-     const iM = {
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
- ... (29 more removed lines; see GitHub link above)
+     var Rr = 0,
+       Nr = 0,
+       yr = null;
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1321-L1491` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L84-L85) · [Before (L1321-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1321-L1491)

```diff
-     function OM(ee) {
-       let {
-         page: Me
-       } = ee;
-       const {
-         t: Pe
-       } = (0, ie.A)(), Be = iM[Me];
-       return (0, Je.jsxs)(Je.Fragment, {
-         children: [(0, Je.jsx)(de.c, {
-           name: Be.icon
-         }), " ", (0, Je.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: Pe(Be.title)
-         })]
-       })
-     }
- ... (155 more removed lines; see GitHub link above)
+     function qr(rr, Lr) {
+       Lr.preventDefault(), Br(Lr)
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1495-L1497` → after: `L89-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L89-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L89-L96) · [Before (L1495-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1495-L1497)

```diff
-       return void 0 === (null === ee || void 0 === ee ? void 0 : ee.page) ? null : {
-         page: ee.page,
-         seq: ee.seq
+       let Lr = !1;
+       for (let tr = 0; tr < rr.touches.length; ++tr)
+         if (rr.touches[tr].identifier === yr) {
+           Lr = !0;
+           break
+         } if (!Lr) {
+         const Lr = rr.changedTouches[0];
+         Rr = Lr.clientX, Nr = Lr.clientY, yr = Lr.identifier
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1501-L1555` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L100-L101) · [Before (L1501-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1501-L1555)

```diff
-     function ZM(ee) {
-       let {
-         leaderboard: Me
-       } = ee;
-       const Pe = function() {
-           const ee = (0, Fe.k)("lobbyManage"),
-             [Me, Pe] = (0, Be.useReducer)((ee => ee + 1), 0),
-             [fe] = (0, Be.useState)((() => new ge.d(Pe)));
-           return (0, Be.useEffect)((() => {
-             const ee = fe.nextDeadline();
-             if (null === ee) return;
-             const Me = setTimeout((() => {
-               fe.expire(Date.now()), Pe()
-             }), Math.max(0, ee - Date.now()));
-             return () => {
-               clearTimeout(Me)
- ... (39 more removed lines; see GitHub link above)
+     function ar(rr, Lr) {
+       for (var tr = Lr.changedTouches, pr = 0; pr < tr.length; ++pr) tr[pr].identifier === yr && (yr = null)
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1569-L1646` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L104-L108) · [Before (L1569-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1569-L1646)

```diff
-     function Fe(ee) {
-       const Me = ++Qe;
-       return new Promise((Pe => {
-         const Qe = Me => {
-             Fe(), clearTimeout(ge), !1 === (null === Me || void 0 === Me ? void 0 : Me.ok) && (0, Be.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: ee.type
-             }), Pe(Me)
-           },
-           Fe = fe.e.subscribe("lobbyManage", (ee => {
-             const Pe = function(ee, Me) {
-               var Pe;
-               return null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.results.find((ee => ee.requestId === Me))) && void 0 !== Pe ? Pe : null
-             }(ee, Me);
-             null !== Pe && Qe(Pe)
-           })),
- ... (62 more removed lines; see GitHub link above)
+     function er(rr, Lr, tr) {
+       if (!rr.ignoreEvent(tr)) try {
+         lr(rr, tr), Lr && tr.isTrusted && !tr.repeat && rr._keyStates[tr.code] && fr(rr, tr.code)
+       } finally {
+         ur(tr.code, Lr, rr, tr)
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1663-L1666` → after: `L113-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L113-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L113-L127) · [Before (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1663-L1666)

```diff
-       const Be = ee.filter((ee => ee.name !== Me)),
-         fe = Be.filter((ee => "none" === ee.role)).sort(((ee, Me) => Me.at - ee.at)),
-         Ee = Be.filter((ee => "none" !== ee.role)).sort(((ee, Me) => Pe.indexOf(ee.role) - Pe.indexOf(Me.role) || Me.at - ee.at));
-       return [...ee.some((ee => ee.name === Me)) && null !== Me ? [Me] : [], ...[...fe, ...Ee].map((ee => ee.name))]
+       if (!rr.ignoreEvent(tr)) try {
+         lr(rr, tr)
+       } finally {
+         ! function(rr, Lr, tr) {
+           if ("pointerId" in tr)
+             if (Lr) {
+               if (null !== rr._touches.currID) return;
+               rr._touches.currID = tr.pointerId
+             } else {
+               if (rr._touches.currID !== tr.pointerId) return;
+               rr._touches.currID = null
+             } var pr = "button" in tr ? tr.button + 1 : 1;
+           ur("Mouse" + pr, Lr, rr, tr)
+         }(rr, Lr, tr)
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1670-L1675` → after: `L131-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L131-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L131-L143) · [Before (L1670-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1670-L1675)

```diff
-       const Pe = ee.banned.map((ee => ee.name)),
-         Be = new Set(Pe);
-       return {
-         here: fe(ee.here, Me, ee.roles.map((ee => ee.role))),
-         away: ee.away.filter((ee => !Be.has(ee.name))).map((ee => ee.name)),
-         banned: Pe
+       var tr = Lr.movementX || Lr.mozMovementX || 0,
+         pr = Lr.movementY || Lr.mozMovementY || 0;
+       if (Lr.touches && 0 === (tr | pr)) {
+         var sr = function(rr) {
+           Br(rr);
+           for (let Lr = 0; Lr < rr.changedTouches.length; ++Lr)
+             if (rr.changedTouches[Lr].identifier == yr) {
+               const tr = rr.changedTouches[Lr],
+                 pr = [tr.clientX - Rr, tr.clientY - Nr];
+               return Rr = tr.clientX, Nr = tr.clientY, pr
+             } return console.error(`Did not find touch id ${yr}`), [0, 0]
+         }(Lr);
+         tr = sr[0], pr = sr[1]
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1679-L1690` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L148-L159) · [Before (L1679-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1679-L1690)

```diff
-     function Ne(ee, Me, Pe) {
-       const Be = new Set([...ee.here, ...ee.away, ...ee.banned]),
-         fe = Ee(Me, Pe),
-         Ne = Me => {
-           const Pe = fe[Me].filter((ee => !Be.has(ee)));
-           for (const ee of Pe) Be.add(ee);
-           return [...ee[Me], ...Pe]
-         };
-       return {
-         here: Ne("here"),
-         away: Ne("away"),
-         banned: Ne("banned")
+     function wr(rr, Lr) {
+       lr(rr, Lr);
+       var tr = 1;
+       switch (Lr.deltaMode) {
+         case 0:
+           tr = 1;
+           break;
+         case 1:
+           tr = 12;
+           break;
+         case 2:
+           tr = rr.element.clientHeight || window.innerHeight
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1695-L1719` → after: `L165-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L165-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L165-L175) · [Before (L1695-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1695-L1719)

```diff
-       const Pe = ee.here.find((ee => ee.name === Me));
-       if (Pe) return {
-         section: "here",
-         player: Pe
-       };
-       const Be = ee.banned.find((ee => ee.name === Me));
-       if (Be) return {
-         section: "banned",
-         bannedAt: Be.at
-       };
-       const fe = ee.away.find((ee => ee.name === Me));
-       return fe ? {
-         section: "away",
-         player: fe
-       } : {
-         section: "gone"
- ... (9 more removed lines; see GitHub link above)
+       if (!rr.U_) return Lr.preventDefault(), !1
+     }
+     var jr = {
+       AltLeft: "altKey",
+       AltRight: "altKey",
+       ControlLeft: "ctrlKey",
+       ControlRight: "ctrlKey",
+       ShiftLeft: "shiftKey",
+       ShiftRight: "shiftKey",
+       MetaLeft: "metaKey",
+       MetaRight: "metaKey"
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1722-L1724` → after: `L178-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L178-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L178-L199) · [Before (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1722-L1724)

```diff
-     function ge(ee) {
-       const Me = ee.can.roles.filter((Me => "none" !== Me || "none" !== ee.role));
-       return Me.some((Me => Me !== ee.role)) ? Me : []
+     function gr(rr, Lr) {
+       return !!rr[jr[Lr]] || ("AltRight" === Lr || "ControlLeft" === Lr) && "function" === typeof rr.getModifierState && !0 === rr.getModifierState("AltGraph")
+     }
+ 
+     function cr(rr, Lr) {
+       for (var tr in rr._modifiersHeldThroughBlur = {}, jr) rr._keyStates[tr] && (rr._modifiersHeldThroughBlur[tr] = !0);
+       Lr && Lr.isTrusted && function() {
+         try {
+           return window.self !== window.top
+         } catch (rr) {
+           return !0
+         }
+       }() && (clearTimeout(rr._blurRelease), rr._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var Lr in rr._modifiersHeldThroughBlur = {}, rr._keyStates) rr._keyStates[Lr] && !/^Mouse\d/.test(Lr) && fr(rr, Lr)
+       }), 0))
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1728-L1742` → after: `L203-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L203-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L203-L213) · [Before (L1728-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1728-L1742)

```diff
-       if ("banned" === ee.section) return {
-         ...Fe,
-         unban: !0
-       };
-       if ("gone" === ee.section) return Fe;
-       const {
-         player: Pe
-       } = ee, Be = "here" === ee.section, fe = ge(Pe), Ee = Be && Me && null !== Pe.gamemode && Pe.can.gamemode;
-       return {
-         gamemode: Ee,
-         roles: fe,
-         fixedRole: 0 !== fe.length || "none" === Pe.role && !Ee ? null : Pe.role,
-         kick: Be && Pe.can.kick,
-         ban: Pe.can.ban,
-         unban: !1
+       const tr = {
+           code: Lr,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         pr = sr;
+       sr = tr;
+       try {
+         ur(Lr, !1, rr, tr)
+       } finally {
+         sr = pr
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1747` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L237) · [Before (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1747)

```diff
-       return ee.here.filter((ee => ee.name !== Me && "none" === ee.role && ee.can.kick)).length
+       return rr ? !Lr : Lr
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1750` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L240) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1750)

```diff
-   39252: (ee, Me, Pe) => {
+   38884: (rr, Lr, tr) => {
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1752` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L242-L243) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1752)

```diff
-       b: () => Ke
+       b: () => ar,
+       d: () => er
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1754-L1755` → after: `L245-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L245-L250) · [Before (L1754-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1754-L1755)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
+     var pr = tr(72),
+       sr = tr(1669),
+       Kr = tr(2282),
+       Cr = tr(38878),
+       br = tr(674),
+       kr = tr(1218),
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1757-L1761` → after: `L252-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L252-L263) · [Before (L1757-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1757-L1761)

```diff
-       Ne = Pe(1951),
-       Qe = Pe(1702),
-       Fe = Pe(1576),
-       ge = Pe(1585),
-       Ue = Pe(1456);
+       Rr = tr(1423);
+     const Nr = [yr()];
+ 
+     function yr() {
+       return {
+         source: null,
+         direction: null,
+         mV: null,
+         timeout: void 0,
+         writtenAngle: null
+       }
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1764-L1778` → after: `L266-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L266-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L266-L304) · [Before (L1764-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1764-L1778)

```diff
-       let {
-         label: Me,
-         icon: Pe,
-         placeholder: fe,
-         onSubmit: Ke
-       } = ee;
-       const ke = (0, Be.useRef)(null),
-         [ie, de] = (0, Be.useState)(""),
-         [me, Oe] = (0, Be.useState)("Enter"),
-         [Re, ue] = (0, Be.useState)(null);
-       (0, Be.useEffect)((() => {
-         if ("Success" !== me && "Error" !== me) return;
-         const ee = setTimeout((() => {
-           "Success" === me && ke.current && (ke.current.value = "", de("")), Oe("Enter")
-         }), "Success" === me ? 1e3 : 4e3);
+       return Nr.find((Lr => null !== Lr.source && Lr.source === rr))
+     }
+ 
+     function Br(rr) {
+       clearTimeout(rr.timeout), rr.source = null, rr.direction = null, rr.writtenAngle = null, rr.mV && (rr.mV.style.rotate = "")
+     }
+     const ar = (0, pr.memo)((function() {
+       const [, rr] = (0, pr.useReducer)((rr => rr + 1), 0);
+       return (0, sr.d)("damagedByOtherPlayer", (Lr => {
+         let {
+           CL: tr,
+           direction: pr
+         } = Lr;
+         const sr = tr || "nonDirectional",
+           Kr = function(rr) {
+             var Lr;
+ ... (23 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1780` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L306) · [Before (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1780)

```diff
-           clearTimeout(ee)
+           rr(), Nr.forEach(Br)
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1782-L1820` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L308-L318) · [Before (L1782-L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1782-L1820)

```diff
-       }), [me]);
-       const Ze = () => {
-         const ee = ie.trim();
-         "" !== ee && "Enter" === me && (Oe("Loading"), Ke(ee).then((ee => {
-           ke.current && ("error" in ee ? null === ee.error ? Oe("Enter") : (ue(ee.error), Oe("Error")) : Oe("Success"))
-         })))
-       };
-       return (0, Ue.jsxs)("div", {
-         className: "PlayerNameField",
-         onKeyDown: ee => {
-           ee.target === ke.current && "Escape" !== ee.key && ee.stopPropagation()
-         },
-         children: [(0, Ue.jsxs)("div", {
-           className: Ee()("AddFriendBodyOverlay", `AddFriendBodyOverlay${me}`),
-           children: ["Loading" === me && (0, Ue.jsx)(Fe.d, {}), "Success" === me && (0, Ue.jsx)(ge.c, {
-             name: "check"
- ... (23 more removed lines; see GitHub link above)
+       }), []), (0, Rr.jsx)("div", {
+         className: "DirectionalDamage",
+         children: Nr.map(((rr, Lr) => (0, Rr.jsx)("div", {
+           ref: Lr => {
+             rr.mV = Lr
+           },
+           className: Sr()("DamageIndicator", {
+             DamageIndicatorFullCircle: (0, br.R)(rr.direction),
+             DamageIndicatorIdle: null === rr.source
+           })
+         }, Lr)))
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1824` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L330) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1824)

```diff
-   39234: (ee, Me, Pe) => {
+   38889: (rr, Lr, tr) => {
```

#### 32. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1826` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L332-L333) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1826)

```diff
-       b: () => Ke
+       d: () => Hr,
+       g: () => fr
```

#### 33. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1828-L1840` → after: `L335-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L335-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L335-L362) · [Before (L1828-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1828-L1840)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe),
-       Ne = Pe(1355),
-       Qe = Pe(1585),
-       Fe = Pe(1456);
-     const ge = {
-         unlisted: "link",
-         public: "globe",
-         whitelist: "user-check",
-         private: "lock"
-       },
-       Ue = ["unlisted", "public", "whitelist", "private"];
+     var pr = tr(72),
+       sr = tr(26),
+       Kr = tr(38878),
+       Cr = tr(38897),
+       br = tr(38629),
+       kr = tr(38735),
+       Sr = tr(2237),
+       Rr = tr(2282),
+       Nr = tr(1423);
+     const yr = 20 * Math.PI / 180,
+       qr = new Map,
+       Br = 25 * Math.PI / 180,
+       ar = Array.from({
+         length: 6
+       }, (() => ({
+         kind: null,
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1843-L1893` → after: `L365-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L365-L379) · [Before (L1843-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1843-L1893)

```diff
-       let {
-         visibility: Me,
-         onPick: Pe
-       } = ee;
-       const {
-         t: fe
-       } = (0, Ne.A)(), Ke = (0, Be.useRef)([]);
-       return (0, Fe.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": fe("worldSocial:whoCanJoin"),
-         children: Ue.map(((ee, Be) => {
-           const Ne = ee === Me;
-           return (0, Fe.jsxs)("button", {
-             ref: ee => {
-               Ke.current[Be] = ee
- ... (35 more removed lines; see GitHub link above)
+       const Lr = "combat" === rr.kind || "explosion" === rr.kind,
+         tr = null !== Zr && null !== rr.writtenAngle && function(rr, Lr, tr, pr) {
+           const sr = Lr.width / 3.8,
+             Kr = (pr ? .7 : .35) * sr + 1,
+             Cr = (pr ? .175 : .1) * sr + 1,
+             br = Lr.width / 2 - Cr,
+             kr = Math.sin(rr),
+             Sr = Math.cos(rr),
+             Rr = Lr.left + Lr.width / 2 + kr * br,
+             Nr = Lr.top + Lr.height / 2 - Sr * br,
+             yr = Math.abs(Sr) * Kr + Math.abs(kr) * Cr,
+             qr = Math.abs(kr) * Kr + Math.abs(Sr) * Cr;
+           return tr.some((rr => Rr + yr > rr.left - wr && Rr - yr < rr.right + wr && Nr + qr > rr.top - wr && Nr - qr < rr.bottom + wr))
+         }(rr.writtenAngle, Zr, vr, Lr);
+       tr !== rr.away && rr.mV && (rr.away = tr, rr.mV.classList.toggle("SoundCueAway", tr))
```

#### 35. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1895-L1903` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L381) · [Before (L1895-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1895-L1903)

```diff
-   },
-   39245: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Qe
-     });
-     var Be = Pe(1355),
-       fe = Pe(3875),
-       Ee = Pe(5298),
-       Ne = Pe(1456);
+     let jr = 0;
```

#### 36. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1906-L1942` → after: `L384-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L384-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L384-L416) · [Before (L1906-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1906-L1942)

```diff
-       let {
-         IK: Me,
-         children: Pe,
-         ...Qe
-       } = ee;
-       const {
-         t: Fe
-       } = (0, Be.A)();
-       return (0, Ne.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           Me.onChange(!Me.on)
-         },
-         children: (0, Ne.jsx)(fe.e, {
-           ...Qe,
-           opensProfileCard: !1,
- ... (21 more removed lines; see GitHub link above)
+       var Lr;
+       clearTimeout(rr.timeout), null === (Lr = rr.fade) || void 0 === Lr || Lr.cancel(), rr.fade = null, rr.kind = null, rr.writtenAngle = null, rr.away = !1, rr.mV && (rr.mV.className = "SoundCue SoundCueIdle", rr.mV.style.rotate = "")
+     }
+ 
+     function cr(rr, Lr) {
+       var tr, pr, sr;
+       const Kr = performance.now();
+       if (Math.abs((0, Cr.I)(jr, Lr)) < yr || Kr - (null !== (tr = qr.get(rr)) && void 0 !== tr ? tr : -1 / 0) < 250) return;
+       qr.set(rr, Kr), null === (pr = er) || void 0 === pr || pr();
+       const br = function(rr, Lr) {
+           const tr = ar.find((tr => tr.kind === rr && Math.abs((0, Cr.I)(tr.direction, Lr)) < Br));
+           if (tr) return tr;
+           return ar.find((rr => null === rr.kind)) || ar.reduce(((rr, Lr) => Lr.shownAt < rr.shownAt ? Lr : rr))
+         }(rr, Lr),
+         kr = br.mV;
+       kr && (clearTimeout(br.timeout), null === (sr = br.fade) || void 0 === sr || sr.cancel(), br.kind = rr, br.direction = Lr, br.shownAt = Kr, kr.className = `SoundCue SoundCue-${rr}`, br.away = !1, lr(br, jr), xr(br), br.fade = kr.animate([{
+ ... (17 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1962-L2019` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L420-L421) · [Before (L1962-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L1962-L2019)

```diff
-       let {
-         worldCode: Me,
-         message: Pe
-       } = ee;
-       const {
-         t: de
-       } = (0, fe.A)(), {
-         isTouchScreen: me
-       } = (0, Qe.o)(["isTouchScreen"]), Oe = Ne.featureFlags.canUseInviteLinks, Re = (0, Ue.i)(Oe && null === Pe), [ue, Ze] = (0, ge.g)(), Se = (0, Be.useRef)(null);
-       if (null !== Pe) return (0, ie.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, ie.jsx)(ke.c, {
-           name: "lock"
-         }), (0, ie.jsx)("span", {
-           children: Pe
-         })]
- ... (42 more removed lines; see GitHub link above)
+       jr = rr;
+       for (const Lr of ar) null !== Lr.kind && lr(Lr, rr)
```

#### 38. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2022` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L480) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2022)

```diff
-   39241: (ee, Me, Pe) => {
+   38735: (rr, Lr, tr) => {
```

#### 39. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2025-L2026` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L483-L484) · [Before (L2025-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2025-L2026)

```diff
-       e: () => ke,
-       h: () => Ke
+       f: () => br,
+       j: () => Sr
```

#### 40. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2028-L2035` → after: `L486-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L486-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L486-L488) · [Before (L2028-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2028-L2035)

```diff
-     var Be = Pe(651),
-       fe = Pe(1355),
-       Ee = Pe(1907),
-       Ne = Pe(3875),
-       Qe = Pe(3820),
-       Fe = Pe(1702),
-       ge = Pe(39245),
-       Ue = Pe(1456);
+     var pr = tr(72);
+     const sr = new Set,
+       Kr = new Set;
```

#### 41. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2037-L2048` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L490-L491) · [Before (L2037-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2037-L2048)

```diff
-     function Ke(ee, Me) {
-       var Pe;
-       return {
-         isError: !1,
-         name: ee,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== Me && void 0 !== Me ? Me : {},
-         nameColour: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.nameColour) && void 0 !== Pe ? Pe : Be.c,
-         location: {
-           status: "offline"
-         }
-       }
+     function Cr() {
+       for (const rr of Kr) rr()
```

#### 42. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2052-L2094` → after: `L495-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L495-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L495-L526) · [Before (L2052-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2052-L2094)

```diff
-       let {
-         player: Me,
-         isFriend: Pe = !1,
-         status: Be,
-         showLocation: Fe = void 0 === Be,
-         IK: Ke,
-         onSendFriendRequest: ke,
-         actions: ie,
-         zIndex: de
-       } = ee;
-       const {
-         t: me
-       } = (0, fe.A)();
-       let Oe = Be;
-       null !== Ke && void 0 !== Ke && Ke.on && (Oe = (0, Ue.jsxs)(Ue.Fragment, {
-         children: [null !== Be && void 0 !== Be ? Be : (0, Ue.jsx)(Qe.d, {
- ... (27 more removed lines; see GitHub link above)
+       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, pr.useEffect)((() => rr ? function() {
+         const rr = {
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
+         };
+         return sr.add(rr), Cr(), () => {
+           sr.delete(rr) && Cr()
+         }
+       }(Lr) : void 0), [rr, Lr]), (0, pr.useEffect)((() => {
+         rr && Cr()
+       }), [rr, tr])
+     }
+ 
+     function kr() {
+       const rr = [];
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2098-L2123` → after: `L530-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L530-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L530-L532) · [Before (L2098-L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2098-L2123)

```diff
-       let {
-         row: Me,
-         IK: Pe,
-         canInvite: Be,
-         invited: Ee,
-         onInvite: Ne,
-         zIndex: Qe
-       } = ee;
-       const {
-         t: ge
-       } = (0, fe.A)(), Ke = "online" === Me.place ? Fe.h : Fe.k;
-       return (0, Ue.jsx)(ke, {
-         player: Me.friend,
-         isFriend: !0,
-         status: "here" === Me.place ? ge("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
- ... (10 more removed lines; see GitHub link above)
+       return Kr.add(rr), () => {
+         Kr.delete(rr)
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2126` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L535) · [Before (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2126)

```diff
-   39215: (ee, Me, Pe) => {
+   38707: (rr, Lr, tr) => {
```

#### 45. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2128-L2130` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L537-L538) · [Before (L2128-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2128-L2130)

```diff
-       e: () => Fe,
-       h: () => Ne,
-       k: () => ge
+       c: () => sr,
+       d: () => Kr
```

#### 46. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2132-L2134` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L540) · [Before (L2132-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2132-L2134)

```diff
-     var Be = Pe(59),
-       fe = Pe(5564),
-       Ee = Pe(2193);
+     let pr = !1;
```

#### 47. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2136-L2144` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L542-L543) · [Before (L2136-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2136-L2144)

```diff
-     function Ne(ee) {
-       const Me = {
-         lobbyName: ee,
-         answer: null,
-         response: fe.c.getSocialSettings(ee)
-       };
-       return Me.response.then((ee => {
-         Me.answer = ee
-       })), Me
+     function sr() {
+       return pr
```

#### 48. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2149` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L547) · [Before (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2149)

```diff
-       Qe.set(ee.lobbyName, ee)
+       return pr !== rr && (pr = rr, !0)
```

#### 49. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2151-L2178` → after: `L549-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L549-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L549-L614) · [Before (L2151-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2151-L2178)

```diff
- 
-     function ge(ee) {
-       const [Me] = (0, Be.useState)((() => function(ee) {
-         var Me;
-         const Pe = null !== (Me = Qe.get(ee)) && void 0 !== Me ? Me : null;
-         return null !== Pe && void 0 !== Pe && Pe.answer && "error" in Pe.answer ? null : Pe
-       }(ee))), [Pe, Ne] = (0, Be.useState)((() => null !== Me && void 0 !== Me && Me.answer && "settings" in Me.answer ? Me.answer.settings : null)), [Fe, ge] = (0, Be.useState)(!0), [Ue, Ke] = (0, Be.useState)(null !== Pe), ke = (0, Be.useRef)(Pe);
-       ke.current = Pe;
-       const ie = (0, Be.useRef)(0),
-         de = (0, Be.useRef)(0),
-         me = (0, Be.useRef)(!1),
-         Oe = (0, Be.useRef)(!0),
-         Re = (0, Be.useCallback)((async Me => {
-           const Pe = ++ie.current,
-             Be = await (null !== Me && void 0 !== Me ? Me : fe.c.getSocialSettings(ee));
-           Oe.current && Pe === ie.current && (Ke(!0), ge(!1), "error" in Be || Ne(Be.settings))
- ... (12 more removed lines; see GitHub link above)
+   },
+   43434: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       startPadGameplay: () => jr
+     });
+     tr(43318);
+     var pr = tr(43326),
+       sr = tr(2704),
+       Kr = tr(26),
+       Cr = tr(41409),
+       br = tr(2587),
+       kr = tr(41438),
+       Sr = tr(33),
+       Rr = tr(2600),
+       Nr = tr(40685),
+       yr = tr(10268),
+ ... (50 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2180-L2206` → after: `L616-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L616-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L616-L645) · [Before (L2180-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2180-L2206)

```diff
-       return {
-         settings: Pe,
-         loading: Fe,
-         answered: Ue,
-         retry: ue,
-         refresh: Ze,
-         change: async function(Me, Pe) {
-           let {
-             quiet: Be = !1,
-             onAnswer: Ne
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const Qe = ke.current;
-           if (null === Qe) return !1;
-           Se(Pe(Qe)), de.current > 0 && (me.current = !0), de.current++;
-           const Fe = await fe.c.setSocialSettings(ee, Me);
-           de.current--;
- ... (11 more removed lines; see GitHub link above)
+     var xr = tr(43344);
+     tr(39914), tr(10159);
+     tr(10171).b;
+     const jr = () => {
+       const rr = (0, xr.d)((() => {
+           const rr = {
+             x: 0,
+             y: 0,
+             magnitude: 0,
+             headingOffset: 0,
+             jumpHeld: !1,
+             jumpPressedSinceTick: !1,
+             crouchHeld: !1,
+             running: !1,
+             sprintHeld: !1
+           };
+ ... (14 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2208-L2212` → after: `L647-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L647-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L647-L722) · [Before (L2208-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2208-L2212)

```diff
-             });
-           if (de.current > 0) return ge;
-           const Ue = me.current;
-           return me.current = !1, !Ue && "settings" in Fe ? Se(Fe.settings) : (Ue || Se(Qe), Re()), ge
-         }
+               sr.gamepad = rr
+             },
+             stopMoving: () => {
+               var Lr;
+               Object.assign(rr, {
+                 x: 0,
+                 y: 0,
+                 magnitude: 0,
+                 headingOffset: 0,
+                 jumpHeld: !1,
+                 jumpPressedSinceTick: !1,
+                 crouchHeld: !1,
+                 running: !1,
+                 sprintHeld: !1
+               });
+               const tr = null === (Lr = (0, Rr.g)()) || void 0 === Lr ? void 0 : Lr.vY.Fsr();
+ ... (60 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2216` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L726) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2216)

```diff
-   39256: (ee, Me, Pe) => {
+   38897: (rr, Lr, tr) => {
```

#### 53. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2218-L2219` → after: `L728-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L728-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L728-L738) · [Before (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2218-L2219)

```diff
-       c: () => Ne,
-       e: () => Ee
+       B: () => er,
+       E: () => Sr,
+       I: () => br,
+       M: () => Rr,
+       e: () => pr,
+       i: () => qr,
+       l: () => yr,
+       p: () => Cr,
+       r: () => ar,
+       v: () => Nr,
+       x: () => kr
```

#### 54. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2221-L2222` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L740-L742) · [Before (L2221-L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2221-L2222)

```diff
-     var Be = Pe(177);
-     const fe = new Map;
+     const pr = Math.PI / 2 - .001,
+       sr = 2 * Math.PI,
+       Kr = 1e-9;
```

#### 55. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2225-L2227` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L745) · [Before (L2225-L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2225-L2227)

```diff
-       var Pe;
-       const Be = null !== (Pe = fe.get(ee)) && void 0 !== Pe ? Pe : new Map;
-       Be.set(Me, Date.now()), fe.set(ee, Be)
+       Lr.heading = rr.heading, Lr.pitch = rr.pitch
```

#### 56. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2240-L2243` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L749-L750) · [Before (L2240-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2240-L2243)

```diff
-       const Pe = Me.toLowerCase();
-       for (const Be of ee)
-         if (Be.toLowerCase() === Pe) return !0;
-       return !1
+       const tr = Lr - rr;
+       return tr - sr * Math.floor((tr + Math.PI) / sr)
```

#### 57. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2247-L2260` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L754) · [Before (L2247-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2247-L2260)

```diff
-       const fe = [],
-         Ee = [],
-         Ne = [];
-       for (const Qe of ee) !Qe.isError && Qe.name && ("inGame" === Qe.location.status && Qe.location.inLobbyName === Me || Be(Pe, Qe.name) ? Ee.push({
-         friend: Qe,
-         place: "here"
-       }) : "offline" === Qe.location.status ? Ne.push({
-         friend: Qe,
-         place: "offline"
-       }) : fe.push({
-         friend: Qe,
-         place: "online"
-       }));
-       return [...fe, ...Ee, ...Ne]
+       return rr + br(rr, Lr) * tr
```

#### 58. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2263-L2267` → after: `L757-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L757-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L757-L760) · [Before (L2263-L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2263-L2267)

```diff
-     function Ee(ee, Me, Pe) {
-       const fe = [],
-         Ee = ee.flatMap((ee => "here" === ee.place ? [ee.friend.name] : []));
-       for (const Ne of [...Ee, ...Me]) Be(fe, Ne) || Be(Pe, Ne) || fe.push(Ne);
-       return fe
+     function Sr(rr) {
+       if (!Number.isFinite(rr)) return rr;
+       const Lr = rr - sr * Math.floor(rr / sr);
+       return Lr < sr ? Lr : 0
```

#### 59. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2271` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L764) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2271)

```diff
-       return null === ee || void 0 === ee || !ee.canManage || Be(ee.whitelist, Me) ? "none" : "whitelist" === ee.visibility ? "required" : "quiet"
+       return rr + br(rr, Lr)
```

#### 60. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2275-L2279` → after: `L768-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L768-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L768-L772) · [Before (L2275-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2275-L2279)

```diff
-       if (null === ee) return !0;
-       const {
-         visibility: Me
-       } = ee;
-       return "public" === Me || "unlisted" === Me || "whitelist" === Me && ee.canManage
+       return rr < .5 ? 4 * rr * rr * rr : 1 - (-2 * rr + 2) ** 3 / 2
+     }
+ 
+     function yr(rr) {
+       return Math.max(-pr, Math.min(pr, rr))
```

#### 61. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2283-L2293` → after: `L776-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L776-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L776-L782) · [Before (L2283-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2283-L2293)

```diff
-       if (Pe) {
-         const Pe = Me.filter((Me => !Be(ee.whitelist, Me)));
-         return {
-           ...ee,
-           whitelist: [...ee.whitelist, ...Pe]
-         }
-       }
-       return {
-         ...ee,
-         whitelist: ee.whitelist.filter((ee => !Be(Me, ee)))
-       }
+       const pr = Math.cos(Lr);
+       return tr[0] = pr * Math.sin(rr), tr[1] = -Math.sin(Lr), tr[2] = pr * Math.cos(rr), tr
+     }
+ 
+     function Br(rr, Lr, tr, pr) {
+       const sr = Math.sqrt(rr * rr + tr * tr);
+       return sr < Kr && Math.abs(Lr) < Kr || (sr >= Kr && (pr.heading = Math.atan2(rr, tr)), pr.pitch = yr(Math.atan2(-Lr, sr) + 0)), pr
```

#### 62. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2297-L2299` → after: `L786-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L786-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L786-L790) · [Before (L2297-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2297-L2299)

```diff
-       const Pe = [];
-       for (let Be = 0; Be < ee.length; Be += Me) Pe.push(ee.slice(Be, Be + Me));
-       return Pe
+       return Br(rr[0], rr[1], rr[2], Lr)
+     }
+ 
+     function er(rr, Lr, tr) {
+       return Br(Lr[0] - rr[0], Lr[1] - rr[1], Lr[2] - rr[2], tr)
```

#### 63. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2302-L2309` → after: `L795-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L795-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L795-L810) · [Before (L2302-L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2302-L2309)

```diff
-       c: () => Qe,
-       f: () => Ee,
-       g: () => fe,
-       i: () => Be,
-       l: () => ge,
-       n: () => Ne,
-       p: () => Fe
-     })
+       c: () => kr
+     });
+     var pr = tr(375),
+       sr = tr(26),
+       Kr = tr(38707),
+       Cr = tr(1864),
+       br = tr(2309);
+ 
+     function kr(rr, Lr) {
+       var tr, kr, Sr;
+       if (!sr.d.get("isKeydownEnabled") || rr.repeat) return;
+       const Rr = rr.code;
+       "Escape" === rr.key ? (0, Cr.j)(rr) : null !== (tr = br.u.OpenSettings) && void 0 !== tr && tr.includes(Rr) ? (0, Cr.P)(rr, pr.o.SETTINGS) : null !== (kr = br.u.OpenCharacterCustomization) && void 0 !== kr && kr.includes(Rr) ? (0, Kr.c)() || (0, Cr.P)(rr, pr.o.CUSTOMISATION … [truncated]
+         showDebugOverlay: !sr.d.get("showDebugOverlay")
+       })
+     }
```

#### 64. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2311` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L812) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2311)

```diff
-   39483: (ee, Me, Pe) => {
+   38997: (rr, Lr, tr) => {
```

#### 65. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2313` → after: `L814-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L814-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L814-L817) · [Before (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2313)

```diff
-       e: () => Ee
+       e: () => Br,
+       f: () => qr,
+       j: () => Nr,
+       l: () => yr
```

#### 66. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2315-L2316` → after: `L819-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L819-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L819-L869) · [Before (L2315-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2315-L2316)

```diff
-     var Be = Pe(59),
-       fe = Pe(3529);
+     const pr = "Plugin|SeasonPass|RewardsCredited",
+       sr = 40;
+     const Kr = "Plugin|RankBenefits|Popup",
+       Cr = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       br = 32;
+ 
+     function kr(rr) {
+       if ("object" !== typeof rr || null === rr) return null;
+       const {
+         benefit: Lr,
+         titleKey: tr,
+         textKey: pr,
+         params: sr,
+         lapsed: Kr,
+         textKeyNoPurchase: kr,
+         details: Sr,
+ ... (35 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2319-L2325` → after: `L872-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L872-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L872-L915) · [Before (L2319-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2319-L2325)

```diff
-       const ee = (0, fe.k)("lobbyLeaderboardInfo");
-       return (0, Be.useMemo)((() => function(ee) {
-         if (null === ee) return null;
-         const Me = Object.entries(ee),
-           Pe = Me.filter((ee => {
-             let [, Me] = ee;
-             return void 0 !== Me
+       const rr = Rr;
+       return Rr = null, rr
+     }
+ 
+     function qr(rr) {
+       return "refetchCode" === rr || "devDownloadJson" === rr || rr.startsWith("Plugin")
+     }
+ 
+     function Br(rr, Lr) {
+       if ("refetchCode" !== rr)
+         if ("Plugin|MobAiPlugin|ShowPetUi" !== rr)
+           if (rr !== pr)
+             if (rr !== Kr) Promise.all([tr.e(126), tr.e(127), tr.e(123), tr.e(124), tr.e(264)]).then((() => tr(54792))).then((tr => {
+               let {
+                 runClientGameMessage: pr
+               } = tr;
+ ... (28 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2327-L2331` → after: `L917-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L917-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/269.js#L917-L939) · [Before (L2327-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/269.js#L2327-L2331)

```diff
-         if (Pe.length === Me.length) return ee;
-         const Be = Object.fromEntries(Pe),
-           fe = Object.keys(ee).filter((ee => !Object.hasOwn(Be, ee)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${fe.join(", ")}`), Be
-       }(ee)), [ee])
+           return Lr.length > 0 ? Lr : null
+         }(Lr);
+         if (null === pr) return;
+         tr.e(636).then((() => tr(54786))).then((rr => {
+           let {
+             openSeasonPassRewardsCreditedPopup: Lr
+           } = rr;
+           Lr(pr)
+         })).catch((Lr => {
+           console.error(`Game message ${rr} failed`, Lr)
+         }))
+       } else Sr.l.qN("showPetUi", Lr);
+       else Sr.l.qN("refetchCode")
+     }
+   },
+   41338: (rr, Lr, tr) => {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L4-L1824) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   39398: (ee, Me, Pe) => {
+   43672: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       LobbyManageView: () => wL
+     });
+     var pr = tr(72),
+       sr = tr(1703),
+       Kr = tr(39192),
+       Cr = tr(3664),
+       br = tr(3669),
+       kr = tr(3644),
+       Sr = tr(38790);
+ 
+     function Rr() {
+       const [rr, Lr] = (0, pr.useState)(new Map);
+       return {
+         get: Lr => rr.get(Lr),
+ ... (1805 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6-L7` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1826) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L6-L7)

```diff
-       e: () => re,
-       i: () => Se
+       c: () => Nr
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9-L20` → after: `L1828-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1828-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1828-L1829) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L9-L20)

```diff
-     var Be = Pe(3285),
-       fe = Pe(1697),
-       Ee = Pe(59),
-       Ne = Pe(7631),
-       Qe = Pe(3138),
-       Fe = Pe(1465),
-       ge = Pe(2269),
-       Ue = Pe(2242),
-       Ke = Pe(1702),
-       ke = Pe(1355),
-       ie = Pe(39400),
-       de = Pe(1251),
+     var pr = tr(72),
+       sr = tr(1218),
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L22-L26` → after: `L1831-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1831-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1831-L1840) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L22-L26)

```diff
-       Oe = Pe(1540),
-       Re = Pe(1585),
-       ue = Pe(1442),
-       Ze = Pe(1456);
-     const Se = "SleepingOverlay";
+       Cr = tr(1317),
+       br = tr(1554),
+       kr = tr(1423);
+     const Sr = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+       },
+       Rr = ["unlisted", "public", "whitelist", "private"];
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L28` → after: `L1842-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1842-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1842-L1846) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L28)

```diff
-     function re() {
+     function Nr(rr) {
+       let {
+         visibility: Lr,
+         onPick: tr
+       } = rr;
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L31-L134` → after: `L1849-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1849-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1849-L1888) · [Before (L31-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L31-L134)

```diff
-       } = (0, ke.A)(), [Me, Pe] = (0, Ee.useState)(!1), [de, re] = (0, Ee.useState)(null), [De, be] = (0, Ee.useState)(1), [ve, ne] = (0, Ee.useState)(!1), [Ae, ae] = (0, Ee.useState)(!1), oe = (0, Ee.useRef)(0), we = (0, Ee.useRef)(!1), Je = (0, Ee.useRef)(!1), Xe = (0, Ee.useRe … [truncated]
- 
-       function Ge() {
-         const ee = null !== de && void 0 !== de ? de : "Rested Speed";
-         ge.gameBridge.send("wakeUp", Ae ? ee : null), le.current = null, Pe(!1), re(null), be(1), ne(!1), ae(!1)
-       }
- 
-       function Ve() {
-         return !ve && (Ge(), !0)
-       }
-       return (0, fe.h)("PlayerPhysicsTypeUpdate", (ee => {
-         ee !== le.current && (le.current = ee, ee === Ne.o.SLEEPING ? (Je.current || (oe.current = ge.gameBridge.lookup("cameraZoom", null), Je.current = !0), we.current = !0, ge.gameBridge.send("setCameraZoom", 3), Pe(!0), be(function() {
-           for (const ee of ge.gameBridge.lookup("blocksStandingOn", null)) {
-             if (ie.b.leafBeds.includes(ee)) return console.log(`Found leaf bed: ${ee}`), 1;
-             if (ie.b.woolBeds.includes(ee)) return console.log(`Found woold bed: ${ee}`), 2;
-             if (ie.b.strongBeds.includes(ee)) return console.log(`Found strong bed ${ee}`), 3
- ... (88 more removed lines; see GitHub link above)
+       } = (0, Cr.z)(), Nr = (0, pr.useRef)([]);
+       return (0, kr.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": sr("worldSocial:whoCanJoin"),
+         children: Rr.map(((rr, pr) => {
+           const Cr = rr === Lr;
+           return (0, kr.jsxs)("button", {
+             ref: rr => {
+               Nr.current[pr] = rr
+             },
+             type: "button",
+             className: Kr()("WorldSocialTile", {
+               WorldSocialTileSelected: Cr
+             }),
+             "aria-pressed": Cr,
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L137-L138` → after: `L1891-L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1891-L1892) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L137-L138)

```diff
-           })
-         })
+           }, rr)
+         }))
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L141` → after: `L1895-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1895-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1895-L1905) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L141)

```diff
-     const Ie = (0, Ee.memo)((function(ee) {
+   },
+   38942: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => br
+     });
+     var pr = tr(1317),
+       sr = tr(3994),
+       Kr = tr(5429),
+       Cr = tr(1423);
+ 
+     function br(rr) {
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L144-L146` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1909) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L144-L146)

```diff
-         restedEffect: Pe,
-         KN: Be,
-         setChosenRestedEffect: fe
+         ...br
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L148-L155` → after: `L1911-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1911-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1911-L1917) · [Before (L148-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L148-L155)

```diff
-       return Pe === Be ? (0, Ze.jsx)(Ke.o, {
-         onClick: ee => {
-           ee.stopPropagation()
-         },
-         children: Me
-       }) : (0, Ze.jsx)(Ke.k, {
-         onClick: ee => {
-           fe(Pe), ee.stopPropagation()
+       const {
+         t: kr
+       } = (0, pr.z)();
+       return (0, Cr.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           Lr.onChange(!Lr.on)
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L157` → after: `L1919-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1919-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1919-L1941) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L157)

```diff
-         children: Me
+         children: (0, Cr.jsx)(sr.g, {
+           ...br,
+           opensProfileCard: !1,
+           children: (0, Cr.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             onClick: rr => {
+               rr.stopPropagation()
+             },
+             children: [tr, (0, Cr.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, Cr.jsx)(Kr.b, {
+                 checked: Lr.on,
+                 disabled: !1,
+                 ariaLabel: kr("worldSocial:letJoin", {
+                   playerName: br.playerSocialPreview.name
+                 }),
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L159` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1943) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L159)

```diff
-     }))
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L161` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1945) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L161)

```diff
-   43573: (ee, Me, Pe) => {
+   38926: (rr, Lr, tr) => {
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L163` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1947) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L163)

```diff
-       c: () => he
+       b: () => Br
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L165` → after: `L1949-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1949-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1949-L1952) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L165)

```diff
-     var Be = Pe(24),
+     var pr = tr(72),
+       sr = tr(1317),
+       Kr = tr(2157),
+       Cr = tr(107),
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L167-L286` → after: `L1954-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1954-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1954-L1993) · [Before (L167-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L167-L286)

```diff
-       Ee = Pe(5148),
-       Ne = Pe(340),
-       Qe = Pe(1901),
-       Fe = Pe(9623),
-       ge = Pe(5178),
-       Ue = Pe(10139),
-       Ke = Pe(9652),
-       ke = Pe(9635),
-       ie = Pe(9656),
-       de = Pe(1646),
-       me = Pe(1955),
-       Oe = Pe(9665),
-       Re = Pe(10098),
-       ue = Pe(10256),
-       Ze = Pe(10150),
-       Se = Pe(10260),
- ... (104 more removed lines; see GitHub link above)
+       kr = tr(1703),
+       Sr = tr(4030),
+       Rr = tr(35831),
+       Nr = tr(1678),
+       yr = tr(1554),
+       qr = tr(1423);
+ 
+     function Br(rr) {
+       let {
+         worldCode: Lr,
+         message: tr
+       } = rr;
+       const {
+         t: Br
+       } = (0, sr.z)(), {
+         isTouchScreen: ar
+ ... (24 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L288-L470` → after: `L1995-L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L1995-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L1995-L2011) · [Before (L288-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L288-L470)

```diff
-         }
-       };
-     var we = Pe(9607);
-     var Je = Pe(43571),
-       Xe = Pe(10187),
-       le = Pe(3547),
-       Ge = Pe(9645),
-       Ve = Pe(10294);
-     var ye = Pe(43569),
-       Le = Pe(10302),
-       Ce = Pe(43582),
-       We = Pe(10273),
-       Ye = Pe(10194),
-       Te = Pe(10201),
-       xe = Pe(10203);
-     class He {
- ... (167 more removed lines; see GitHub link above)
+         }), (0, qr.jsxs)(Nr.d, {
+           className: "WorldSocialCopy",
+           disabled: null === jr,
+           onClick: () => {
+             null !== jr && (0, Sr.h)(jr, {
+               useShareSheet: gr,
+               onOutcome: rr => {
+                 if ((0, kr.reportAnalyticsClick)({
+                     id: "world_social.copy_link",
+                     value: "copied" !== rr || er ? rr : "code"
+                   }), "copied" === rr) wr();
+                 else if ("failed" === rr) {
+                   var Lr;
+                   null === (Lr = xr.current) || void 0 === Lr || Lr.focus(), Kr.g.showMessage({
+                     translationKey: "partyBar:copyFailed"
+                   })
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L472-L473` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2013) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L472-L473)

```diff
-               null !== De && (!Me.isHeld(fe) || ee.selectedSlotEmpty() ? Ae() : Be - De >= be && (Ae(), Pe.dropItem(!0)))
-             })(Me, Be, Pe), MM.update(Be, Me, Pe, pe()), ZM(Me, Pe)
+             })
```

#### 19. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L475-L514` → after: `L2015-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2015-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2015-L2020) · [Before (L475-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L475-L514)

```diff
-           rM = Ke.c.register({
-             name: "gameplay",
-             isActive: () => {
-               const Me = EM && "keyboardMouse" === Be.d.get("activeInputDevice") && !(0, ie.I)(),
-                 Pe = (0, ie.l)() ? [Je.b] : [];
-               return ((0, ie.l)() || Me) && (0, Oe.e)(Pe) && ee.hasPlayer()
-             },
-             onFrame: ee => {
-               const Me = performance.now(),
-                 Pe = (0, ke.i)(),
-                 Be = (0, ye.t)(ee, (0, ye.j)(Pe, (0, Fe.k)("pause"), (0, Le.d)().isSupported())),
-                 fe = (0, ye.i)(Be, Pe.swapSticks);
-               return (0, ie.l)() ? (QM = !1, (0, Oe.e)() ? (FM = !1, he.update(fe.look, Pe, Be.isHeld((0, Fe.k)("use"))), RM(Be, fe.move, Me), void SM(Be, Me)) : (FM || (FM = !0, Ue.lostToPadScreen(), mM()), void uM(Be, Me))) : (QM || (dM(), QM = !0), void RM(Be, fe.move, Me))
-             },
-             onDeactivate: ee => {
-               (0, ie.l)() && Ue.lostToPadScreen(), mM(ee)
- ... (24 more removed lines; see GitHub link above)
+           children: [(0, qr.jsx)(yr.d, {
+             name: vr ? "check" : gr ? "up-from-bracket" : "copy"
+           }), " ", Br(vr ? "general:copied" : gr ? "worldSocial:share" : "general:copy")]
+         })]
+       })
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L516` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2022) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L516)

```diff
-   43571: (ee, Me, Pe) => {
+   38938: (rr, Lr, tr) => {
```

#### 21. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L520` → after: `L2025-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2025-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2025-L2026) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L520)

```diff
-       d: () => ie
+       g: () => yr,
+       h: () => Nr
```

#### 22. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L522-L545` → after: `L2028-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2028-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2028-L2046) · [Before (L522-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L522-L545)

```diff
-     var Be = Pe(1465),
-       fe = Pe(5148),
-       Ee = Pe(10234),
-       Ne = Pe(39398),
-       Qe = Pe(2003),
-       Fe = Pe(1349),
-       ge = Pe(9665),
-       Ue = Pe(10150),
-       Ke = Pe(10260);
-     const ke = {
-         emoteWheel: Ee.h,
-         quickChatWheel: Ue.d,
-         actionWheel: Ke.p
-       },
-       ie = Object.keys(ke),
-       de = "dead",
- ... (8 more removed lines; see GitHub link above)
+     var pr = tr(655),
+       sr = tr(1317),
+       Kr = tr(1873),
+       Cr = tr(3994),
+       br = tr(3947),
+       kr = tr(1678),
+       Sr = tr(38942),
+       Rr = tr(1423);
+ 
+     function Nr(rr, Lr) {
+       var tr;
+       return {
+         isError: !1,
+         name: rr,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== Lr && void 0 !== Lr ? Lr : {},
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L549` → after: `L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2126) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L549)

```diff
-   43569: (ee, Me, Pe) => {
+   38919: (rr, Lr, tr) => {
```

#### 24. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L552-L558` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2130) · [Before (L552-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L552-L558)

```diff
-       g: () => Fe,
-       i: () => Qe,
-       j: () => Ue,
-       m: () => Ne,
-       o: () => Ee,
-       q: () => ge,
-       t: () => Ke
+       g: () => Sr
```

#### 25. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L560-L575` → after: `L2132-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2132-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2132-L2144) · [Before (L560-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L560-L575)

```diff
-     var Be = Pe(9611);
-     class fe {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(ee, Me, Pe) {
-         const fe = (0, Be.h)(ee, Me.lookDeadzone);
-         if (Math.hypot(fe.x, fe.y) < .9 || Math.abs(fe.x) < Math.abs(fe.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Pe);
-         const Ee = (Ne = Me.lookSensitivityX, Math.min(1, 100 / Ne));
-         var Ne;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Pe - this.fullTiltSinceMs - 250 * Ee) / (200 * Ee)))
-       }
-       reset() {
-         this.fullTiltSinceMs = null
-       }
+     var pr = tr(72),
+       sr = tr(5741),
+       Kr = tr(2157);
+ 
+     function Cr(rr) {
+       const Lr = {
+         lobbyName: rr,
+         answer: null,
+         response: sr.c.getSocialSettings(rr)
+       };
+       return Lr.response.then((rr => {
+         Lr.answer = rr
+       })), Lr
```

#### 26. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L577-L644` → after: `L2146-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2146-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2146-L2200) · [Before (L577-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L577-L644)

```diff
-     const Ee = (ee, Me, Pe, fe, Ee) => {
-         let Ne = 1;
-         return "boost" === Pe.lookCurve ? Ne = ee.update(Me, Pe, Ee) : ee.reset(),
-           function(ee, Me) {
-             let {
-               yawBoost: Pe = 1,
-               aiming: fe = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const Ee = (0, Be.g)((0, Be.h)(ee, Me.lookDeadzone), Me.lookCurve),
-               Ne = 220 * Math.PI / 180,
-               Qe = fe ? Me.aimLookSensitivity / 100 : 1,
-               Fe = Me.lookSensitivityX / 100 * Qe,
-               ge = Me.lookSensitivityY / 100 * Qe;
-             return {
-               yawRadPerSec: Ee.x * Ne * Fe * Pe * (Me.invertLookX ? -1 : 1),
-               pitchRadPerSec: Ee.y * Ne * .7 * ge * (Me.invertLookY ? -1 : 1)
- ... (52 more removed lines; see GitHub link above)
+     const br = new Map;
+ 
+     function kr(rr) {
+       br.set(rr.lobbyName, rr)
+     }
+ 
+     function Sr(rr) {
+       const [Lr] = (0, pr.useState)((() => function(rr) {
+         var Lr;
+         const tr = null !== (Lr = br.get(rr)) && void 0 !== Lr ? Lr : null;
+         return null !== tr && void 0 !== tr && tr.answer && "error" in tr.answer ? null : tr
+       }(rr))), [tr, Cr] = (0, pr.useState)((() => null !== Lr && void 0 !== Lr && Lr.answer && "settings" in Lr.answer ? Lr.answer.settings : null)), [kr, Sr] = (0, pr.useState)(!0), [Rr, Nr] = (0, pr.useState)(null !== tr), yr = (0, pr.useRef)(tr);
+       yr.current = tr;
+       const qr = (0, pr.useRef)(0),
+         Br = (0, pr.useRef)(0),
+         ar = (0, pr.useRef)(!1),
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L646-L648` → after: `L2202-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2202-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2202-L2211) · [Before (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L646-L648)

```diff
-         return {
-           running: Qe,
-           latchedAtMs: Qe ? -1 / 0 : Ne
+           else
+             for (const rr of kr.notFound) Kr.g.showMessage({
+               translationKey: "worldSocial:notFound",
+               params: {
+                 playerName: rr
+               }
+             });
+           if (Br.current > 0) return Sr;
+           const Rr = ar.current;
+           return ar.current = !1, !Rr && "settings" in kr ? xr(kr.settings) : (Rr || xr(br), Zr()), Sr
```

#### 28. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L650-L658` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2213-L2214) · [Before (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L650-L658)

```diff
-       },
-       Ue = (ee, Me, Pe) => Pe && ee.gyroAiming && "button" === ee.gyroActivation && ee.gyroButton !== Me ? ee.gyroButton : null,
-       Ke = (ee, Me) => Me ? {
-         ...ee,
-         isHeld: Pe => Pe !== Me && ee.isHeld(Pe),
-         wasPressed: Pe => Pe !== Me && ee.wasPressed(Pe),
-         wasReleased: Pe => Pe !== Me && ee.wasReleased(Pe),
-         value: Pe => Pe === Me ? 0 : ee.value(Pe)
-       } : ee
+       }
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L660` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2216) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L660)

```diff
-   43582: (ee, Me, Pe) => {
+   38952: (rr, Lr, tr) => {
```

#### 30. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L662` → after: `L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2218) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L662)

```diff
-       c: () => fe,
+       b: () => Cr,
```

#### 31. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L665-L673` → after: `L2221-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2221-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2221-L2277) · [Before (L665-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L665-L673)

```diff
-     const Be = ee => {
-       let {
-         mode: Me,
-         sneakHeld: Pe,
-         sneakPressed: Be,
-         sneakTogglePressed: fe,
-         descending: Ee,
-         canCrouch: Ne,
-         toggled: Qe
+     var pr = tr(160);
+     const sr = new Map;
+ 
+     function Kr(rr, Lr) {
+       var tr;
+       const pr = null !== (tr = sr.get(rr)) && void 0 !== tr ? tr : new Map;
+       pr.set(Lr, Date.now()), sr.set(rr, pr)
+     }
+ 
+     function Cr(rr) {
+       const Lr = sr.get(rr);
+       if (!Lr) return [];
+       const tr = Date.now();
+       for (const [sr, Kr] of Lr) tr - Kr >= pr.s && Lr.delete(sr);
+       return [...Lr.keys()]
+     }
+ ... (41 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L675-L702` → after: `L2279-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2279-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2279-L2287) · [Before (L675-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L675-L702)

```diff
-       return Ne ? Ee ? {
-         crouchHeld: Pe,
-         toggled: !1
-       } : "hold" === Me ? {
-         crouchHeld: Pe,
-         toggled: fe ? !Qe : Qe
-       } : {
-         crouchHeld: !1,
-         toggled: Be || fe ? !Qe : Qe
-       } : {
-         crouchHeld: !1,
-         toggled: !1
-       }
-     };
-     class fe {
-       constructor() {
- ... (12 more removed lines; see GitHub link above)
+       return "public" === Lr || "unlisted" === Lr || "whitelist" === Lr && rr.canManage
+     }
+ 
+     function kr(rr, Lr, tr) {
+       if (tr) {
+         const tr = Lr.filter((Lr => !pr(rr.whitelist, Lr)));
+         return {
+           ...rr,
+           whitelist: [...rr.whitelist, ...tr]
```

#### 33. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L707-L710` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2311) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L707-L710)

```diff
-   43551: (ee, Me, Pe) => {
-     Pe(10302)
-   },
-   43560: (ee, Me, Pe) => {
+   39192: (rr, Lr, tr) => {
```

#### 34. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L712` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2313) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L712)

```diff
-       e: () => Ze
+       c: () => Kr
```

#### 35. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L714-L801` → after: `L2315-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2315-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/270.js#L2315-L2332) · [Before (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/270.js#L714-L801)

```diff
-     var Be = Pe(26),
-       fe = Pe(10234),
-       Ee = Pe(10250),
-       Ne = Pe(9623),
-       Qe = Pe(9652),
-       Fe = Pe(9635),
-       ge = Pe(43569),
-       Ue = Pe(43571),
-       Ke = Pe(9665),
-       ke = Pe(9611),
-       ie = Pe(10150),
-       de = Pe(10260);
-     const me = [{
-         isOpen: fe.j,
-         openButton: () => (0, Ne.k)("emoteWheel"),
-         aim: ee => {
- ... (72 more removed lines; see GitHub link above)
+     var pr = tr(72),
+       sr = tr(3644);
+ 
+     function Kr() {
+       const rr = (0, sr.g)("lobbyLeaderboardInfo");
+       return (0, pr.useMemo)((() => function(rr) {
+         if (null === rr) return null;
+         const Lr = Object.entries(rr),
+           tr = Lr.filter((rr => {
+             let [, Lr] = rr;
+             return void 0 !== Lr
+           }));
+         if (tr.length === Lr.length) return rr;
+         const pr = Object.fromEntries(tr),
+           sr = Object.keys(rr).filter((rr => !Object.hasOwn(pr, rr)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sr.join(", ")}`), pr
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   41012: (ee, Me, Pe) => {
+   39099: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L6)

```diff
-       e: () => de
+       b: () => jr,
+       c: () => xr
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L607` → after: `L9-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L9-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L9-L36) · [Before (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L8-L607)

```diff
-     var Be = Pe(219),
-       fe = Pe(40118);
-     const Ee = 1.2,
-       Ne = {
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
-         vN: .5,
- ... (584 more removed lines; see GitHub link above)
+     var pr = tr(3341),
+       sr = tr(1669),
+       Kr = tr(72),
+       Cr = tr(7733),
+       br = tr(3195),
+       kr = tr(1429),
+       Sr = tr(2237),
+       Rr = tr(2207),
+       Nr = tr(1678),
+       yr = tr(1317),
+       qr = tr(39103),
+       Br = tr(1218),
+       ar = tr.n(Br),
+       er = tr(1504),
+       Zr = tr(1554),
+       vr = tr(1415),
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L609-L610` → after: `L38-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L38-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L38-L139) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L609-L610)

```diff
-     function de(ee) {
-       return ie[ee]
+       function Jr() {
+         return !fr && (Tr(), !0)
+       }
+       return (0, sr.d)("PlayerPhysicsTypeUpdate", (rr => {
+         rr !== Dr.current && (Dr.current = rr, rr === Cr.k.SLEEPING ? (ir.current || (Yr.current = Sr.gameBridge.lookup("cameraZoom", null), ir.current = !0), Fr.current = !0, Sr.gameBridge.send("setCameraZoom", 3), tr(!0), lr(function() {
+           for (const rr of Sr.gameBridge.lookup("blocksStandingOn", null)) {
+             if (qr.c.leafBeds.includes(rr)) return console.log(`Found leaf bed: ${rr}`), 1;
+             if (qr.c.woolBeds.includes(rr)) return console.log(`Found woold bed: ${rr}`), 2;
+             if (qr.c.strongBeds.includes(rr)) return console.log(`Found strong bed ${rr}`), 3
+           }
+           return 1
+         }())) : (ir.current = !1, tr(!1), jr(null), lr(1)))
+       })), (0, Kr.useEffect)((() => () => {
+         (0, kr.r)(xr)
+       }), []), (0, Kr.useEffect)((() => {
+         Lr ? (0, kr.u)(xr) : ((0, kr.r)(xr), Fr.current && (Sr.gameBridge.send("setCameraZoom", Yr.current), Fr.current = !1))
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L613` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L161) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L613)

```diff
-   39525: (ee, Me, Pe) => {
+   43344: (rr, Lr, tr) => {
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L615` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L163) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L615)

```diff
-       b: () => Be
+       d: () => zr
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L618-L630` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L222-L223) · [Before (L618-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L618-L630)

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
+         kind: "specialAction",
+         action: "SpecialAction2"
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L632-L716` → after: `L225-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L225-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L225-L329) · [Before (L632-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L632-L716)

```diff
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
-         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
-         damageMultiplier: 1.65,
-         cooldownMultiplier: .83,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-sanguine-magmasteel": {
-         name: "Triune Flame",
-         lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
-         damageMultiplier: 1.65,
-         cooldownMultiplier: .83,
-         ability: "magmaWave"
-       },
-       "skyblock:forged:magmasteel-magmasteel-magmasteel": {
-         name: "Vulcan's Bane",
- ... (69 more removed lines; see GitHub link above)
+       Yr = rr => {
+         let Lr = null;
+         const tr = new fr.e,
+           pr = () => {
+             Lr && (((rr, Lr, tr) => {
+               switch (tr.kind) {
+                 case "reload":
+                   return void Lr.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void Lr.specialActionUp(tr.action);
+                 case "customButton":
+                   return void jr.gameBridge.send("pressCustomButton", {
+                     id: tr.id,
+                     down: !1
+                   });
+                 case "touchButton":
+ ... (89 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L719-L724` → after: `L342-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L342-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L342-L534) · [Before (L719-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L719-L724)

```diff
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
+       zr = rr => {
+         const Lr = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+           headingOffset: 0,
+           jumpHeld: !1,
+           jumpPressed: !1,
+           running: !1,
+           sprintHeld: !1
+         };
+         let tr = Vr;
+         const Rr = new or.d,
+           jr = sr.l.subscribe("appManagerUpdated|activeInputDevice", (Lr => {
+             rr.deviceChanged(Lr)
+           }));
+ ... (177 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L726-L733` → after: `L536-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L536-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L536-L545) · [Before (L726-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L726-L733)

```diff
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
+       qr = Object.keys(yr),
+       Br = "dead",
+       ar = rr => (0, pr.p)().includes(rr),
+       er = rr => {
+         const Lr = [(0, Sr.l)(Br, (() => rr.hasPlayer() && rr.isPlayerDead())), (0, Sr.l)("sleeping", (() => ar(Cr.c))), (0, Sr.l)("turnstile", (() => ar(kr.i))), (0, Sr.l)("videoAd", br.g), (0, Sr.l)("replay", (() => (0, sr.d)() || rr.isReplayMode())), (0, Sr.l)("freeCamera", (( … [truncated]
+           let [Lr, tr] = rr;
+           return (0, Sr.l)(Lr, tr)
+         }))];
+         return () => {
+           for (const rr of Lr) rr()
```

#### 11. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L736-L744` → after: `L599-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L599-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L599-L603) · [Before (L736-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L736-L744)

```diff
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+       Cr = (rr, Lr) => {
+         const tr = Math.max(0, Math.min(250, Lr)) / 1e3;
+         return {
+           oW: rr.yawRadPerSec * tr,
+           OW: rr.pitchRadPerSec * tr
```

#### 12. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L747-L752` → after: `L606-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L606-L611) · [Before (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L747-L752)

```diff
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
-         cooldownMultiplier: .94,
-         ability: "warcry"
+       br = (rr, Lr) => Lr ? {
+         move: rr.rightStick,
+         look: rr.leftStick
+       } : {
+         move: rr.leftStick,
+         look: rr.rightStick
```

#### 13. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L754-L759` → after: `L613-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L613-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L613-L622) · [Before (L754-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L754-L759)

```diff
-       "skyblock:forged:iron-wood-wood": {
-         name: "Militia Blade",
-         lore: "Handed out at the outpost gate when the rift first opened.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "warcry"
+       kr = (rr, Lr) => {
+         const tr = (0, pr.m)(rr, Lr),
+           sr = Math.min(1, Math.hypot(tr.x, tr.y));
+         return {
+           magnitude: sr,
+           speed: Math.min(1, sr / .8),
+           headingOffset: 0 === sr ? 0 : Math.atan2(tr.x, -tr.y),
+           x: tr.x,
+           y: tr.y
+         }
```

#### 14. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L761-L766` → after: `L624-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L624-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L624-L649) · [Before (L761-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L761-L766)

```diff
-       "skyblock:forged:stone-stone-stone": {
-         name: "Quarryman's Cleaver",
-         lore: "Chipped from one block of stone, handle and all.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "quake"
+       Sr = (rr, Lr) => {
+         let {
+           sprintPressed: tr,
+           magnitude: pr,
+           autoSprint: sr,
+           nowMs: Kr
+         } = Lr;
+         const Cr = tr ? Kr : rr.latchedAtMs,
+           br = (rr => {
+             let {
+               running: Lr,
+               magnitude: tr,
+               sprintPressed: pr,
+               autoSprint: sr
+             } = rr;
+             return !(tr < .5) && (!!pr || !!(sr && tr >= .9) || Lr)
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L768-L775` → after: `L651-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L651-L658) · [Before (L768-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L768-L775)

```diff
-       "skyblock:forged:wood-wood-wood": {
-         name: "Lorenzo's Lesson",
-         lore: "Courage matters more than the blade. This one is mostly courage.",
-         damageMultiplier: 1.06,
-         cooldownMultiplier: .97,
-         ability: "warcry"
-       }
-     }
+       Rr = (rr, Lr, tr) => tr && rr.gyroAiming && "button" === rr.gyroActivation && rr.gyroButton !== Lr ? rr.gyroButton : null,
+       Nr = (rr, Lr) => Lr ? {
+         ...rr,
+         isHeld: tr => tr !== Lr && rr.isHeld(tr),
+         wasPressed: tr => tr !== Lr && rr.wasPressed(tr),
+         wasReleased: tr => tr !== Lr && rr.wasReleased(tr),
+         value: tr => tr === Lr ? 0 : rr.value(tr)
+       } : rr
```

#### 16. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L777` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L660) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L777)

```diff
-   40127: (ee, Me, Pe) => {
+   43349: (rr, Lr, tr) => {
```

#### 17. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L779` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L662-L663) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L779)

```diff
-       d: () => Ne
+       d: () => sr,
+       e: () => pr
```

#### 18. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L781-L896` → after: `L665-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L665-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L665-L686) · [Before (L781-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L781-L896)

```diff
-     var Be = Pe(359),
-       fe = Pe.n(Be),
-       Ee = Pe(2239);
-     let Ne;
-     var Qe, Fe, ge, Ue, Ke, ke, ie, de, me;
-     const Oe = [91, 0, 1, 8, 3, 17, 9, 169, "e", 228, "d", 255, "length", 90, 2, 108, 205, 122, "undefined", void 0, "c", 220, 139, 38, 63, 6, "fromCodePoint", 7, 12, "push", 143, 71, "a", 165, !1, !0, 113, 227, "h", 146, 129, 249, 5, "f", 8191, 88, 13, 14, 4, "b", 79, "i", 68, 1 … [truncated]
- 
-     function Re(...ee) {
-       return ee[Oe[12]] = Oe[2], typeof Qe[ee[Oe[1]]] === Oe[18] ? Qe[ee[Oe[1]]] = function(...ee) {
-         for (ae(ee[Oe[12]] = Oe[2], ee[-Oe[5]] = '9RJUhdsKbVi/L]I&c>*1Q:CTPl=q4wr(G_$MpHx{Zj)DB0v~"#.%YyukS@?f|aEN+A2;!z3to57}`XmeO,8g[6^FW<n', ee[Oe[0]] = "" + (ee[Oe[1]] || ""), ee[Oe[4]] = ee[Oe[0]].length, ee[Oe[10]] = [], ee[Oe[8]] = Oe[1], ee[-Oe[9]] = Oe[1], ee[Oe[7]] = -O … [truncated]
-           if (ee[Oe[6]] = ee[-Oe[5]].indexOf(ee[Oe[0]][ee[Oe[3]]]), ee[Oe[6]] !== -Oe[2])
-             if (ee[Oe[7]] < Oe[1]) ee[Oe[7]] = ee[Oe[6]];
-             else {
-               ae(ee[Oe[7]] += ee[Oe[6]] * Oe[0], ee[Oe[8]] |= ee[Oe[7]] << ee[-Oe[9]], ee[-Oe[9]] += (ee[Oe[7]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
-               do {
-                 ae(ee[Oe[10]].push(ee[Oe[8]] & Oe[11]), ee[Oe[8]] >>= Oe[3], ee[-Oe[9]] -= Oe[3])
- ... (100 more removed lines; see GitHub link above)
+     const pr = rr => {
+       let {
+         mode: Lr,
+         sneakHeld: tr,
+         sneakPressed: pr,
+         sneakTogglePressed: sr,
+         descending: Kr,
+         canCrouch: Cr,
+         toggled: br
+       } = rr;
+       return Cr ? Kr ? {
+         crouchHeld: tr,
+         toggled: !1
+       } : "hold" === Lr ? {
+         crouchHeld: tr,
+         toggled: sr ? !br : br
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L898-L956` → after: `L688-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L688-L691) · [Before (L898-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L898-L956)

```diff
-       const ie = ee[Re(126)][ke(Oe[62]) + ke(Oe[63]) + ke(Oe[40])](Me);
-       let de = ee[ke(Oe[65])][ke(Oe[70]) + ke(Oe[71]) + ke(Oe[72]) + ke(Oe[73])](ie);
-       const me = de === Oe[64] ? ee[ke(Oe[65])][ke(135) + ke(136) + ke(137)](Me, ke(Oe[66]) + ke(Oe[22]) + ke(Oe[67]) + Oe[8]) : de[ke(Oe[66]) + ke(Oe[22]) + ke(Oe[67]) + Oe[8]],
-         ve = de === Oe[64] ? ee[ke(Oe[65])][ke(Oe[74]) + ke(Oe[75]) + ke(Oe[30]) + ke(Oe[76])](Me, ke(Oe[68]) + ke(Oe[39]) + ke(Oe[69])) : de[ke(Oe[68]) + ke(Oe[39]) + ke(Oe[69])];
-       ae(fe()[ke(148)](Se, Oe[1], Oe[1], ge), fe().wi(Se, Se, fe()[ke(149)], Be.heading), fe()[ke(150)](ne, Ne.SO), ne[Oe[2]] = Oe[1]);
-       const oe = Pe[ke(Oe[83]) + ke(152)]();
-       de = ee[ke(Oe[65])][ke(Oe[70]) + ke(Oe[71]) + ke(Oe[72]) + ke(Oe[73])](ie);
-       let we = de === Oe[64] ? ee[ke(Oe[65])][ke(Oe[74]) + ke(Oe[75]) + ke(Oe[30]) + ke(Oe[76])](Me, ke(Oe[77]) + ke(Oe[78])) : de[ke(Oe[77]) + ke(Oe[78])];
-       if (!oe && fe()[Oe[86]](ne) && (de === Oe[64] ? ee[ke(Oe[65])][ke(Oe[74]) + ke(Oe[75]) + ke(Oe[30]) + ke(Oe[76])](Me, ke(Oe[79]) + ke(Oe[80]) + ke(Oe[81]) + ke(Oe[82])) : de[ke(Oe[79]) + ke(Oe[80]) + ke(Oe[81]) + ke(Oe[82])])) {
-         function ye(...ee) {
-           for (ae(ee[Oe[12]] = Oe[2], ee[Oe[32]] = '$w>54.^/%)Ajq=OQBF|&xD+Z?Je*t@rXa8(H;RMo6YSP1Kb0Em9Lf{[gN3!zcknv,sdlVh~"W7G2I#yUipCT}u:]<_`', ee[Oe[24]] = "" + (ee[Oe[1]] || ""), ee[Oe[20]] = ee[Oe[24]].length, ee[Oe[48]] = [], ee[-Oe[83]] = Oe[1], ee[-Oe[9]] = Oe[1], ee[Oe[2 … [truncated]
-             if (ee[Oe[76]] = ee[Oe[32]].indexOf(ee[Oe[24]][ee[Oe[38]]]), ee[Oe[76]] !== -Oe[2])
-               if (ee[Oe[27]] < Oe[1]) ee[Oe[27]] = ee[Oe[76]];
-               else {
-                 ae(ee[Oe[27]] += ee[Oe[76]] * Oe[0], ee[-Oe[83]] |= ee[Oe[27]] << ee[-Oe[9]], ee[-Oe[9]] += (ee[Oe[27]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
-                 do {
- ... (43 more removed lines; see GitHub link above)
+     };
+     class sr {
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
```

#### 20. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L958-L1001` → after: `L693-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L693-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L693-L702) · [Before (L958-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L958-L1001)

```diff
-       const Je = be;
-       ae(fe()[ke(167)](Je, Se, ne), Je[Oe[2]] = Oe[1]);
-       let Xe = fe()[ke(168)](Je);
-       oe || (Xe *= we);
-       const le = Ue[ke(Oe[7]) + ke(170) + ke(171)],
-         Ge = le ? Math[ke(172)](le, Xe) : Xe;
-       fe()[ke(173) + ke(Oe[53])](Je, Je);
-       const Ve = Ke !== Oe[64] && Ke !== void Oe[1] ? Ke : Ue[ke(175) + ke(176) + ke(177) + ke(178)];
-       if (Ge > Oe[1]) {
-         function qe(...ee) {
-           for (ae(ee[Oe[12]] = Oe[2], ee[Oe[32]] = 'r/NbAIYRhSmPWoeDLu]}vBFZ1*zawG(>;c<KsfJd`6|0g=j@^H!"74x3i[Cl?O$V+,EnMpk9#{)2%X8Q&:y._~UtTq5', ee[Oe[14]] = "" + (ee[Oe[1]] || ""), ee[Oe[20]] = ee[Oe[14]].length, ee[Oe[10]] = [], ee[Oe[8]] = Oe[1], ee[-Oe[54]] = Oe[1], ee[Oe[88 … [truncated]
-             if (ee[Oe[51]] = ee[Oe[32]].indexOf(ee[Oe[14]][ee[Oe[38]]]), ee[Oe[51]] !== -Oe[2])
-               if (ee[Oe[88]] < Oe[1]) ee[Oe[88]] = ee[Oe[51]];
-               else {
-                 ae(ee[Oe[88]] += ee[Oe[51]] * Oe[0], ee[Oe[8]] |= ee[Oe[88]] << ee[-Oe[54]], ee[-Oe[54]] += (ee[Oe[88]] & Oe[44]) > Oe[45] ? Oe[46] : Oe[47]);
-                 do {
- ... (28 more removed lines; see GitHub link above)
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(rr, Lr) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = Lr, this.graceEndsMs = Lr + 500);
+         const tr = Lr < this.graceEndsMs;
+         return tr && (rr.sneakPressed || rr.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Lr + 300))), rr.sneakHeld ? tr && rr.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
+           sneakHeld: rr.sneakHeld && !this.ignoringHeld,
+           sneakPressed: rr.sneakPressed && !this.ignoringHeld,
+           sneakTogglePressed: rr.sneakTogglePressed && !tr
```

#### 21. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1009` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L707-L710) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L1009)

```diff
-   40118: (ee, Me, Pe) => {
+   43318: (rr, Lr, tr) => {
+     tr(10268)
+   },
+   43326: (rr, Lr, tr) => {
```

#### 22. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1011-L1012` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L712) · [Before (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L1011-L1012)

```diff
-       c: () => Fe,
-       e: () => Qe
+       d: () => wr
```

#### 23. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1014-L1069` → after: `L714-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/271.js#L714-L801) · [Before (L1014-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/271.js#L1014-L1069)

```diff
-     var Be = Pe(40127),
-       fe = Pe(2239);
-     const Ee = 2,
-       Ne = 1,
-       Qe = {
-         vN: 1,
-         fluidDrag: -1,
-         fluidDragHorizontal: -1,
-         fluidDragVertical: -1,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.8,
-         canRun: !0,
-         jumpMultiplier: 1,
-         upwardImpulseOnUse: 0,
-         canAutoStep: !0,
- ... (40 more removed lines; see GitHub link above)
+     var pr = tr(33),
+       sr = tr(10216),
+       Kr = tr(10228),
+       Cr = tr(9610),
+       br = tr(9641),
+       kr = tr(9617),
+       Sr = tr(43333),
+       Rr = tr(43340),
+       Nr = tr(9649),
+       yr = tr(9600),
+       qr = tr(10137),
+       Br = tr(10237);
+     const ar = [{
+         isOpen: sr.g,
+         openButton: () => (0, Cr.h)("emoteWheel"),
+         aim: rr => {
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/272.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/272.js#L4-L10)

```diff
-   42825: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       getBlockFaces: () => ke,
-       getIngameIconUrl: () => me,
-       getItemIconUrl: () => de,
-       getItemTextureUrl: () => ie,
-       getParticleTextureUrl: () => Oe
+   40730: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => Br
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L12-L65` → after: `L8-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/272.js#L8-L607) · [Before (L12-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/272.js#L12-L65)

```diff
-     var Be = Pe(5440),
-       fe = Pe(39497),
-       Ee = Pe(10696),
-       Ne = Pe(4603);
-     const Qe = new Set,
-       Fe = new Set;
-     let ge = null;
- 
-     function Ue(ee) {
-       Qe.has(ee) || (Qe.add(ee), Fe.add(ee), ge ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${Fe.size} names`, [...Fe]), Fe.clear(), ge = null
-       }), 1e3))
-     }
- 
-     function Ke(ee, Me) {
-       try {
- ... (38 more removed lines; see GitHub link above)
+     var pr = tr(192),
+       sr = tr(39883);
+     const Kr = 1.2,
+       Cr = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 2.2,
+           height: 2.8
+         },
+         eyeHeight: 2.3,
+         rideHeight: 2.3,
+         JC: .5,
+ ... (584 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L68-L72` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/272.js#L610) · [Before (L68-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/272.js#L68-L72)

```diff
-       try {
-         return Pe(4771)(`./${ee}.png`)
-       } catch {
-         return Ue(ee), null
-       }
+       return qr[rr]
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L75` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/272.js#L613) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/272.js#L75)

```diff
-   39525: (ee, Me, Pe) => {
+   39251: (rr, Lr, tr) => {
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L77` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/272.js#L615) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/272.js#L77)

```diff
-       b: () => Be
+       d: () => pr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/273.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   39558: (ee, Me, Pe) => {
+   42576: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       getBlockFaces: () => yr,
+       getIngameIconUrl: () => ar,
+       getItemIconUrl: () => Br,
+       getItemTextureUrl: () => qr,
+       getParticleTextureUrl: () => er
+     });
+     var pr = tr(5587),
+       sr = tr(39212),
+       Kr = tr(10655),
+       Cr = tr(4715);
+     const br = new Set,
+       kr = new Set;
+     let Sr = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L8` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/273.js#L77) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/273.js#L6-L8)

```diff
-       e: () => Ee,
-       g: () => Be,
-       i: () => fe
+       d: () => pr
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L10-L207` → after: `L79-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L79-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/273.js#L79-L178) · [Before (L10-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/273.js#L10-L207)

```diff
-     const Be = 1 / 2.2,
-       fe = 2.2;
-     Math.sqrt(5);
-     let Ee = .001
-   },
-   39582: (ee, Me, Pe) => {
-     function Be(ee) {
-       return parseInt(ee.toString().replace(/\W/g, ""))
-     }
- 
-     function fe(ee, Me) {
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(ee - Me) <= Pe
-     }
- 
-     function Ee(ee, Me, Pe) {
- ... (182 more removed lines; see GitHub link above)
+     const pr = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L209-L211` → after: `L180-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L180-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/273.js#L180-L235) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/273.js#L209-L211)

```diff
-       }(ee, Pe, Me)));
-       return () => {
-         for (const ee of Pe) ee?.()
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
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L3)

```diff
- export const ids = [274, 281];
+ export const ids = [274];
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L5-L25` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L4-L8) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L5-L25)

```diff
-   40816: ee => {
-     ee.exports = function(ee) {
-       return null != ee && null != ee.constructor && "function" === typeof ee.constructor.isBuffer && ee.constructor.isBuffer(ee)
-     }
-   },
-   40803: (ee, Me, Pe) => {
-     var Be = Pe(40808),
-       fe = Pe(40810),
-       Ee = Pe(40816);
-     Pe.g.__TYPEDARRAY_POOL || (Pe.g.__TYPEDARRAY_POOL = {
-       UINT8: fe([32, 0]),
-       UINT16: fe([32, 0]),
-       UINT32: fe([32, 0]),
-       INT8: fe([32, 0]),
-       INT16: fe([32, 0]),
-       INT32: fe([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   39287: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => Kr,
+       d: () => pr,
+       f: () => sr
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L27-L133` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L10-L13) · [Before (L27-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L27-L133)

```diff
-     var Ne = "undefined" !== typeof Uint8ClampedArray,
-       Qe = Pe.g.__TYPEDARRAY_POOL;
-     Qe.UINT8C || (Qe.UINT8C = fe([32, 0])), Qe.BUFFER || (Qe.BUFFER = fe([32, 0]));
-     var Fe = Qe.DATA,
-       ge = Qe.BUFFER;
- 
-     function Ue(ee) {
-       if (ee) {
-         var Me = ee.length || ee.byteLength,
-           Pe = Be.log2(Me);
-         Fe[Pe].push(ee)
-       }
-     }
- 
-     function Ke(ee) {
-       ee = Be.nextPow2(ee);
- ... (91 more removed lines; see GitHub link above)
+     const pr = 1 / 2.2,
+       sr = 2.2;
+     Math.sqrt(5);
+     let Kr = .001
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L135` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L15) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L135)

```diff
-   40808: (ee, Me) => {
+   39319: (rr, Lr, tr) => {
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L137-L186` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L17) · [Before (L137-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L137-L186)

```diff
-       var Me = 32;
-       return (ee &= -ee) && Me--, 65535 & ee && (Me -= 16), 16711935 & ee && (Me -= 8), 252645135 & ee && (Me -= 4), 858993459 & ee && (Me -= 2), 1431655765 & ee && (Me -= 1), Me
-     }
-     Me.INT_BITS = 32, Me.INT_MAX = 2147483647, Me.INT_MIN = -1 << 31, Me.sign = function(ee) {
-       return (ee > 0) - (ee < 0)
-     }, Me.abs = function(ee) {
-       var Me = ee >> 31;
-       return (ee ^ Me) - Me
-     }, Me.min = function(ee, Me) {
-       return Me ^ (ee ^ Me) & -(ee < Me)
-     }, Me.max = function(ee, Me) {
-       return ee ^ (ee ^ Me) & -(ee < Me)
-     }, Me.isPow2 = function(ee) {
-       return !(ee & ee - 1) && !!ee
-     }, Me.log2 = function(ee) {
-       var Me, Pe;
- ... (34 more removed lines; see GitHub link above)
+       return parseInt(rr.toString().replace(/\W/g, ""))
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L210-L212` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L21-L22) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L210-L212)

```diff
-       for (var Pe = 0; Pe < ee; ++Pe)
-         if (!(Me[Pe] <= Me[Pe + ee])) return !0;
-       return !1
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(rr - Lr) <= tr
```

#### 7. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L215-L245` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L25-L27) · [Before (L215-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L215-L245)

```diff
-     function Fe(ee, Me, Pe, Be) {
-       for (var fe = 0, Ee = 0, Ne = 0, Fe = ee.length; Ne < Fe; ++Ne) {
-         var ge = ee[Ne];
-         if (!Qe(Me, ge)) {
-           for (var Ue = 0; Ue < 2 * Me; ++Ue) Pe[fe++] = ge[Ue];
-           Be[Ee++] = Ne
-         }
-       }
-       return Ee
-     }
- 
-     function ge(ee, Me, Pe, Be) {
-       var Qe = ee.length,
-         ge = Me.length;
-       if (!(Qe <= 0 || ge <= 0)) {
-         var Ue = ee[0].length >>> 1;
- ... (15 more removed lines; see GitHub link above)
+     function Kr(rr, Lr, tr) {
+       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return rr < Lr - pr || rr > tr + pr
```

#### 8. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L249-L435` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L31) · [Before (L249-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L249-L435)

```diff
-       Be.push([ee, Me])
-     }
-   },
-   40843: (ee, Me) => {
-     var Pe = "d",
-       Be = "ax",
-       fe = "fp",
-       Ee = "es",
-       Ne = "rs",
-       Qe = "re",
-       Fe = "rb",
-       ge = "bs",
-       Ue = "be",
-       Ke = "bb",
-       ke = [Pe, Be, "vv", Ne, Qe, Fe, "ri", ge, Ue, Ke, "bi"];
- 
- ... (171 more removed lines; see GitHub link above)
+       return rr === Lr ? rr : Math.random() * (Lr - rr) + rr
```

#### 9. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L513-L522` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L35) · [Before (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L513-L522)

```diff
-       for (var Be = 2 * (ee + 1), fe = ee + 1; fe <= Me; ++fe) {
-         for (var Ee = Pe[Be++], Ne = Pe[Be++], Qe = fe, Fe = Be - 2; Qe-- > ee;) {
-           var ge = Pe[Fe - 2],
-             Ue = Pe[Fe - 1];
-           if (ge < Ee) break;
-           if (ge === Ee && Ue < Ne) break;
-           Pe[Fe] = ge, Pe[Fe + 1] = Ue, Fe -= 2
-         }
-         Pe[Fe] = Ee, Pe[Fe + 1] = Ne
-       }
+       return rr + (Lr - rr) * tr
```

#### 10. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L526-L529` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L39-L40) · [Before (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L526-L529)

```diff
-       Me *= 2;
-       var Be = Pe[ee *= 2],
-         fe = Pe[ee + 1];
-       Pe[ee] = Pe[Me], Pe[ee + 1] = Pe[Me + 1], Pe[Me] = Be, Pe[Me + 1] = fe
+       let pr = er(Lr - rr, 360);
+       return pr > 180 && (pr -= 360), rr + pr * yr(tr)
```

#### 11. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L533-L540` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L44-L45) · [Before (L533-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L533-L540)

```diff
-       Me *= 2, Pe[ee *= 2] = Pe[Me], Pe[ee + 1] = Pe[Me + 1]
-     }
- 
-     function Ee(ee, Me, Pe, Be) {
-       Me *= 2, Pe *= 2;
-       var fe = Be[ee *= 2],
-         Ee = Be[ee + 1];
-       Be[ee] = Be[Me], Be[ee + 1] = Be[Me + 1], Be[Me] = Be[Pe], Be[Me + 1] = Be[Pe + 1], Be[Pe] = fe, Be[Pe + 1] = Ee
+       let pr;
+       return pr = rr != Lr ? yr((tr - rr) / (Lr - rr)) : 0, pr
```

#### 12. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L544-L1099` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L49-L51) · [Before (L544-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L544-L1099)

```diff
-       Me *= 2, fe[ee *= 2] = fe[Me], fe[Me] = Pe, fe[ee + 1] = fe[Me + 1], fe[Me + 1] = Be
-     }
- 
-     function Qe(ee, Me, Pe) {
-       Me *= 2;
-       var Be = Pe[ee *= 2],
-         fe = Pe[Me];
-       return !(Be < fe) && (Be !== fe || Pe[ee + 1] > Pe[Me + 1])
-     }
- 
-     function Fe(ee, Me, Pe, Be) {
-       var fe = Be[ee *= 2];
-       return fe < Me || fe === Me && Be[ee + 1] < Pe
-     }
- 
-     function ge(ee, Ue, Ke) {
- ... (540 more removed lines; see GitHub link above)
+       const Kr = sr * sr,
+         Cr = sr * Kr;
+       return rr * (2 * Cr - 3 * Kr + 1) + tr * (-2 * Cr + 3 * Kr) + Lr * (Cr - 2 * Kr + sr) + pr * (Cr - Kr)
```

#### 13. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1102-L1113` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L54-L56) · [Before (L1102-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1102-L1113)

```diff
-     function ze(ee, Me) {
-       return function(Pe) {
-         return ee(Me(Pe))
-       }
-     }
- 
-     function pe(ee) {
-       var Me = -1,
-         Pe = Array(ee.size);
-       return ee.forEach((function(ee) {
-         Pe[++Me] = ee
-       })), Pe
+     function Nr(rr, Lr, tr, pr, sr) {
+       const Kr = sr * sr;
+       return 6 * (Kr - sr) * rr + (3 * Kr - 4 * sr + 1) * Lr + 6 * (-Kr + sr) * tr + (3 * Kr - 2 * sr) * pr
```

#### 14. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1152-L1157` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L60-L62) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1152-L1157)

```diff
-       var Me = -1,
-         Pe = ee ? ee.length : 0;
-       for (this.clear(); ++Me < Pe;) {
-         var Be = ee[Me];
-         this.set(Be[0], Be[1])
-       }
+       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       return Math.min(tr, Math.max(Lr, rr))
```

#### 15. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1161-L1166` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L66) · [Before (L1161-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1161-L1166)

```diff
-       var Me = -1,
-         Pe = ee ? ee.length : 0;
-       for (this.clear(); ++Me < Pe;) {
-         var Be = ee[Me];
-         this.set(Be[0], Be[1])
-       }
+       return rr -= 2 * Math.PI * Math.floor((rr + Math.PI) / (2 * Math.PI))
```

#### 16. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1170-L1175` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L70-L71) · [Before (L1170-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1170-L1175)

```diff
-       var Me = -1,
-         Pe = ee ? ee.length : 0;
-       for (this.clear(); ++Me < Pe;) {
-         var Be = ee[Me];
-         this.set(Be[0], Be[1])
-       }
+       const Lr = rr.toString(16);
+       return rr <= 15 ? ("0" + Lr).toUpperCase() : Lr.toUpperCase()
```

#### 17. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1179-L1195` → after: `L75-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L75-L83) · [Before (L1179-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1179-L1195)

```diff
-       this.__data__ = new aM(ee)
-     }
- 
-     function JM(ee, Me) {
-       var Pe = pM(ee) || function(ee) {
-           return function(ee) {
-             return function(ee) {
-               return !!ee && "object" == typeof ee
-             }(ee) && cM(ee)
-           }(ee) && MM.call(ee, "callee") && (!gM.call(ee, "callee") || PM.call(ee) == Ee)
-         }(ee) ? function(ee, Me) {
-           for (var Pe = -1, Be = Array(ee); ++Pe < ee;) Be[Pe] = Me(Pe);
-           return Be
-         }(ee.length, String) : [],
-         Be = Pe.length,
-         fe = !!Be;
- ... (1 more removed lines; see GitHub link above)
+       if (Math.log2) return Math.floor(Math.log2(rr));
+       if (rr < 0) return NaN;
+       if (0 === rr) return -1 / 0;
+       let Lr = 0;
+       if (rr < 1) {
+         for (; rr < 1;) Lr++, rr *= 2;
+         Lr = -Lr
+       } else if (rr > 1)
+         for (; rr > 1;) Lr++, rr = Math.floor(rr / 2);
```

#### 18. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1205-L1207` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L88) · [Before (L1205-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1205-L1207)

```diff
-       for (var Pe = ee.length; Pe--;)
-         if (zM(ee[Pe][0], Me)) return Pe;
-       return -1
+       return rr - Math.floor(rr / Lr) * Lr
```

#### 19. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1210-L1335` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L91-L92) · [Before (L1210-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1210-L1335)

```diff
-     function GM(ee, Me, Pe, Be, fe, ie, ue) {
-       var Je;
-       if (Be && (Je = ie ? Be(ee, fe, ie, ue) : Be(ee)), void 0 !== Je) return Je;
-       if (!hM(ee)) return ee;
-       var Xe = pM(ee);
-       if (Xe) {
-         if (Je = function(ee) {
-             var Me = ee.length,
-               Pe = ee.constructor(Me);
-             Me && "string" == typeof ee[0] && MM.call(ee, "index") && (Pe.index = ee.index, Pe.input = ee.input);
-             return Pe
-           }(ee), !Me) return function(ee, Me) {
-           var Pe = -1,
-             Be = ee.length;
-           Me || (Me = Array(Be));
-           for (; ++Pe < Be;) Me[Pe] = ee[Pe];
- ... (110 more removed lines; see GitHub link above)
+     function Zr(rr, Lr, tr) {
+       return (rr - Lr) / (tr - Lr)
```

#### 20. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1338-L1343` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L95-L96) · [Before (L1338-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1338-L1343)

```diff
-     function CM(ee, Me) {
-       var Pe = ee.__data__;
-       return function(ee) {
-         var Me = typeof ee;
-         return "string" == Me || "number" == Me || "symbol" == Me || "boolean" == Me ? "__proto__" !== ee : null === ee
-       }(Me) ? Pe["string" == typeof Me ? "string" : "hash"] : Pe.map
+     function vr(rr, Lr, tr) {
+       return rr * (tr - Lr) + Lr
```

#### 21. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1347-L1350` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L100-L101) · [Before (L1347-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1347-L1350)

```diff
-       var Pe = function(ee, Me) {
-         return null == ee ? void 0 : ee[Me]
-       }(ee, Me);
-       return VM(Pe) ? Pe : void 0
+       let tr = er(Lr - rr, 360);
+       return tr > 180 && (tr -= 360), tr
```

#### 22. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1423-L1428` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L105-L106) · [Before (L1423-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1423-L1428)

```diff
-       return !!(Me = null == Me ? fe : Me) && ("number" == typeof ee || Xe.test(ee)) && ee > -1 && ee % 1 == 0 && ee < Me
-     }
- 
-     function HM(ee) {
-       var Me = ee && ee.constructor;
-       return ee === ("function" == typeof Me && Me.prototype || se)
+       const tr = er(rr, 2 * Lr);
+       return Lr - Math.abs(tr - Lr)
```

#### 23. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1431-L1440` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L109-L111) · [Before (L1431-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1431-L1440)

```diff
-     function qM(ee) {
-       if (null != ee) {
-         try {
-           return eM.call(ee)
-         } catch (Me) {}
-         try {
-           return ee + ""
-         } catch (Me) {}
-       }
-       return ""
+     function jr(rr, Lr, tr) {
+       let pr = yr(tr);
+       return pr = -2 * pr * pr * pr + 3 * pr * pr, Lr * pr + rr * (1 - pr)
```

#### 24. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1443-L1468` → after: `L114-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L114-L116) · [Before (L1443-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1443-L1468)

```diff
-     function zM(ee, Me) {
-       return ee === Me || ee !== ee && Me !== Me
-     }(dM && TM(new dM(new ArrayBuffer(1))) != Se || mM && TM(new mM) != Ue || OM && TM(OM.resolve()) != ie || RM && TM(new RM) != me || uM && TM(new uM) != ue) && (TM = function(ee) {
-       var Me = PM.call(ee),
-         Pe = Me == ke ? ee.constructor : void 0,
-         Be = Pe ? qM(Pe) : void 0;
-       if (Be) switch (Be) {
-         case SM:
-           return Se;
-         case rM:
-           return Ue;
-         case IM:
-           return ie;
-         case DM:
-           return me;
-         case bM:
- ... (10 more removed lines; see GitHub link above)
+     function gr(rr, Lr, tr) {
+       let pr;
+       return pr = Math.abs(Lr - rr) <= tr ? Lr : rr + Math.sign(Lr - rr) * tr, pr
```

#### 25. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1474-L1476` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L119-L122) · [Before (L1474-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1474-L1476)

```diff
-     function sM(ee) {
-       var Me = hM(ee) ? PM.call(ee) : "";
-       return Me == Fe || Me == ge
+     function cr(rr, Lr, tr) {
+       const pr = wr(rr, Lr);
+       let sr;
+       return sr = -tr < pr && pr < tr ? Lr : gr(rr, Lr = rr + pr, tr), sr
```

#### 26. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1479-L1481` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L125-L126) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1479-L1481)

```diff
-     function hM(ee) {
-       var Me = typeof ee;
-       return !!ee && ("object" == Me || "function" == Me)
+     function lr(rr, Lr, tr) {
+       return (rr - Lr) / (tr - Lr)
```

#### 27. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1498-L1508` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L130) · [Before (L1498-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1498-L1508)

```diff
-       for (var Be = ee.length, fe = -1 / 0, Ee = 1 / 0, Ne = 0; Ne < Be; Ne++) {
-         var Qe = (Pe[0][Ne] - ee[Ne]) / Me[Ne],
-           Fe = (Pe[1][Ne] - ee[Ne]) / Me[Ne];
-         if (Qe > Fe) {
-           var ge = Qe;
-           Qe = Fe, Fe = ge
-         }
-         if (Fe < fe || Qe > Ee) return 1 / 0;
-         Qe > fe && (fe = Qe), Fe < Ee && (Ee = Fe)
-       }
-       return fe > Ee ? 1 / 0 : fe
+       return (tr - Lr) * rr + Lr
```

#### 28. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1523-L1604` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L133-L135) · [Before (L1523-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1523-L1604)

```diff
-     function fe(ee) {
-       for (var Me, Pe, fe = 0, Ee = ee.length, Ne = 0; Ne < ee.length;) {
-         for (Me = ee[Ne], Pe = 0; Ne < Ee && ee[Ne] === Me;) ++Ne, ++Pe;
-         fe += Be.log2(Pe) / 7 | 0, fe += Be.log2(Me >>> 0) / 7 | 0, fe += 2
-       }
-       return fe
-     }
-     Me.size = fe, Me.encode = function(ee, Me) {
-       Me || (Me = new Uint8Array(fe(ee)));
-       for (var Pe, Be, Ee = 0, Ne = Me.length, Qe = 0; Qe < ee.length;) {
-         for (Pe = ee[Qe], Be = 0; Qe < ee.length && ee[Qe] === Pe;) ++Qe, ++Be;
-         for (; Ee < Ne && Be >= 128;) Me[Ee++] = 128 + (127 & Be), Be >>>= 7;
-         if (Ee >= Ne) throw new Error("RLE buffer overflow");
-         for (Me[Ee++] = Be, Pe >>>= 0; Ee < Ne && Pe >= 128;) Me[Ee++] = 128 + (127 & Pe), Pe >>>= 7;
-         if (Ee >= Ne) throw new Error("RLE buffer overflow");
-         Me[Ee++] = Pe
- ... (66 more removed lines; see GitHub link above)
+     function ur(rr, Lr) {
+       const tr = rr % Lr;
+       return 0 === tr ? Lr : ur(Lr, tr)
```

#### 29. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1607-L1610` → after: `L164-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L164-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L164-L172) · [Before (L1607-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1607-L1610)

```diff
-   39666: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       Color3: () => Be.b,
-       d: () => Be.c
+   39277: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       Matrix: () => pr.c,
+       Quaternion: () => pr.e,
+       RegisterMathVector: () => pr.h,
+       TmpVectors: () => pr.k,
+       Vector2: () => pr.n,
+       ra: () => pr.r,
+       Vector4: () => pr.u
```

#### 30. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1612-L1613` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L174-L175) · [Before (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1612-L1613)

```diff
-     var Be = Pe(39674);
-     (0, Be.e)()
+     var pr = tr(39282);
+     (0, pr.h)()
```

#### 31. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1615-L1657` → after: `L177-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L177-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L177-L185) · [Before (L1615-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1615-L1657)

```diff
-   40247: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => fe
-     });
-     var Be = Pe(40253);
-     class fe {
-       static GetPlanes(ee) {
-         const Me = [];
-         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
-         return fe.GetPlanesToRef(ee, Me), Me
-       }
-       static GetNearPlaneToRef(ee, Me) {
-         const Pe = ee.m;
-         Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
-       }
-       static GetFarPlaneToRef(ee, Me) {
- ... (27 more removed lines; see GitHub link above)
+   39296: (rr, Lr, tr) => {
+     function pr(rr, Lr) {
+       const tr = [];
+       for (let pr = 0; pr < rr; ++pr) tr.push(Lr());
+       return tr
+     }
+ 
+     function sr(rr, Lr) {
+       return pr(rr, Lr)
```

#### 32. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1662` → after: `L188-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L188-L190) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1662)

```diff
-       d: () => fe
+       d: () => pr,
+       e: () => sr,
+       i: () => Cr
```

#### 33. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1664-L1740` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L192-L211) · [Before (L1664-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1664-L1740)

```diff
-     var Be = Pe(39549);
-     class fe {
-       constructor(ee, Me, Pe, fe) {
-         this.normal = new Be.v(ee, Me, Pe), this.d = fe
-       }
-       GEe() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let ee = this.normal.getHashCode();
- ... (61 more removed lines; see GitHub link above)
+     const Kr = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function Cr(rr, Lr) {
+       const tr = Kr.map((tr => function(rr, Lr, tr) {
+         const pr = rr[Lr];
+         if ("function" !== typeof pr) return null;
+         const sr = function() {
+           const pr = rr.length,
+             Kr = sr.previous.apply(rr, arguments);
+           return tr(Lr, pr), Kr
+         };
+         return pr.next = sr, sr.previous = pr, rr[Lr] = sr, () => {
+           const tr = sr.previous;
+           if (!tr) return;
+           const pr = sr.next;
+           pr ? (tr.next = pr, pr.previous = tr) : (tr.next = void 0, rr[Lr] = tr), sr.next = void 0, sr.previous = void 0
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1745-L1758` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L215) · [Before (L1745-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1745-L1758)

```diff
-   39545: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       Matrix: () => Be.e,
-       Quaternion: () => Be.g,
-       RegisterMathVector: () => Be.k,
-       TmpVectors: () => Be.o,
-       Vector2: () => Be.s,
-       qd: () => Be.v,
-       Vector4: () => Be.x
-     });
-     var Be = Pe(39549);
-     (0, Be.k)()
-   },
-   40608: (ee, Me, Pe) => {
+   39332: (rr, Lr, tr) => {
```

#### 35. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1760` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L217-L218) · [Before (L1760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1760)

```diff
-       b: () => Be
+       d: () => Kr,
+       h: () => sr
```

#### 36. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1762-L1774` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L220-L223) · [Before (L1762-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1762-L1774)

```diff
-     class Be {
-       constructor(ee, Me, Pe, Be) {
-         this.x = ee, this.y = Me, this.width = Pe, this.height = Be
-       }
-       toGlobal(ee, Me) {
-         return new Be(this.x * ee, this.y * Me, this.width * ee, this.height * Me)
-       }
-       toGlobalToRef(ee, Me, Pe) {
-         return Pe.x = this.x * ee, Pe.y = this.y * Me, Pe.width = this.width * ee, Pe.height = this.height * Me, this
-       }
-       clone() {
-         return new Be(this.x, this.y, this.width, this.height)
-       }
+     const pr = {};
+ 
+     function sr(rr, Lr) {
+       pr[rr] = Lr
```

#### 37. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L1776-L1782` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/274.js#L225-L227) · [Before (L1776-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/274.js#L1776-L1782)

```diff
-   },
-   40391: (ee, Me, Pe) => {
-     function Be() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
-         const Me = 16 * Math.random() | 0;
-         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
-       }))
+ 
+     function Kr(rr) {
+       return pr[rr]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [275, 281, 285];
+ export const ids = [275, 282];
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L7` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L5-L25) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L4-L7)

```diff
-   43251: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Ne,
-       e: () => Qe
+   40538: rr => {
+     rr.exports = function(rr) {
+       return null != rr && null != rr.constructor && "function" === typeof rr.constructor.isBuffer && rr.constructor.isBuffer(rr)
+     }
+   },
+   40515: (rr, Lr, tr) => {
+     var pr = tr(40522),
+       sr = tr(40529),
+       Kr = tr(40538);
+     tr.g.__TYPEDARRAY_POOL || (tr.g.__TYPEDARRAY_POOL = {
+       UINT8: sr([32, 0]),
+       UINT16: sr([32, 0]),
+       UINT32: sr([32, 0]),
+       INT8: sr([32, 0]),
+       INT16: sr([32, 0]),
+       INT32: sr([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L9-L19` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L27-L37) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L9-L19)

```diff
-     var Be = Pe(41287),
-       fe = Pe(43032),
-       Ee = Pe(43218),
-       Ne = {};
-     class Qe {
-       constructor(ee) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = ee, this.checkInputs = () => {}
-       }
-       add(ee) {
-         const Me = ee.getSimpleName();
-         this.attached[Me] ? Be.d.Warn("camera input of type " + Me + " already exists on camera") : (this.attached[Me] = ee, ee.camera = this.camera, ee.checkInputs && (this.checkInputs = this._addCheckInputs(ee.checkInputs.bind(ee))), this.attachedToElement && ee.attachControl(t … [truncated]
+     var Cr = "undefined" !== typeof Uint8ClampedArray,
+       br = tr.g.__TYPEDARRAY_POOL;
+     br.UINT8C || (br.UINT8C = sr([32, 0])), br.BUFFER || (br.BUFFER = sr([32, 0]));
+     var kr = br.DATA,
+       Sr = br.BUFFER;
+ 
+     function Rr(rr) {
+       if (rr) {
+         var Lr = rr.length || rr.byteLength,
+           tr = pr.log2(Lr);
+         kr[tr].push(rr)
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L21-L24` → after: `L39-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L39-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L39-L220) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L21-L24)

```diff
-       remove(ee) {
-         for (const Me in this.attached) {
-           const Pe = this.attached[Me];
-           if (Pe === ee) return Pe.detachControl(), Pe.camera = null, delete this.attached[Me], void this.rebuildInputCheck()
+     }
+ 
+     function Nr(rr) {
+       rr = pr.nextPow2(rr);
+       var Lr = pr.log2(rr),
+         tr = kr[Lr];
+       return tr.length > 0 ? tr.pop() : new ArrayBuffer(rr)
+     }
+ 
+     function yr(rr) {
+       return new Uint8Array(Nr(rr), 0, rr)
+     }
+ 
+     function qr(rr) {
+       return new Uint16Array(Nr(2 * rr), 0, rr)
+     }
+ ... (166 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L27-L30` → after: `L223-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L223-L243) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L27-L30)

```diff
-       removeByType(ee) {
-         for (const Me in this.attached) {
-           const Pe = this.attached[Me];
-           Pe.getClassName() === ee && (Pe.detachControl(), Pe.camera = null, delete this.attached[Me], this.rebuildInputCheck())
+       return Kr
+     }
+ 
+     function Sr(rr, Lr, tr, pr) {
+       var br = rr.length,
+         Sr = Lr.length;
+       if (!(br <= 0 || Sr <= 0)) {
+         var Rr = rr[0].length >>> 1;
+         if (!(Rr <= 0)) {
+           var Nr, yr = sr.mallocDouble(2 * Rr * br),
+             qr = sr.mallocInt32(br);
+           if ((br = kr(rr, Rr, yr, qr)) > 0) {
+             if (1 === Rr && pr) Kr.init(br), Nr = Kr.sweepComplete(Rr, tr, 0, br, yr, qr, 0, br, yr, qr);
+             else {
+               var Br = sr.mallocDouble(2 * Rr * Sr),
+                 ar = sr.mallocInt32(Sr);
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L33-L37` → after: `L246-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L246-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L246-L283) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L33-L37)

```diff
-       _addCheckInputs(ee) {
-         const Me = this.checkInputs;
-         return () => {
-           Me(), ee()
-         }
+     }
+ 
+     function Rr(rr, Lr) {
+       pr.push([rr, Lr])
+     }
+   },
+   40570: (rr, Lr) => {
+     var tr = "d",
+       pr = "ax",
+       sr = "fp",
+       Kr = "es",
+       Cr = "rs",
+       br = "re",
+       kr = "rb",
+       Sr = "bs",
+       Rr = "be",
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L39-L40` → after: `L285-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L285-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L285-L364) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L39-L40)

```diff
-       attachInput(ee) {
-         this.attachedToElement && ee.attachControl(this.noPreventDefault)
+       br.push("if(re-rs>be-bs){"), rr ? (kr(!0, !1), br.push("}else{"), kr(!1, !1)) : (br.push("if(fp){"), kr(!0, !0), br.push("}else{"), kr(!0, !1), br.push("}}else{if(fp){"), kr(!1, !0), br.push("}else{"), kr(!1, !1), br.push("}")), br.push("}}return " + Lr);
+       var Sr = pr.join("") + br.join("");
+       return new Function(Sr)()
+     }
+     Lr.partial = qr(!1), Lr.full = qr(!0)
+   },
+   40562: (rr, Lr, tr) => {
+     rr.exports = function(rr, Lr, tr, Kr, Rr, Hr, Er, Yr, Fr) {
+       ! function(rr, Lr) {
+         var tr = 8 * sr.log2(Lr + 1) * (rr + 1) | 0,
+           Kr = sr.nextPow2(xr * tr);
+         gr.length < Kr && (pr.free(gr), gr = pr.mallocInt32(Kr));
+         var Cr = sr.nextPow2(jr * tr);
+         cr.length < Cr && (pr.free(cr), cr = pr.mallocDouble(Cr))
+       }(rr, Kr + Er);
+       var ir, nr = 0,
+ ... (64 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L42-L46` → after: `L366-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L366-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L366-L410) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L42-L46)

```diff
-       attachElement() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           ee = !Ee.d.ForceAttachControlToAlwaysPreventDefault && ee, this.attachedToElement = !0, this.noPreventDefault = ee;
-           for (const Me in this.attached) this.attached[Me].attachControl(ee)
+     };
+     var pr = tr(40515),
+       sr = tr(40522),
+       Kr = tr(40570),
+       Cr = Kr.partial,
+       br = Kr.full,
+       kr = tr(40547),
+       Sr = tr(40576),
+       Rr = tr(40579),
+       Nr = 128,
+       yr = 1 << 22,
+       qr = 1 << 22,
+       Br = Rr("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       ar = Rr("lo===p0", ["p0"]),
+       er = Rr("lo<p0", ["p0"]),
+       Zr = Rr("hi<=p0", ["p0"]),
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L49-L52` → after: `L413-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L413-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L413-L434) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L49-L52)

```diff
-       detachElement() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const Me in this.attached) this.attached[Me].detachControl(), ee && (this.attached[Me].camera = null);
-         this.attachedToElement = !1
+     }
+ 
+     function ur(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
+       var Rr = 2 * rr,
+         Nr = br * Rr,
+         yr = kr[Nr + Lr];
+       rr: for (var qr = pr, Br = pr * Rr; qr < sr; ++qr, Br += Rr) {
+         var ar = Cr[qr];
+         if (ar !== Sr) {
+           var er = Kr[Br + Lr],
+             Zr = Kr[Br + Lr + rr];
+           if (!(yr < er || Zr < yr)) {
+             for (var vr = Lr + 1; vr < rr; ++vr) {
+               er = Kr[Br + vr], Zr = Kr[Br + vr + rr];
+               var wr = kr[Nr + vr],
+                 xr = kr[Nr + vr + rr];
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L54-L58` → after: `L436-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L436-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L436-L476) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L54-L58)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const ee in this.attached) {
-           const Me = this.attached[ee];
-           Me.checkInputs && (this.checkInputs = this._addCheckInputs(Me.checkInputs.bind(Me)))
+     }
+   },
+   40576: (rr, Lr, tr) => {
+     rr.exports = function(rr, Lr, tr, Cr, br, kr) {
+       if (Cr <= tr + 1) return tr;
+       var Sr = tr,
+         Rr = Cr,
+         Nr = Cr + tr >>> 1,
+         yr = 2 * rr,
+         qr = Nr,
+         Br = br[yr * Nr + Lr];
+       for (; Sr < Rr;) {
+         if (Rr - Sr < sr) {
+           Kr(rr, Lr, Sr, Rr, br, kr), Br = br[yr * Nr + Lr];
+           break
+         }
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L61-L62` → after: `L479-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L479-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L479-L521) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       return pr(rr, Lr, tr, Nr, br, kr, br[yr * Nr + Lr])
+     };
+     var pr = tr(40579)("lo<p0", ["p0"]),
+       sr = 8;
+ 
+     function Kr(rr, Lr, tr, pr, sr, Kr) {
+       for (var Cr = 2 * rr, br = Cr * (tr + 1) + Lr, kr = tr + 1; kr < pr; ++kr, br += Cr)
+         for (var Sr = sr[br], Rr = kr, Nr = Cr * (kr - 1); Rr > tr && sr[Nr + Lr] > Sr; --Rr, Nr -= Cr) {
+           for (var yr = Nr, qr = Nr + Cr, Br = 0; Br < Cr; ++Br, ++yr, ++qr) {
+             var ar = sr[yr];
+             sr[yr] = sr[qr], sr[qr] = ar
+           }
+           var er = Kr[Rr];
+           Kr[Rr] = Kr[Rr - 1], Kr[Rr - 1] = er
+         }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L64-L69` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L523-L590) · [Before (L64-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L64-L69)

```diff
-       serialize(ee) {
-         const Me = {};
-         for (const Pe in this.attached) {
-           const ee = this.attached[Pe],
-             Be = fe.e.Serialize(ee);
-           Me[ee.getClassName()] = Be
+     }
+ 
+     function pr(rr, Lr, tr) {
+       Lr *= 2;
+       var pr = tr[rr *= 2],
+         sr = tr[rr + 1];
+       tr[rr] = tr[Lr], tr[rr + 1] = tr[Lr + 1], tr[Lr] = pr, tr[Lr + 1] = sr
+     }
+ 
+     function sr(rr, Lr, tr) {
+       Lr *= 2, tr[rr *= 2] = tr[Lr], tr[rr + 1] = tr[Lr + 1]
+     }
+ 
+     function Kr(rr, Lr, tr, pr) {
+       Lr *= 2, tr *= 2;
+       var sr = pr[rr *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L71-L82` → after: `L592-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L592-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L592-L637) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L71-L82)

```diff
-         ee.inputsmgr = Me
-       }
-       parse(ee) {
-         const Me = ee.inputsmgr;
-         if (Me) {
-           this.clear();
-           for (const ee in Me) {
-             const Pe = Ne[ee];
-             if (Pe) {
-               const Be = Me[ee],
-                 Ee = fe.e.Parse((() => new Pe), Be, null);
-               this.add(Ee)
+       Cr(rr, cr - 1, ur, Hr, Nr), Cr(Rr, lr + 1, Er, Yr, Nr), cr - 2 - rr <= Lr ? tr(rr, cr - 2, Nr) : Sr(rr, cr - 2, Nr), Rr - (lr + 2) <= Lr ? tr(lr + 2, Rr, Nr) : Sr(lr + 2, Rr, Nr), lr - cr <= Lr ? tr(cr, lr, Nr) : Sr(cr, lr, Nr)
+     }
+   },
+   40547: (rr, Lr, tr) => {
+     rr.exports = {
+       init: function(rr) {
+         var Lr = sr.nextPow2(rr);
+         kr.length < Lr && (pr.free(kr), kr = pr.mallocInt32(Lr));
+         Sr.length < Lr && (pr.free(Sr), Sr = pr.mallocInt32(Lr));
+         Rr.length < Lr && (pr.free(Rr), Rr = pr.mallocInt32(Lr));
+         Nr.length < Lr && (pr.free(Nr), Nr = pr.mallocInt32(Lr));
+         yr.length < Lr && (pr.free(yr), yr = pr.mallocInt32(Lr));
+         qr.length < Lr && (pr.free(qr), qr = pr.mallocInt32(Lr));
+         var tr = 8 * Lr;
+         Br.length < tr && (pr.free(Br), Br = pr.mallocDouble(tr))
+       },
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L85-L90` → after: `L641-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L641-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L641-L761) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L85-L90)

```diff
-         } else
-           for (const Pe in this.attached) {
-             const Me = Ne[this.attached[Pe].getClassName()];
-             if (Me) {
-               const Be = fe.e.Parse((() => new Me), ee, null);
-               this.remove(this.attached[Pe]), this.add(Be)
+         }
+       },
+       sweepComplete: function(rr, Lr, tr, pr, sr, Cr, br, Zr, vr, wr) {
+         for (var xr = 0, jr = 2 * rr, gr = rr - 1, cr = jr - 1, lr = tr; lr < pr; ++lr) {
+           var fr = Cr[lr] + 1 << 1,
+             ur = jr * lr;
+           Br[xr++] = sr[ur + gr], Br[xr++] = -fr, Br[xr++] = sr[ur + cr], Br[xr++] = fr
+         }
+         for (lr = br; lr < Zr; ++lr) {
+           fr = wr[lr] + 1 << 1;
+           var Hr = jr * lr;
+           Br[xr++] = vr[Hr + gr], Br[xr++] = 1 | -fr, Br[xr++] = vr[Hr + cr], Br[xr++] = 1 | fr
+         }
+         var Er = xr >>> 1;
+         Kr(Br, Er);
+         var Yr = 0,
+ ... (105 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L96-L101` → after: `L796-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L796-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L796-L820) · [Before (L96-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L96-L101)

```diff
-   43255: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => Be.c
-     });
-     var Be = Pe(43260);
-     (0, Be.d)()
+   40529: rr => {
+     function Lr(rr, tr, pr) {
+       var sr = 0 | rr[pr];
+       if (sr <= 0) return [];
+       var Kr, Cr = new Array(sr);
+       if (pr === rr.length - 1)
+         for (Kr = 0; Kr < sr; ++Kr) Cr[Kr] = tr;
+       else
+         for (Kr = 0; Kr < sr; ++Kr) Cr[Kr] = Lr(rr, tr, pr + 1);
+       return Cr
+     }
+     rr.exports = function(rr, tr) {
+       switch ("undefined" === typeof tr && (tr = 0), typeof rr) {
+         case "number":
+           if (rr > 0) return function(rr, Lr) {
+             var tr, pr;
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L103-L147` → after: `L822-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L822-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L822-L864) · [Before (L103-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L103-L147)

```diff
-   43260: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Ue,
-       d: () => ke
-     });
-     var Be = Pe(43010),
-       fe = Pe(43017),
-       Ee = Pe(39549),
-       Ne = Pe(39674),
-       Qe = Pe(43268),
-       Fe = Pe(43225),
-       ge = Pe(39593);
-     let Ue = (() => {
-         var ee;
-         let Me, Pe, Fe = Qe.e,
-           ge = [],
- ... (29 more removed lines; see GitHub link above)
+   40477: (rr, Lr, tr) => {
+     rr.exports = function() {
+       var rr = this;
+       this.components = {}, this.comps = this.components;
+       var Lr = this.components,
+         tr = 1,
+         sr = {},
+         Kr = [],
+         Cr = [],
+         br = {
+           timeout: !1,
+           removals: [],
+           multiComps: []
+         };
+ 
+       function kr(rr, tr) {
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L149-L150` → after: `L866-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L866-L869) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L149-L150)

```diff
-           getTypeID() {
-             return Qe.e.LIGHTTYPEID_HEMISPHERICLIGHT
+           rr.length = 0
+         }(br.multiComps), br.removals.length && function(rr) {
+           for (var Lr = 0; Lr < rr.length; Lr++) {
+             rr[Lr].flush()
```

#### 18. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L152-L153` → after: `L871-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L871-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L871-L986) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L152-L153)

```diff
-           prepareLightSpecificDefines(ee, Me) {
-             ee["HEMILIGHT" + Me] = !0
+           rr.length = 0
+         }(br.removals)
+       }
+       this.oa = sr, this._systems = Kr, this._renderSystems = Cr, this.O4 = function(Lr) {
+         var pr = tr++;
+         return Array.isArray(Lr) && Lr.forEach((Lr => rr.Qm(pr, Lr))), pr
+       }, this.deleteEntity = function(Lr) {
+         return Object.keys(sr).forEach((rr => {
+           sr[rr].hash[Lr] && kr(Lr, rr)
+         })), rr
+       }, this.xsr = function(rr) {
+         if (!rr) throw new Error("Missing component definition");
+         var tr = rr.name;
+         if (!tr) throw new Error("Component definition must have a name property.");
+         if ("string" !== typeof tr) throw new Error("Component name must be a string.");
+         if ("" === tr) throw new Error("Component name must be a non-empty string.");
+ ... (100 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L155-L191` → after: `L988-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L988-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L988-L1069) · [Before (L155-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L155-L191)

```diff
-         }, (() => {
-           const Ee = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fe[Symbol.metadata] ?? null) : void 0;
-           Me = [(0, fe.l)()], Pe = [(0, fe.H)()], (0, Be.j)(null, null, Me, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: ee => "groundColor" in ee,
-               get: ee => ee.groundColor,
-               set: (ee, Me) => {
-                 ee.groundColor = Me
-               }
-             },
-             metadata: Ee
-           }, ge, Ue), (0, Be.j)(null, null, Pe, {
- ... (21 more removed lines; see GitHub link above)
+         }(tr, Cr, kr, Kr), rr
+       }
+     };
+     var pr = tr(40486)
+   },
+   40486: rr => {
+     function Lr(rr, Lr) {
+       var tr = rr._map[Lr];
+       if (delete rr.hash[Lr], delete rr._map[Lr], tr === rr.list.length - 1) rr.list.pop(), rr._idList.pop();
+       else {
+         var pr = rr.list.pop();
+         rr.list[tr] = pr;
+         var sr = rr._idList.pop();
+         rr._idList[tr] = sr, rr._map[sr] = tr
+       }
+     }
+ ... (66 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L193-L194` → after: `L1071-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1071-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1071-L1335) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L193-L194)

```diff
-     function ke() {
-       Ke || (Ke = !0, Fe.c.AddNodeConstructor("Light_Type_3", ((ee, Me) => () => new Ue(ee, Ee.v.Zero(), Me))), (0, ge.h)("BABYLON.HemisphericLight", Ue))
+     function Ar(rr, Lr) {
+       return rr.set(Lr[0], Lr[1]), rr
+     }
+ 
+     function dr(rr, Lr) {
+       return rr.add(Lr), rr
+     }
+ 
+     function Ir(rr, Lr, tr, pr) {
+       var sr = -1,
+         Kr = rr ? rr.length : 0;
+       for (pr && Kr && (tr = rr[++sr]); ++sr < Kr;) tr = Lr(tr, rr[sr], sr, rr);
+       return tr
+     }
+ 
+     function Xr(rr) {
+ ... (249 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L197` → after: `L1520-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1520-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1520-L1607) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L197)

```diff
-   39666: (ee, Me, Pe) => {
+   39954: (rr, Lr, tr) => {
+     var pr = tr(39959);
+ 
+     function sr(rr) {
+       for (var Lr, tr, sr = 0, Kr = rr.length, Cr = 0; Cr < rr.length;) {
+         for (Lr = rr[Cr], tr = 0; Cr < Kr && rr[Cr] === Lr;) ++Cr, ++tr;
+         sr += pr.log2(tr) / 7 | 0, sr += pr.log2(Lr >>> 0) / 7 | 0, sr += 2
+       }
+       return sr
+     }
+     Lr.size = sr, Lr.encode = function(rr, Lr) {
+       Lr || (Lr = new Uint8Array(sr(rr)));
+       for (var tr, pr, Kr = 0, Cr = Lr.length, br = 0; br < rr.length;) {
+         for (tr = rr[br], pr = 0; br < rr.length && rr[br] === tr;) ++br, ++pr;
+         for (; Kr < Cr && pr >= 128;) Lr[Kr++] = 128 + (127 & pr), pr >>>= 7;
+         if (Kr >= Cr) throw new Error("RLE buffer overflow");
+ ... (72 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L199-L200` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1609-L1610) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L199-L200)

```diff
-       Color3: () => Be.b,
-       d: () => Be.c
+       Color3: () => pr.d,
+       d: () => pr.f
```

#### 23. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L202-L203` → after: `L1612-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1612-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1612-L1613) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L202-L203)

```diff
-     var Be = Pe(39674);
-     (0, Be.e)()
+     var pr = tr(39406);
+     (0, pr.j)()
```

#### 24. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L205` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1615) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L205)

```diff
-   40247: (ee, Me, Pe) => {
+   39991: (rr, Lr, tr) => {
```

#### 25. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L207` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1617) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L207)

```diff
-       d: () => fe
+       c: () => sr
```

#### 26. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L209` → after: `L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1619) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L209)

```diff
-     var Be = Pe(40253);
+     var pr = tr(39997);
```

#### 27. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L213` → after: `L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1623) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L213)

```diff
-         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
+         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
```

#### 28. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L250` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1660) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L250)

```diff
-   40253: (ee, Me, Pe) => {
+   39997: (rr, Lr, tr) => {
```

#### 29. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L252` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1662) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L252)

```diff
-       d: () => fe
+       e: () => sr
```

#### 30. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L254` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1664) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L254)

```diff
-     var Be = Pe(39549);
+     var pr = tr(39282);
```

#### 31. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L257` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1667) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L257)

```diff
-         this.normal = new Be.v(ee, Me, Pe), this.d = fe
+         this.normal = new pr.r(rr, Lr, tr), this.d = sr
```

#### 32. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L259` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1669) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L259)

```diff
-       GEe() {
+       VKr() {
```

#### 33. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L306` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1716) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L306)

```diff
-         return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
+         return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
```

#### 34. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L309` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1719) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L309)

```diff
-         return Be.v.Dot(this.normal, ee) <= Me
+         return pr.r.Dot(this.normal, rr) <= Lr
```

#### 35. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L312` → after: `L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1722) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L312)

```diff
-         return Be.v.Dot(ee, this.normal) + this.d
+         return pr.r.Dot(rr, this.normal) + this.d
```

#### 36. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L326` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1736) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L326)

```diff
-         return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
+         return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
```

#### 37. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L330` → after: `L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1740) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L330)

```diff
-         return Be.v.Dot(Pe, Me) + fe
+         return pr.r.Dot(tr, Lr) + sr
```

#### 38. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L333` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1743) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L333)

```diff
-     fe._TmpMatrix = Be.e.Identity()
+     sr._TmpMatrix = pr.c.Identity()
```

#### 39. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L335` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1745) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L335)

```diff
-   39545: (ee, Me, Pe) => {
+   39277: (rr, Lr, tr) => {
```

#### 40. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L337-L343` → after: `L1747-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1747-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1747-L1753) · [Before (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L337-L343)

```diff
-       Matrix: () => Be.e,
-       Quaternion: () => Be.g,
-       RegisterMathVector: () => Be.k,
-       TmpVectors: () => Be.o,
-       Vector2: () => Be.s,
-       qd: () => Be.v,
-       Vector4: () => Be.x
+       Matrix: () => pr.c,
+       Quaternion: () => pr.e,
+       RegisterMathVector: () => pr.h,
+       TmpVectors: () => pr.k,
+       Vector2: () => pr.n,
+       ra: () => pr.r,
+       Vector4: () => pr.u
```

#### 41. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L345-L346` → after: `L1755-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1755-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1755-L1756) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L345-L346)

```diff
-     var Be = Pe(39549);
-     (0, Be.k)()
+     var pr = tr(39282);
+     (0, pr.h)()
```

#### 42. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L348` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1758) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L348)

```diff
-   40608: (ee, Me, Pe) => {
+   40320: (rr, Lr, tr) => {
```

#### 43. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L367-L751` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1777) · [Before (L367-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L367-L751)

```diff
-   43402: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       e: () => ge
-     });
-     var Be = Pe(39549),
-       fe = Pe(39674),
-       Ee = Pe(43411),
-       Ne = Pe(43423),
-       Qe = Pe(43442);
- 
-     function Fe(ee) {
-       let Me = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const Pe = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Ee = [],
-         Fe = ee.width || ee.size || 1,
-         ge = ee.height || ee.size || 1,
- ... (369 more removed lines; see GitHub link above)
+   40150: (rr, Lr, tr) => {
```

#### 44. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L755` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1781) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L755)

```diff
-         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
+         return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
```

#### 45. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L765-L838` → after: `L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/275.js#L1786) · [Before (L765-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/275.js#L765-L838)

```diff
-     });
-     class Be {
-       static _CheckLimit(ee, Me) {
-         let Pe = Be._LogLimitOutputs[ee];
-         return Pe ? Pe.current++ : (Pe = {
-           limit: Me,
-           current: 1
-         }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
-       }
-       static _GenerateLimitMessage(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const Pe = Be._LogLimitOutputs[ee];
-         if (!Pe || !Be.MessageLimitReached) return;
-         const fe = this._Levels[Me];
-         Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
-       }
- ... (58 more removed lines; see GitHub link above)
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276, 281];
+ export const ids = [276, 282, 286];
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   55501: (ee, Me, Pe) => {
+   43019: (rr, Lr, tr) => {
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       c: () => Ne
+       d: () => Cr,
+       g: () => br
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L10` → after: `L9-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L9-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L9-L191) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L8-L10)

```diff
-     var Be = Pe(55434),
-       fe = Pe(43001);
-     let Ee = !1;
+     var pr = tr(41029),
+       sr = tr(42797),
+       Kr = tr(42982),
+       Cr = {};
+     class br {
+       constructor(rr) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = rr, this.checkInputs = () => {}
+       }
+       add(rr) {
+         const Lr = rr.getSimpleName();
+         this.attached[Lr] ? pr.b.Warn("camera input of type " + Lr + " already exists on camera") : (this.attached[Lr] = rr, rr.camera = this.camera, rr.checkInputs && (this.checkInputs = this._addCheckInputs(rr.checkInputs.bind(rr))), this.attachedToElement && rr.attachControl(t … [truncated]
+       }
+       remove(rr) {
+         for (const Lr in this.attached) {
+           const tr = this.attached[Lr];
+           if (tr === rr) return tr.detachControl(), tr.camera = null, delete this.attached[Lr], void this.rebuildInputCheck()
+ ... (167 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L13-L30` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L194) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L13-L30)

```diff
-       Ee || (Ee = !0, fe.b.prototype._sphericalPolynomialTargetSize = 0, fe.b.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(fe.b.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Be.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = ee, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
-         },
-         set: function(ee) {
-           this._texture && (this._texture._sphericalPolynomial = ee)
-         },
-         enumerable: !0,
- ... (2 more removed lines; see GitHub link above)
+       Nr || (Nr = !0, kr.d.AddNodeConstructor("Light_Type_3", ((rr, Lr) => () => new Rr(rr, Kr.r.Zero(), Lr))), (0, Sr.h)("BABYLON.HemisphericLight", Rr))
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L33` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L197) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L33)

```diff
-   39666: (ee, Me, Pe) => {
+   39402: (rr, Lr, tr) => {
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L35-L36` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L199-L200) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L35-L36)

```diff
-       Color3: () => Be.b,
-       d: () => Be.c
+       Color3: () => pr.d,
+       d: () => pr.f
```

#### 8. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L38-L39` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L202-L203) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L38-L39)

```diff
-     var Be = Pe(39674);
-     (0, Be.e)()
+     var pr = tr(39406);
+     (0, pr.j)()
```

#### 9. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L41` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L205) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L41)

```diff
-   40247: (ee, Me, Pe) => {
+   39991: (rr, Lr, tr) => {
```

#### 10. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L43` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L207) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L43)

```diff
-       d: () => fe
+       c: () => sr
```

#### 11. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L45` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L209) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L45)

```diff
-     var Be = Pe(40253);
+     var pr = tr(39997);
```

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L49` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L213) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L49)

```diff
-         for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
+         for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L86` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L250) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L86)

```diff
-   40253: (ee, Me, Pe) => {
+   39997: (rr, Lr, tr) => {
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L88` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L252) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L88)

```diff
-       d: () => fe
+       e: () => sr
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L90` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L254) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L90)

```diff
-     var Be = Pe(39549);
+     var pr = tr(39282);
```

#### 16. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L93` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L257) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L93)

```diff
-         this.normal = new Be.v(ee, Me, Pe), this.d = fe
+         this.normal = new pr.r(rr, Lr, tr), this.d = sr
```

#### 17. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L95` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L259) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L95)

```diff
-       GEe() {
+       VKr() {
```

#### 18. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L142` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L306) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L142)

```diff
-         return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
+         return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
```

#### 19. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L145` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L309) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L145)

```diff
-         return Be.v.Dot(this.normal, ee) <= Me
+         return pr.r.Dot(this.normal, rr) <= Lr
```

#### 20. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L148` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L312) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L148)

```diff
-         return Be.v.Dot(ee, this.normal) + this.d
+         return pr.r.Dot(rr, this.normal) + this.d
```

#### 21. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L162` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L326) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L162)

```diff
-         return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
+         return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
```

#### 22. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L166` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L330) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L166)

```diff
-         return Be.v.Dot(Pe, Me) + fe
+         return pr.r.Dot(tr, Lr) + sr
```

#### 23. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L169` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L333) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L169)

```diff
-     fe._TmpMatrix = Be.e.Identity()
+     sr._TmpMatrix = pr.c.Identity()
```

#### 24. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L171` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L335) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L171)

```diff
-   39545: (ee, Me, Pe) => {
+   39277: (rr, Lr, tr) => {
```

#### 25. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L173-L179` → after: `L337-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L337-L343) · [Before (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L173-L179)

```diff
-       Matrix: () => Be.e,
-       Quaternion: () => Be.g,
-       RegisterMathVector: () => Be.k,
-       TmpVectors: () => Be.o,
-       Vector2: () => Be.s,
-       qd: () => Be.v,
-       Vector4: () => Be.x
+       Matrix: () => pr.c,
+       Quaternion: () => pr.e,
+       RegisterMathVector: () => pr.h,
+       TmpVectors: () => pr.k,
+       Vector2: () => pr.n,
+       ra: () => pr.r,
+       Vector4: () => pr.u
```

#### 26. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L181-L182` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L345-L346) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L181-L182)

```diff
-     var Be = Pe(39549);
-     (0, Be.k)()
+     var pr = tr(39282);
+     (0, pr.h)()
```

#### 27. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L184` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L348) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L184)

```diff
-   40608: (ee, Me, Pe) => {
+   40320: (rr, Lr, tr) => {
```

#### 28. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L203` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L367) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L203)

```diff
-   55434: (ee, Me, Pe) => {
+   43183: (rr, Lr, tr) => {
```

#### 29. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L207-L214` → after: `L371-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L371-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L371-L425) · [Before (L207-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L207-L214)

```diff
-     var Be = Pe(39549),
-       fe = Pe(39582),
-       Ee = Pe(42996),
-       Ne = Pe(39558),
-       Qe = Pe(39674);
-     class Fe {
-       constructor(ee, Me, Pe, Be) {
-         this.name = ee, this.worldAxisForNormal = Me, this.worldAxisForFileX = Pe, this.worldAxisForFileY = Be
+     var pr = tr(39282),
+       sr = tr(39406),
+       Kr = tr(43186),
+       Cr = tr(43195),
+       br = tr(43212);
+ 
+     function kr(rr) {
+       let Lr = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const tr = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         Kr = [],
+         kr = rr.width || rr.size || 1,
+         Sr = rr.height || rr.size || 1,
+         Rr = rr.depth || rr.size || 1,
+         Nr = rr.wrap || !1;
+       let yr = void 0 === rr.topBaseAt ? 1 : rr.topBaseAt,
+         qr = void 0 === rr.bottomBaseAt ? 0 : rr.bottomBaseAt;
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L217-L283` → after: `L429-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L429-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L429-L480) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L217-L283)

```diff
-     class ge {
-       static _NearestPow2Floor(ee) {
-         return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(ee) {
-         if (!ee.isCube) return null;
-         ee.oW()?.xd().flushFramebuffer();
-         const Me = ee.getSize().width,
-           Pe = ee._sphericalPolynomialTargetSize,
-           Be = Pe > 0 ? this._NearestPow2Floor(Pe) : 0,
-           fe = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
-           Ee = Be > 0 && Be < Me && fe,
-           Ne = Ee ? Math.max(0, Math.round(Math.log2(Me / Be))) : 0,
-           Qe = Ee ? Math.max(1, Math.floor(Me / Math.pow(2, Ne))) : Me,
-           Fe = ee.readPixels(0, Ne, void 0, !1),
-           ge = ee.readPixels(1, Ne, void 0, !1);
- ... (51 more removed lines; see GitHub link above)
+ 
+     function Sr(rr) {
+       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const pr = new Kr.c(rr, tr);
+       Lr.sideOrientation = Kr.c._GetDefaultSideOrientation(Lr.sideOrientation), pr._originalBuilderSideOrientation = Lr.sideOrientation;
+       return kr(Lr).applyToMesh(pr, Lr.updatable), pr
+     }
+     let Rr = !1;
+     Rr || (Rr = !0, Cr.b.CreateBox = kr, Kr.c.CreateBox = function(rr, Lr) {
+       return Sr(rr, {
+         size: Lr,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     })
+ ... (36 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L291-L338` → after: `L485-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L485-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L485-L523) · [Before (L291-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L291-L338)

```diff
-       static ConvertCubeMapToSphericalPolynomial(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Pe = Me > 0 ? this._NearestPow2Floor(Me) : 0;
-         if (Pe > 0 && ee.size > Pe) {
-           const Me = 5 === ee.format ? 4 : 3,
-             Be = ["right", "left", "up", "down", "front", "back"],
-             fe = {};
-           for (const Ee of Be) fe[Ee] = this._DownsampleFace(ee[Ee], ee.size, Pe, Me);
-           ee = {
-             ...ee,
-             ...fe,
-             size: Pe
-           }
-         }
-         const Be = new Ee.e;
-         let Fe = 0;
- ... (32 more removed lines; see GitHub link above)
+       const kr = new Kr.b;
+       return kr.indices = Lr, kr.positions = tr, sr && (kr.colors = Cr), kr
+     }
+ 
+     function Rr(rr) {
+       const Lr = rr.dashSize || 3,
+         tr = rr.gapSize || 1,
+         sr = rr.dashNb || 200,
+         Cr = rr.points,
+         br = [],
+         kr = [],
+         Sr = pr.r.Zero();
+       let Rr, Nr, yr, qr = 0,
+         Br = 0;
+       for (yr = 0; yr < Cr.length - 1; yr++) Cr[yr + 1].subtractToRef(Cr[yr], Sr), qr += Sr.length();
+       const ar = qr / sr,
+ ... (23 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L340-L341` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L525) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L340-L341)

```diff
-         const ie = 6 * (4 * Math.PI) / 6 / Fe;
-         return Be.scaleInPlace(ie), Be.convertIncidentRadianceToIrradiance(), Be.convertIrradianceToLambertianRadiance(), Ee.h.FromHarmonics(Be)
+         return pr.updateVerticesData(br.m.PositionKind, rr, !1, !1), Kr && Lr && pr.updateVerticesData(br.m.ColorKind, Lr, !1, !1), pr.refreshBoundingInfo(), pr
```

#### 33. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L344-L359` → after: `L531-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L531-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L531-L542) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L344-L359)

```diff
-     ge._FileFaces = [new Fe("right", new Be.v(1, 0, 0), new Be.v(0, 0, -1), new Be.v(0, -1, 0)), new Fe("left", new Be.v(-1, 0, 0), new Be.v(0, 0, 1), new Be.v(0, -1, 0)), new Fe("up", new Be.v(0, 1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, 1)), new Fe("down", new Be.v(0, -1, 0), ne … [truncated]
-   },
-   55312: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Be.i,
-       e: () => Be.n
-     });
-     var Be = Pe(43056);
-     (0, Be.r)()
-   },
-   40391: (ee, Me, Pe) => {
-     function Be() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
-         const Me = 16 * Math.random() | 0;
-         return ("x" === ee ? Me : 3 & Me | 8).toString(16)
-       }))
+ 
+     function yr(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const pr = Lr.colors ? [Lr.colors] : null;
+       return Nr(rr, {
+         lines: [Lr.points],
+         updatable: Lr.updatable,
+         instance: Lr.instance,
+         colors: pr,
+         useVertexAlpha: Lr.useVertexAlpha,
+         material: Lr.material
+       }, tr)
```

#### 34. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L361-L400` → after: `L544-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L544-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L544-L563) · [Before (L361-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L361-L400)

```diff
-     Pe.d(Me, {
-       e: () => Be
-     })
-   },
-   55473: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Ee
-     });
-     var Be = Pe(55465),
-       fe = Pe(55475);
-     class Ee {
-       static ExpandRGBDTexture(ee) {
-         const Me = ee._texture;
-         if (!Me || !ee.isRGBD) return;
-         const fe = Me.xd(),
-           Ee = fe.getCaps(),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function qr(rr, Lr) {
+       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Kr = Lr.points,
+         br = Lr.instance,
+         Sr = Lr.gapSize || 1,
+         Nr = Lr.dashSize || 3;
+       if (br) {
+         const rr = rr => {
+           const Lr = pr.r.Zero(),
+             tr = rr.length / 6;
+           let sr, Cr, kr, Sr, Rr = 0,
+             Nr = 0;
+           for (kr = 0; kr < Kr.length - 1; kr++) Kr[kr + 1].subtractToRef(Kr[kr], Lr), Rr += Lr.length();
+           const yr = Rr / tr,
+             qr = br._creationDataStorage.dashSize,
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L402-L406` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L565) · [Before (L402-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L402-L406)

```diff
-         Qe && (Ne ? Fe() : ee.onLoadObservable.addOnce(Fe))
-       }
-       static async EncodeTextureToRGBD(ee, Me) {
-         let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return Me.xd().isWebGPU ? await Pe.e(677).then((() => Pe(66151))) : await Pe.e(659).then((() => Pe(66142))), await (0, fe.c)("rgbdEncode", ee, Me, Be, 1, 5)
+         return (Lr.dashNb || Lr.dashSize || Lr.gapSize || Lr.useVertexAlpha || Lr.material) && kr.b.Warn("You have used an option other than points with the instance option. Please be aware that these other options will be ignored."), br.updateMeshPositions(rr, !1), br
```

#### 36. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L410-L420` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L588) · [Before (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L410-L420)

```diff
-   65983: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       AsyncLoop: () => Be.b,
-       RegisterTools: () => Be.c,
-       Tools: () => Be.f,
-       className: () => Be.g
-     });
-     var Be = Pe(43104);
-     (0, Be.c)()
-   },
-   55520: (ee, Me, Pe) => {
+   43239: (rr, Lr, tr) => {
```

#### 37. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L422` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L590-L591) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L422)

```diff
-       c: () => fe
+       b: () => yr,
+       f: () => ar
```

#### 38. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L424` → after: `L593-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L593-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L593-L603) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L424)

```diff
-     class Be {
+     var pr, sr, Kr = tr(39406),
+       Cr = tr(42911),
+       br = tr(43186),
+       kr = tr(43242),
+       Sr = tr(43077),
+       Rr = tr(43248),
+       Nr = tr(42666);
+     class yr extends br.c {
+       _isShaderMaterial(rr) {
+         return !!rr && "ShaderMaterial" === rr.getClassName()
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L426-L429` → after: `L605-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L605-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L605-L631) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L426-L429)

```diff
-         this._pendingActions = new Array, this._workerInfos = ee.map((ee => ({
-           workerPromise: Promise.resolve(ee),
-           idle: !0
-         })))
+         let Lr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           pr = arguments.length > 5 ? arguments[5] : void 0,
+           sr = arguments.length > 6 ? arguments[6] : void 0,
+           br = arguments.length > 7 ? arguments[7] : void 0;
+         super(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Lr, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = pr, this.useVertexAlpha = sr, this.color = new  … [truncated]
+         const kr = {
+           attributes: [Cr.m.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? kr.defines.push("#define VERTEXALPHA") : kr.needAlphaBlending = !1, this.useVertexColor ? (kr.defines.push("#define VERTEXCOLOR"), kr.attributes.push(Cr.m.ColorKind)) : (kr.uniforms.push("color"), this._color4 = new Kr.f), br) this.material = br;
+         else {
+           this.rM().zB().isWebGPU && !yr.ForceGLSL && (this._shaderLanguage = 1), kr.shaderLanguage = this._shaderLanguage, kr.extraInitializationsAsync = async () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L431-L435` → after: `L633-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L633-L637) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L431-L435)

```diff
-       dispose() {
-         for (const ee of this._workerInfos) ee.workerPromise.then((ee => {
-           ee.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
+       set material(rr) {
+         const Lr = this.material;
+         if (Lr === rr) return;
+         const tr = Lr && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(rr), tr && Lr?.dispose()
```

#### 41. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L437-L438` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L639-L640) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L437-L438)

```diff
-       push(ee) {
-         this._executeOnIdleWorker(ee) || this._pendingActions.push(ee)
+       _setInternalMaterial(rr) {
+         this._setMaterial(rr), this.material && (this.material.fillMode = Sr.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 42. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L440-L442` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L642) · [Before (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L440-L442)

```diff
-       _executeOnIdleWorker(ee) {
-         for (const Me of this._workerInfos)
-           if (Me.idle) return this._execute(Me, ee), !0;
+       get checkCollisions() {
```

#### 43. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L445-L451` → after: `L645-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L645-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L645-L657) · [Before (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L445-L451)

```diff
-       _execute(ee, Me) {
-         ee.idle = !1, ee.workerPromise.then((Pe => {
-           Me(Pe, (() => {
-             const Me = this._pendingActions.shift();
-             Me ? this._execute(ee, Me) : ee.idle = !0
-           }))
-         }))
+       set checkCollisions(rr) {}
+       _bind(rr, Lr) {
+         if (!this._geometry) return this;
+         const tr = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Lr, tr) : this._geometry._bind(Lr, tr, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: rr,
+             g: Lr,
+             b: tr
+           } = this.color;
+           this._color4.set(rr, Lr, tr, this.alpha), this.material.setColor4("color", this._color4)
+         }
+         return this
```

#### 44. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L453-L457` → after: `L659-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L659-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L659-L675) · [Before (L453-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L453-L457)

```diff
-     }
-     class fe extends Be {
-       constructor(ee, Me) {
-         let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fe.DefaultOptions;
-         super([]), this._maxWorkers = ee, this._createWorkerAsync = Me, this._options = Pe
+       _draw(rr, Lr, tr) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const pr = this.rM().zB();
+         return this._unIndexed ? pr.drawArraysType(Sr.c.LineListDrawMode, rr.verticesStart, rr.verticesCount, tr) : pr.drawElementsType(Sr.c.LineListDrawMode, rr.indexStart, rr.indexCount, tr), this
+       }
+       dispose(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Lr) && this.material?.dispose(!1, !1, !0), super.dispose(rr)
+       }
+       clone(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           tr = arguments.length > 2 ? arguments[2] : void 0;
+         if (Lr && void 0 === Lr._addToSceneRootNodes) {
+           const tr = Lr;
+           return tr.source = this, new yr(rr, this.rM(), tr.parent, tr.source, tr.doNotCloneChildren)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L459-L467` → after: `L677-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L677-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L677-L686) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L459-L467)

```diff
-       push(ee) {
-         if (!this._executeOnIdleWorker(ee))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const Me = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(Me), this._execute(Me, ee)
-           } else this._pendingActions.push(ee)
+       createInstance(rr) {
+         const Lr = new qr(rr, this);
+         if (this.xG) {
+           Lr.xG = {};
+           for (const rr in this.xG) Lr.xG[rr] = this.xG[rr]
+         }
+         return Lr
+       }
+       serialize(rr) {
+         super.serialize(rr), rr.color = this.color.VKr(), rr.alpha = this.alpha
```

#### 46. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L469-L479` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L688-L690) · [Before (L469-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L469-L479)

```diff
-       _execute(ee, Me) {
-         ee.timeoutId && (clearTimeout(ee.timeoutId), delete ee.timeoutId), super._execute(ee, ((Pe, Be) => {
-           Me(Pe, (() => {
-             Be(), ee.idle && (ee.timeoutId = setTimeout((() => {
-               ee.workerPromise.then((ee => {
-                 ee.terminate()
-               }));
-               const Me = this._workerInfos.indexOf(ee); - 1 !== Me && this._workerInfos.splice(Me, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
-           }))
-         }))
+       static Parse(rr, Lr) {
+         const tr = new yr(rr.name, Lr);
+         return tr.color = Kr.d.FromArray(rr.color), tr.alpha = rr.alpha, tr
```

#### 47. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L482-L483` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L693-L700) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L482-L483)

```diff
-     fe.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+     yr.ForceGLSL = !1;
+     class qr extends kr.c {
+       constructor(rr, Lr) {
+         super(rr, Lr), this.intersectionThreshold = Lr.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L486-L613` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L708-L710) · [Before (L486-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L486-L613)

```diff
-   66018: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       AbstractThreeMfSerializer: () => pQ,
-       BVHExporter: () => AN,
-       ContentTypeFileName: () => mQ,
-       DefaultXmlSerializerFormatOptions: () => xN,
-       DefaultXmlSerializerNumberOptions: () => TN,
-       EXT_lights_area: () => Rf,
-       EXT_mesh_gpu_instancing: () => LB,
-       EXT_texture_avif: () => NN,
-       EXT_texture_webp: () => PN,
-       GLTF2Export: () => GB,
-       GLTFData: () => ge,
-       GetXmlFieldMeta: () => yN,
-       GetXmlName: () => LN,
-       IsQualifiedName: () => aN,
- ... (112 more removed lines; see GitHub link above)
+   41024: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => Kr
```

#### 49. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L615-L617` → after: `L712-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L712-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L712-L715) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L615-L617)

```diff
-     var Be = Pe(39545),
-       fe = Pe(65983),
-       Ee = Pe(43297);
+     var pr = tr(41029);
+     const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
+       ...rr
+     } : null : rr.clone(Lr) : null;
```

#### 50. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L619-L624` → after: `L717-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L717-L730) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L619-L624)

```diff
-       static OBJ(ee, Me, Pe, Ne) {
-         const Qe = [];
-         let Fe = 1,
-           ge = 1;
-         Me && (Pe || (Pe = "mat"), Qe.push("mtllib " + Pe + ".mtl"));
-         for (let Ue = 0; Ue < ee.length; Ue++) {
+       static DeepCopy(rr, Lr, tr, Kr) {
+         let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const br = function(rr) {
+           const Lr = [];
+           do {
+             const tr = Object.getOwnPropertyNames(rr);
+             for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
+           } while (rr = Object.getPrototypeOf(rr));
+           return Lr
+         }(rr);
+         for (const Sr of br) {
+           if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
+           if (Sr.endsWith("Observable")) continue;
+           if (tr && -1 !== tr.indexOf(Sr)) continue;
```

#### 51. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L626-L667` → after: `L732-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L732-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/276.js#L732-L745) · [Before (L626-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/276.js#L626-L667)

```diff
-             Ke = Pe.name || `mesh${Ue}}`;
-           Qe.push(`o ${Ke}`);
-           let ke = null;
-           if (Ne) {
-             const ee = Pe.computeWorldMatrix(!0);
-             ke = new Be.Matrix, ee.invertToRef(ke), Pe.bakeTransformIntoVertices(ee)
-           }
-           if (Me) {
-             const ee = Pe.material;
-             ee && Qe.push("usemtl " + ee.id)
-           }
-           const ie = Pe.geometry;
-           if (!ie) {
-             fe.Tools.Warn("No geometry is present on the mesh");
-             continue
-           }
- ... (26 more removed lines; see GitHub link above)
+             Rr = typeof br;
+           if ("function" !== Rr) try {
+             if ("object" === Rr)
+               if (br instanceof Uint8Array) Lr[Sr] = Uint8Array.from(br);
+               else if (br instanceof Array) {
+               if (Lr[Sr] = [], br.length > 0)
+                 if ("object" == typeof br[0])
+                   for (let rr = 0; rr < br.length; rr++) {
+                     const tr = sr(br[rr], Lr, Cr); - 1 === Lr[Sr].indexOf(tr) && Lr[Sr].push(tr)
+                   } else Lr[Sr] = br.slice(0)
+             } else Lr[Sr] = sr(br, Lr, Cr);
+             else Lr[Sr] = br
+           } catch (kr) {
+             pr.b.Warn(kr.message)
```
