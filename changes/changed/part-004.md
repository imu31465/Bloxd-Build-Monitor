# Changed — Bundle Modifications Report (Part 004 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `4 / 82` (**253** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (482 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 125. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6830-L6935` → after: `L3695-L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3695-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3695-L3711) · [Before (L6830-L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6830-L6935)

```diff
-             children: (0, ps.jsx)("div", {
-               className: "CustomLobbyBlockGameContainer",
-               children: Object.entries(Vo).map((ss => {
-                 let [Cs, ts] = ss;
-                 return (0, ps.jsxs)("div", {
-                   className: "CustomLobbyBlockGame",
-                   children: [(0, ps.jsx)("h2", {
-                     className: "CustomLobbyBlockGameTitle",
-                     children: Ds(Cs)
-                   }), (0, ps.jsx)("div", {
-                     className: "CustomLobbyBlockCategoryContainer",
-                     children: Object.entries(ts).map((ss => {
-                       let [Cs, {
-                         tooltip: ts,
-                         blocks: ks
-                       }] = ss;
- ... (90 more removed lines; see GitHub link above)
+             jb = null === wb || null === Nb ? null : function(bb, Lb, Qb) {
+               var Yb;
+               return null !== (Yb = bb.nodes.find((bb => Math.abs(Lb - bb.centreX) <= bb.width / 2 && Math.abs(Qb - bb.centreY) <= bb.height / 2))) && void 0 !== Yb ? Yb : null
+             }(wb, Nb.toX, Nb.toY),
+             Ib = null !== jb && jb.key !== (null === Nb || void 0 === Nb ? void 0 : Nb.fromKey) ? jb : null,
+             Eb = null !== Qb && null !== Nb && null !== Ib && function(bb, Lb, Qb) {
+               return Lb !== Qb && (!bb.edges.some((bb => bb.fromKey === Lb && bb.toKey === Qb)) && !sY(bb.nodes.map((bb => bb.key)), [...bb.edges, {
+                 fromKey: Lb,
+                 toKey: Qb
+               }]))
+             }(Qb, Nb.fromKey, Ib.key);
+           let Ob = null;
+           const Bb = null === Nb || null === wb || void 0 === wb ? void 0 : wb.nodesByKey.get(Nb.fromKey);
+           if (null !== Nb && void 0 !== Bb) {
+             const bb = Bb.centreX + Bb.width / 2,
+               Lb = Bb.centreY;
+ ... (1 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6937-L6948` → after: `L3713-L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3713-L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3713-L3725) · [Before (L6937-L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6937-L6948)

```diff
-         }), [Bs]), (0, os.useEffect)((() => {
-           Bs && rs && is.current.show(function(ss) {
-             var Cs;
-             let {
-               mobType: ts,
-               mobSettings: ks
-             } = ss;
-             return {
-               mobType: ts,
-               variation: null !== (Cs = ks.variation) && void 0 !== Cs ? Cs : "default",
-               metaInfo: ks.metaInfo,
-               tamed: !(0, Gk.N)(ks.ownerDbId)
+           const hb = (bb, Lb) => {
+             var Yb, Vb;
+             xb.current.delete(bb.pointerId);
+             const Hb = (null === (Yb = Pb.current) || void 0 === Yb ? void 0 : Yb.pointerId) === bb.pointerId ? null === Qb || void 0 === Qb ? void 0 : Qb.nodesByKey.get(Pb.current.key) : void 0;
+             if ((null === (Vb = Pb.current) || void 0 === Vb ? void 0 : Vb.pointerId) === bb.pointerId && (Pb.current = null), Lb && void 0 !== Hb && null !== Qb && (Tb.current = function(bb, Lb) {
+                 var Qb;
+                 const Yb = bb.edges.find((bb => bb.toKey === Lb));
+                 if (void 0 !== Yb) return Yb.fromKey;
+                 const Vb = bb.edges.find((bb => bb.fromKey === Lb));
+                 return null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.toKey) && void 0 !== Qb ? Qb : null
+               }(Qb, Hb.key), null === mb || void 0 === mb || mb(aY(Hb.node))), null !== Nb && Nb.pointerId === bb.pointerId) {
+               const bb = null === Qb || void 0 === Qb ? void 0 : Qb.nodesByKey.get(Nb.fromKey);
+               return Lb && Eb && void 0 !== bb && null !== Ib && (Tb.current = bb.key, null === rb || void 0 === rb || rb(aY(bb.node), aY(Ib.node))), void sb(null)
```

#### 127. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6950-L6962` → after: `L3727-L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3727-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3727-L3818) · [Before (L6950-L6962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6950-L6962)

```diff
-           }(rs))
-         }), [Bs, rs]), (0, os.useEffect)((() => {
-           const ss = () => {
-             var ss;
-             const Cs = Bo.d.getMobHungerLevel(null === (ss = Ls.current) || void 0 === ss ? void 0 : ss.mobSettings.petInfo.lastFedAt);
-             if (Cs !== gs.current && (gs.current = Cs, ys()), Us.current) {
-               var ts;
-               const ss = Date.now(),
-                 Cs = Bo.d.getNextStateAt(null === (ts = Ls.current) || void 0 === ts ? void 0 : ts.mobSettings.petInfo.lastFedAt);
-               let ks = Math.floor((Cs - ss) / 1e3),
-                 os = "";
-               if (ks > 3600) {
-                 os += Math.floor(ks / 60 / 60).toString().padStart(2, "0"), os += ":", ks %= 3600
+             const Sb = zb.current;
+             null !== Sb && Sb.pointerId === bb.pointerId && (zb.current = null, Lb && (Tb.current = kY(Sb.from), null === fb || void 0 === fb || fb(aY(Sb.from), aY(Sb.to)))), 0 === xb.current.size && lb(!1)
+           };
+           return {
+             hover: kb,
+             isPanning: ab,
+             edgeDraftFromKey: null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.fromKey) && void 0 !== Lb ? Lb : null,
+             draftTarget: Ib,
+             isDraftTargetValid: Eb,
+             draftPath: Ob,
+             canAddEdges: gb,
+             canRemoveEdges: Jb,
+             canRemoveNodes: eb,
+             cancelGesture: Kb,
+             onItemPointerEnter: bb => {
+               ab || ib(bb)
+ ... (76 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6973` → after: `L3822-L3825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3822-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3822-L3825) · [Before (L6973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6973)

```diff
-         }), [rs, ys]), (0, vs.e)("showPetUi", (ss => {
+         }
+         const AV = 1.4;
+ 
+         function FV(bb) {
```

#### 129. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6975-L6976` → after: `L3827-L3841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3827-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3827-L3841) · [Before (L6975-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6975-L6976)

```diff
-             mobType: Cs,
-             mobSettings: ts
+             title: Lb,
+             hoverInfo: Qb,
+             status: Vb,
+             graph: Hb,
+             headerActions: rb,
+             filters: fb,
+             onAddEdge: mb,
+             onRemoveEdge: Ab,
+             onRemoveNode: Fb,
+             emptyMessage: wb,
+             emptyEditingMessage: Xb = wb,
+             editFilters: Tb,
+             onExport: kb,
+             onImport: ib,
+             csvExport: ab
```

#### 130. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L6978-L7304` → after: `L3843-L3907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3843-L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3843-L3907) · [Before (L6978-L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L6978-L7304)

```diff
-           Ls.current = {
-             mobType: Cs,
-             mobSettings: ts
-           }, Bs || bs()
-         }));
-         const Zs = null === (Cs = Ls.current) || void 0 === Cs ? void 0 : Cs.mobSettings.health,
-           Qs = null === (ts = Ls.current) || void 0 === ts ? void 0 : ts.mobSettings.maxHealth,
-           Is = Bo.d.getFriendshipLevelInfo(null !== (ks = null === (Es = Ls.current) || void 0 === Es ? void 0 : Es.mobSettings.petInfo.friendshipPoints) && void 0 !== ks ? ks : 0);
-         return (0, ps.jsx)(Ps.c, {
-           className: "PetUIOuter",
-           close: cs,
-           escDoesExit: !0,
-           show: Bs,
-           togglePointerLock: Fs,
-           forcePointerUnlock: Bs,
-           globallyUniqueKey: "PetUI",
- ... (311 more removed lines; see GitHub link above)
+           const {
+             t: lb
+           } = (0, Gb.F)(), sb = (0, Yb.useMemo)((() => null === Hb || 0 === Hb.nodes.length ? null : ZY(Hb)), [Hb]), [xb, zb] = (0, Yb.useState)(null), [Pb, gb] = (0, Yb.useState)(null), [Jb, eb] = (0, Yb.useState)({
+             width: 0,
+             height: 0
+           }), [Kb, Mb] = (0, Yb.useState)(!1), [ob, jb] = (0, Yb.useState)(null), Ib = (0, Yb.useRef)(null), Eb = (0, wY.y)(), Ob = SV(sb, Jb), {
+             drawnLayout: Bb,
+             drawnView: hb
+           } = Ob, tb = mV({
+             layout: sb,
+             viewState: Ob,
+             svgElement: Pb,
+             isEditing: Kb,
+             onAddEdge: mb,
+             onRemoveEdge: Ab,
+             onRemoveNode: Fb
+ ... (49 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7306` → after: `L3909-L3915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3909-L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3909-L3915) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7306)

```diff
-                   })]
+                   }
+                 }), (0, pb.jsx)(FL, {
+                   icon: "upload",
+                   label: lb("Upload Flow"),
+                   onClick: () => {
+                     (0, XY.g)(Ib.current)
+                   }
```

#### 132. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7309-L7349` → after: `L3918-L3946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3918-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3918-L3946) · [Before (L7309-L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7309-L7349)

```diff
-             })
-           })
-         })
-       })),
-       Ro = (0, os.memo)((function(ss) {
-         let {
-           food: Cs,
-           includeDescription: ts = !1
-         } = ss;
-         const ks = co(),
-           os = ks.getDefaultItemStat(Cs, "displayName"),
-           Es = ks.getDefaultItemStat(Cs, "description");
-         return (0, ps.jsx)(Lo, {
-           icon: Cs,
-           displayName: os,
-           description: ts ? Es : null
- ... (25 more removed lines; see GitHub link above)
+             }),
+             Db = null !== sb && (0, pb.jsxs)(pb.Fragment, {
+               children: [(0, pb.jsx)(FL, {
+                 icon: "minus",
+                 label: lb("Zoom Out"),
+                 onClick: () => {
+                   Ob.zoomAboutCentre(1 / AV)
+                 }
+               }), (0, pb.jsx)(FL, {
+                 icon: "plus",
+                 label: lb("Zoom In"),
+                 onClick: () => {
+                   Ob.zoomAboutCentre(AV)
+                 }
+               }), (0, pb.jsx)(FL, {
+                 icon: "eye",
+ ... (13 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7351-L7357` → after: `L3948-L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3948-L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L3948-L3997) · [Before (L7351-L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7351-L7357)

```diff
-           }),
-           children: (0, ps.jsx)("div", {
-             className: Es,
-             children: (0, ps.jsx)(ht.c, {
-               itemName: Cs,
-               amount: 1,
-               tintColor: os
+           }));
+           const nb = Kb ? Tb : void 0;
+           let vb = fb;
+           return void 0 === nb && null === ob || (vb = (0, pb.jsxs)(pb.Fragment, {
+             children: [fb, nb, null !== ob && (0, pb.jsxs)("div", {
+               className: "SmallTextLight",
+               children: [(0, pb.jsx)(Nb.b, {
+                 name: "triangle-exclamation"
+               }), " ", ob]
+             })]
+           })), (0, pb.jsx)(pL, {
+             className: Sb()("StudioEventGraph", {
+               StudioEventGraphFullscreen: Eb.isFullscreen
+             }),
+             cardRef: Eb.ref,
+             title: Lb,
+ ... (34 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7360-L7445` → after: `L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4000) · [Before (L7360-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7360-L7445)

```diff
-         })
-       }));
-     var go = ts(39904),
-       Uo = ts(2908),
-       yo = ts(1350),
-       Wo = ts(727),
-       io = ts(3840),
-       ro = ts(39930),
-       Zo = ts(717),
-       Qo = ts(3733);
- 
-     function Jo(ss) {
-       let {
-         peers: Cs
-       } = ss;
-       const [ts, ks] = (0, os.useState)(null), Es = (0, Vs.g)("players");
- ... (70 more removed lines; see GitHub link above)
+         }
```

#### 135. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7447-L7448` → after: `L4002-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4002-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4002-L4003) · [Before (L7447-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7447-L7448)

```diff
-           folders: new Map,
-           files: []
+           nodes: [],
+           edges: []
```

#### 136. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7450-L7451` → after: `L4005-L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4005-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4005-L4014) · [Before (L7450-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7450-L7451)

```diff
-         for (const Ps of ss) {
-           if (Ps === Cs) continue;
+ 
+         function XV(bb, Lb) {
+           return bb.nodes.length < VY && !GV(Lb) && !bb.nodes.some((bb => iY(bb, Lb)))
+         }
+ 
+         function GV(bb) {
+           return [bb.game_category_id, bb.event_type, bb.event_value].some((bb => bb.length > SY))
+         }
+ 
+         function TV(bb, Lb) {
```

#### 137. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7453-L7458` → after: `L4016-L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4016-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4016-L4032) · [Before (L7453-L7458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7453-L7458)

```diff
-           for (const Cs of mo(Ps)) {
-             let ts = ss.folders.get(Cs);
-             ts || (ts = {
-               folders: new Map,
-               files: []
-             }, ss.folders.set(Cs, ts)), ss = ts
+           return Lb.forEach((bb => {
+             XV(Qb, bb) && (Qb = {
+               ...Qb,
+               nodes: [...Qb.nodes, bb]
+             })
+           })), Qb
+         }
+ 
+         function kV(bb) {
+           return bb.nodes.filter((Lb => !bb.edges.some((bb => iY(bb.from, Lb) || iY(bb.to, Lb)))))
+         }
+ 
+         function iV(bb) {
+           const Lb = kV(bb);
+           return {
+             ...bb,
+ ... (1 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7462-L7475` → after: `L4035-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4035-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4035-L4093) · [Before (L7462-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7462-L7475)

```diff
-         const os = [];
-         ss.includes(Cs) && os.push({
-           kind: "file",
-           path: Cs,
-           name: jo(Cs),
-           depth: 0
-         });
-         const Es = (ss, Cs) => {
-           const ks = [...ss.folders.entries()].sort(((ss, Cs) => {
-             let [ts] = ss, [ks] = Cs;
-             return ts.localeCompare(ks)
-           }));
-           for (const [Ps, Os] of ks) {
-             const ss = ts.has(Ps);
+ 
+         function aV(bb) {
+           if ("object" !== typeof bb || null === bb) return null;
+           const {
+             game_category_id: Lb,
+             event_type: Qb,
+             event_value: Yb
+           } = bb;
+           return "string" !== typeof Lb || "string" !== typeof Qb || "string" !== typeof Yb ? null : {
+             game_category_id: Lb,
+             event_type: Qb,
+             event_value: Yb
+           }
+         }
+ 
+         function lV(bb, Lb) {
+ ... (43 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7477-L7482` → after: `L4095-L4100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4095-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4095-L4100) · [Before (L7477-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7477-L7482)

```diff
-               kind: "folder",
-               path: Ps,
-               name: jo(Ps),
-               depth: Cs,
-               collapsed: ss
-             }), ss || Es(Os, Cs + 1)
+               from: Vb,
+               to: Hb
+             }), mb.push({
+               fromKey: Sb,
+               toKey: Fb
+             })
```

#### 140. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7484-L7511` → after: `L4102-L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4102-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4102-L4110) · [Before (L7484-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7484-L7511)

```diff
-           ss.files.sort(((ss, Cs) => ss.localeCompare(Cs)));
-           for (const ts of ss.files) os.push({
-             kind: "file",
-             path: ts,
-             name: jo(ts),
-             depth: Cs
-           })
-         };
-         return Es(ks, 0), os
-       }(vs, ns, ls);
-       (0, os.useEffect)((() => {
-         Vs((ss => {
-           const Cs = new Set(ss);
-           let ts = !1;
-           for (const os of mo(ks)) ts = Cs.delete(os) || ts;
-           return ts ? Cs : ss
- ... (12 more removed lines; see GitHub link above)
+           return Sb.length > VY || fb.length > HY ? Qb(Lb("studioEventFlow:importTooLarge", {
+             maxNodes: VY,
+             maxEdges: HY
+           })) : sY(Array.from(rb), mb) ? Qb(Lb("This file isn't an event flow layout: its arrows lead round in a loop.")) : {
+             shape: {
+               nodes: Sb,
+               edges: fb
+             },
+             error: null
```

#### 141. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7513-L7558` → after: `L4112-L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4112-L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4112-L4138) · [Before (L7513-L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7513-L7558)

```diff
-           return null
-         },
-         Bs = ss => {
-           Do.NotificationProvider.showInputPopup({
-             title: "codeEditor:newFile",
-             subtitle: "codeEditor:newFilePathHint",
-             placeholderText: "lib/util.js",
-             initialValue: void 0 === ss ? void 0 : `${ss}/`,
-             submitText: "general:create",
-             secondaryButtonText: "general:cancel",
-             middleScreenPopupContainerClassName: `FileTreePathPopup ${sE.e}`,
-             validate: ss => Fs(ss)
-           }).getResult().then((ss => {
-             "notificationTornDown" !== ss && null !== ss && "submit" === ss.type && fs(ss.value)
-           }))
-         },
- ... (30 more removed lines; see GitHub link above)
+         }
+         const NV = {
+           sketchError: .02,
+           minPlayers: 10,
+           minDominance: .85,
+           minLeadDeviations: 3,
+           maxTieShare: .5,
+           minWeight: .05,
+           minShareOfStrongest: .1,
+           minSharedSuccessorShare: .8,
+           nextNameMinDominance: .6,
+           nextNameMinLeadDeviations: 1,
+           similarNameMinDominance: .75,
+           similarNameMinLeadDeviations: 2
+         };
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7560-L7570` → after: `L4140-L4151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4140-L4151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4140-L4151) · [Before (L7560-L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7560-L7570)

```diff
-           }).getResult().then((ts => {
-             "notificationTornDown" !== ts && null !== ts && "submit" === ts.type && Ms(ss, Cs(ts.value))
-           }))
-         },
-         Ks = ss => {
-           Do.NotificationProvider.showPromptPopup({
-             title: "codeEditor:deleteFile",
-             subtitle: "codeEditor:deleteFileConfirm",
-             textOpts: {
-               subtitle: {
-                 path: ss
+           }
+           const Sb = (Lb, Qb) => Math.min(PV(bb.before, Lb, Qb), Hb[Lb][Qb]),
+             rb = Vb.map((bb => bb >= Qb.minPlayers)),
+             fb = (bb, Lb) => {
+               const Yb = Hb[bb][Lb],
+                 Vb = Math.max(0, Yb - Sb(Lb, bb)),
+                 rb = Math.max(0, Yb - Sb(bb, Lb)),
+                 fb = Math.max(0, Sb(bb, Lb) + Sb(Lb, bb) - Yb);
+               return Vb + rb < Qb.minPlayers || fb > Qb.maxTieShare * Math.max(Yb, 1) ? null : {
+                 pairPlayers: Yb,
+                 strictlyBefore: Vb,
+                 strictlyAfter: rb
```

#### 143. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7573-L7590` → after: `L4154-L4168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4154-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4154-L4168) · [Before (L7573-L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7573-L7590)

```diff
-             confirmText: "general:delete",
-             destructive: !0,
-             cancelText: "general:cancel",
-             middleScreenPopupContainerClassName: sE.e
-           }).getResult().then((Cs => {
-             !0 === Cs && ws(ss)
-           }))
-         };
-       return (0, ps.jsxs)("div", {
-         className: "CodeEditorFileTree",
-         children: [(0, ps.jsxs)("div", {
-           className: "FileTreeHeader",
-           children: [(0, ps.jsx)("span", {
-             children: "Files"
-           }), Es && !as && (0, ps.jsx)(qs.o, {
-             className: "FileTreeHeaderButton",
- ... (2 more removed lines; see GitHub link above)
+             mb = (bb, Qb) => {
+               const Yb = Lb[bb],
+                 Vb = Lb[Qb];
+               return Yb && Vb ? function(bb, Lb) {
+                 if (bb.game_category_id !== Lb.game_category_id) return "none";
+                 const Qb = xV(bb),
+                   Yb = xV(Lb);
+                 if (!Qb || !Yb || Qb.start !== Yb.start || Qb.last === Yb.last) return "none";
+                 const Vb = /^\d+$/;
+                 if (!Vb.test(Qb.last) || !Vb.test(Yb.last)) return "similar";
+                 const Hb = Number(Qb.last),
+                   Sb = Number(Yb.last);
+                 if (Sb === Hb + 1) return "next";
+                 return Sb > Hb ? "similar" : "none"
+               }(Yb, Vb) : "none"
```

#### 144. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7592-L7656` → after: `L4170-L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4170-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4170-L4191) · [Before (L7592-L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7592-L7656)

```diff
-             children: (0, ps.jsx)(Ts.c, {
-               name: "plus"
-             })
-           })]
-         }), (0, ps.jsxs)("div", {
-           className: "FileTreeList",
-           children: [Gs.map((ss => {
-             const Cs = ss.path;
-             if ("folder" === ss.kind) return (0, ps.jsx)(oE, {
-               path: Cs,
-               name: ss.name,
-               depth: ss.depth,
-               collapsed: ss.collapsed,
-               onToggle: () => {
-                 var ss;
-                 ss = Cs, Vs((Cs => {
- ... (49 more removed lines; see GitHub link above)
+             Ab = [];
+           for (let Nb = 0; Nb < Yb; Nb++)
+             for (let bb = 0; bb < Yb; bb++) {
+               if (Nb === bb || !rb[Nb] || !rb[bb]) continue;
+               const Lb = fb(Nb, bb);
+               if (null === Lb) continue;
+               const {
+                 pairPlayers: Yb,
+                 strictlyBefore: Hb,
+                 strictlyAfter: Sb
+               } = Lb, Fb = Hb + Sb, wb = mb(Nb, bb), {
+                 minDominance: Xb,
+                 minLeadDeviations: Gb
+               } = zV(wb, Qb), Tb = Hb / Fb;
+               if (Tb < Xb || Hb - Sb < Gb * Math.sqrt(Fb) + 3 * Qb.sketchError * Yb) continue;
+               const kb = Hb / Math.min(Vb[Nb], Vb[bb]);
+ ... (6 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7658-L7714` → after: `L4193-L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4193-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4193-L4225) · [Before (L7658-L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7658-L7714)

```diff
-             }), Os.map((ss => {
-               var Cs;
-               const ts = Yo.d[ss],
-                 ks = Object.keys(null !== (Cs = null === ts || void 0 === ts ? void 0 : ts.files) && void 0 !== Cs ? Cs : {
-                   "index.ts": ""
-                 }).sort(((ss, Cs) => "index.ts" === ss ? -1 : "index.ts" === Cs ? 1 : ss.localeCompare(Cs)));
-               return (0, ps.jsxs)("div", {
-                 children: [(0, ps.jsx)("div", {
-                   className: "FileTreePluginName",
-                   children: (0, ro.t)(ss)
-                 }), ks.map((Cs => (0, ps.jsx)(PE, {
-                   path: Cs,
-                   nested: !0,
-                   isActive: zs === ss && hs === Cs,
-                   canRename: !1,
-                   onSelect: () => {
- ... (41 more removed lines; see GitHub link above)
+             }
+           Ab.sort(((bb, Lb) => Number("next" === Lb.nameLink) - Number("next" === bb.nameLink) || Math.round(200 * Lb.dominance) - Math.round(200 * bb.dominance) || Lb.weight - bb.weight || bb.from - Lb.from || bb.to - Lb.to));
+           const Fb = [],
+             wb = Array.from({
+               length: Yb
+             }, (() => new Set));
+           for (const Nb of Ab) gV(wb, Nb.to, Nb.from) || (Fb.push(Nb), wb[Nb.from].add(Nb.to));
+           const Xb = new Array(Yb).fill(0),
+             Gb = new Array(Yb).fill(0);
+           for (const Nb of Fb) Xb[Nb.from] = Math.max(Xb[Nb.from], Nb.weight), Gb[Nb.to] = Math.max(Gb[Nb.to], Nb.weight);
+           const Tb = Fb.filter((bb => "next" === bb.nameLink || bb.weight >= Qb.minShareOfStrongest * Xb[bb.from] || bb.weight >= Qb.minShareOfStrongest * Gb[bb.to])),
+             kb = Array.from({
+               length: Yb
+             }, (() => new Set)),
+             ib = [];
+           for (const Nb of Tb) kb[Nb.from].add(Nb.to), ib.push([Nb.from, Nb.to]);
+ ... (17 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7745-L7818` → after: `L4228-L4239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4228-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4228-L4239) · [Before (L7745-L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7745-L7818)

```diff
-       });
-       const Ds = tE(ks);
-       return (0, ps.jsxs)("div", {
-         className: vt()("FileTreeItem FileTreeFolder", Ds.className),
-         style: Ds.style,
-         children: [(0, ps.jsx)(kE, {
-           depth: ks
-         }), (0, ps.jsxs)("button", {
-           type: "button",
-           className: "FileTreeItemName",
-           "aria-expanded": !os,
-           onClick: Es,
-           children: [(0, ps.jsx)(Ts.c, {
-             className: "FileTreeFolderCaret",
-             name: os ? "caret-right" : "caret-down"
-           }), (0, ps.jsx)(Ts.c, {
- ... (58 more removed lines; see GitHub link above)
+ 
+         function zV(bb, Lb) {
+           return "next" === bb ? {
+             minDominance: Lb.nextNameMinDominance,
+             minLeadDeviations: Lb.nextNameMinLeadDeviations
+           } : "similar" === bb ? {
+             minDominance: Lb.similarNameMinDominance,
+             minLeadDeviations: Lb.similarNameMinLeadDeviations
+           } : {
+             minDominance: Lb.minDominance,
+             minLeadDeviations: Lb.minLeadDeviations
+           }
```

#### 147. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7876-L7955` → after: `L4242-L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4242-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4242-L4255) · [Before (L7876-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7876-L7955)

```diff
-     function xE(ss, Cs) {
-       var ts;
-       const ks = {
-           ...ss
-         },
-         os = (0, ro.d)(Cs),
-         Es = (0, ro.d)(ks);
-       if (Wo.k in ks && Wo.o in ks) {
-         const ss = null !== os && void 0 !== os ? os : Wo.o,
-           ts = ss === Wo.k ? Wo.o : Wo.k;
-         var Ps;
-         if (!(ss in ks)) ks[ss] = null !== (Ps = Cs[ss]) && void 0 !== Ps ? Ps : "";
-         return delete ks[ts], ks
-       }
-       var Os;
-       return os && !(os in ks) ? (Es || (ks[os] = null !== (Os = Cs[os]) && void 0 !== Os ? Os : ""), ks) : (Es || os || (ks[Wo.k] = null !== (ts = ks[Wo.k]) && void 0 !== ts ? ts : "", delete ks[Wo.o]), ks)
- ... (64 more removed lines; see GitHub link above)
+         function PV(bb, Lb, Qb) {
+           var Yb, Vb;
+           return Math.max(0, null !== (Yb = null === (Vb = bb[Lb]) || void 0 === Vb ? void 0 : Vb[Qb]) && void 0 !== Yb ? Yb : 0)
+         }
+ 
+         function gV(bb, Lb, Qb) {
+           const Yb = new Set([Lb]),
+             Vb = [Lb];
+           for (; Vb.length > 0;) {
+             const Lb = Vb.pop();
+             if (Lb === Qb) return !0;
+             bb[Lb].forEach((bb => {
+               Yb.has(bb) || (Yb.add(bb), Vb.push(bb))
+             }))
```

#### 148. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7957-L8051` → after: `L4257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4257) · [Before (L7957-L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L7957-L8051)

```diff
-           of ss) ts[Es] = Ps;
-         if (!ss.every((ss => {
-             let {
-               path: Cs,
-               text: ks
-             } = ss;
-             return (0, JC.n)(ks, (0, ro.k)(ts, Cs)) === ks
-           }))) return !1;
-         const ks = [];
-         try {
-           for (const {
-               path: Cs,
-               text: ts
-             }
-             of ss) ks.push(Cs), Cs in this.bridge.getLobbyFiles() || (this.bridge.createFile(Cs, {
-             focus: !1
- ... (79 more removed lines; see GitHub link above)
+           return !1
```

#### 149. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8053-L8065` → after: `L4259-L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4259-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4259-L4293) · [Before (L8053-L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8053-L8065)

```diff
-       }
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
-       }
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, zE.r)(this.handle))
-           } catch (ss) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", ss)
-           } finally {
-             this.recheckingDisk = !1
+ 
+         function JV(bb, Lb, Qb) {
+           const Yb = bb.map(((Lb, Qb) => function(bb, Lb) {
+               const Qb = new Set,
+                 Yb = [Lb];
+               for (; Yb.length > 0;) bb[Yb.pop()].forEach((bb => {
+                 Qb.has(bb) || (Qb.add(bb), Yb.push(bb))
+               }));
+               return Qb
+             }(bb, Qb))),
+             Vb = bb.map((bb => {
+               const Lb = Array.from(bb);
+               return new Set(Lb.filter((bb => !Lb.some((Lb => Lb !== bb && Yb[Lb].has(bb))))))
+             }));
+           let Hb = null;
+           for (let Sb = 0; Sb < bb.length; Sb++) {
+ ... (19 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8068-L8102` → after: `L4297-L4317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4297-L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4297-L4317) · [Before (L8068-L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8068-L8102)

```diff
-       }
-       async runInitialReconcileAndSync() {
-         if (this.handle && !this.reconcileInFlight) {
-           this.reconcileInFlight = !0;
-           try {
-             if (!await (0, zE.i)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
-             await this.bridge.pullLobbyFiles();
-             const Cs = this.bridge.getLobbyFiles(),
-               ts = await (0, zE.r)(this.handle);
-             for (const ss of Object.keys(Cs).filter(No.c)) {
-               if (ts[ss] === zE.l) return void this.bridge.setMessage(`Move ${ss} outside the linked folder before syncing its placeholder.`, "warning");
-               ts[ss] = No.q
-             }
-             if (hE(ts, Cs)) {
-               for (const ss of Object.keys(Cs).filter(No.c)) await (0, zE.G)(this.handle, ss, No.q);
-               return this.lastSynced = {
- ... (19 more removed lines; see GitHub link above)
+ 
+         function eV(bb, Lb, Qb) {
+           const Yb = Lb.nodes.map(aY),
+             Vb = Lb.edges.map((bb => ({
+               from: aY(bb.from),
+               to: aY(bb.to)
+             }))),
+             Hb = Yb.map(rY),
+             Sb = function(bb, Lb) {
+               const Qb = new Map;
+               bb.forEach((bb => {
+                 Qb.set(bb, [])
+               })), Lb.forEach((bb => {
+                 var Lb;
+                 null === (Lb = Qb.get(bb.toKey)) || void 0 === Lb || Lb.push(bb.fromKey)
+               }));
+ ... (5 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8104-L8111` → after: `L4319-L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4319-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4319-L4333) · [Before (L8104-L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8104-L8111)

```diff
-             } catch (ss) {
-               return console.error("[WorldCodeDirectorySync] Reconcile failed", ss), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
-             } finally {
-               this.applying = !1, this.settleAfterApplying()
-             }
-             this.beginWatch()
-           } finally {
-             this.reconcileInFlight = !1
+               return Yb
+             }(Hb, Vb.map((bb => ({
+               fromKey: rY(bb.from),
+               toKey: rY(bb.to)
+             })))),
+             rb = JSON.stringify([bb, Qb]);
+           return {
+             request: {
+               gameAnalyticsId: bb,
+               includesPlayersFromBeforeTracking: Qb,
+               nodes: Yb,
+               edges: Vb
+             },
+             nodeKeys: Hb,
+             resultKeys: Hb.map((bb => `${rb}|${Sb.get(bb)}`))
```

#### 152. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8114-L8173` → after: `L4336-L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4336-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4336-L4368) · [Before (L8114-L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8114-L8173)

```diff
-       }
-       async promptReconcile(ss) {
-         return await new Promise((Cs => {
-           const ts = [{
-               choice: "local",
-               Button: qs.c,
-               labelKey: "directorySyncUseLocal",
-               descriptionKey: "directorySyncUseLocalDescription"
-             }, {
-               choice: "live",
-               Button: qs.c,
-               labelKey: "directorySyncUseLive",
-               descriptionKey: "directorySyncUseLiveDescription"
-             }, {
-               choice: "unlink",
-               Button: qs.c,
- ... (44 more removed lines; see GitHub link above)
+ 
+         function KV(bb, Lb) {
+           const Qb = new Map;
+           return Lb.nodes.forEach((Lb => {
+             const Yb = bb.resultKeys[Lb.nodeIndex];
+             void 0 !== Yb && Qb.set(Yb, {
+               playerCount: Lb.playerCount,
+               relativeError: Lb.relativeError,
+               medianFirstPlaytimeMs: Lb.medianFirstPlaytimeMs,
+               incomingEdges: new Map(Lb.incomingEdges.map((Lb => [bb.nodeKeys[Lb.fromNodeIndex], {
+                 playerCount: Lb.playerCount,
+                 relativeError: Lb.relativeError,
+                 medianDeltaMs: Lb.medianDeltaMs
+               }])))
+             })
+           })), Qb
+ ... (17 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8175-L8191` → after: `L4370-L4375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4370-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4370-L4375) · [Before (L8175-L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8175-L8191)

```diff
-           os.getResult().then((ss => {
-             "notificationTornDown" === ss && Cs("dismissed")
-           }))
-         }))
-       }
-       beginWatch() {
-         this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, zE.D)(this.handle, (ss => {
-           this.onDiskFilesChanged(ss)
-         })), this.lobbyPollTimer = setInterval((() => {
-           this.pollRemoteLobbyFiles()
-         }), 2e3))
-       }
-       async pollRemoteLobbyFiles() {
-         if (this.running && !this.applying) try {
-           await this.bridge.pullLobbyFiles()
-         } catch (ss) {
- ... (1 more removed lines; see GitHub link above)
+             const rb = Qb.get(Vb);
+             void 0 !== rb && Yb.set(Vb, {
+               ...rb,
+               isStale: !0
+             })
+           })), Yb
```

#### 154. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8193-L8209` → after: `L4377-L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4377-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4377-L4382) · [Before (L8193-L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8193-L8209)

```diff
-       }
-       async onDiskFilesChanged(ss) {
-         if (!this.running || !this.handle || this.applying) return;
-         if (!this.bridge.canEditCode()) return;
-         const Cs = this.bridge.getLobbyFiles();
-         let ts = xE(ss, this.lastSynced);
-         for (const Es in Cs)
-           if ((0, No.c)(Es) && ts[Es] === zE.l) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
-         const ks = Object.keys(ts).filter((ss => (0, No.c)(ss) && !(ss in Cs)));
-         ks.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
-         for (const Es of Object.keys(Cs).filter(No.c))(Es in ts || ks.length > 0 || !(Es in this.lastSynced)) && (ts[Es] = No.q);
-         if (!hE(ts, ss)) {
-           this.applying = !0;
-           try {
-             await this.persistEntryRepair(ss, ts), ts = xE(await (0, zE.r)(this.handle), this.lastSynced)
-           } finally {
- ... (1 more removed lines; see GitHub link above)
+ 
+         function oV(bb) {
+           const Lb = new Set(bb.nodes.map((bb => bb.game_category_id)));
+           return bb => {
+             const Qb = lY(bb);
+             return Lb.size > 1 ? `${bb.game_category_id} / ${Qb}` : Qb
```

#### 155. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8212-L8219` → after: `L4385-L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4385-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4385-L4396) · [Before (L8212-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8212-L8219)

```diff
-         if (!hE(ts, this.lastSynced)) {
-           this.applying = !0;
-           try {
-             const ss = pE(this.lastSynced, ts);
-             if (await this.pushDiskDeltaToLobby(ts, Cs), null !== this.lastLobbySeen)
-               for (const ts of [...ss.creates, ...ss.updates, ...ss.deletes])(0, No.c)(ts) || (ts in Cs ? this.lastLobbySeen[ts] = Cs[ts] : delete this.lastLobbySeen[ts]);
-             this.lastSynced = {
-               ...ts
+ 
+         function jV(bb, Lb) {
+           const Qb = bb => {
+             const Qb = Lb.get(rY(bb));
+             return void 0 === Qb || Qb.isStale ? null : Qb
+           };
+           return bb.edges.map((bb => {
+             var Lb, Yb;
+             return {
+               edge: bb,
+               fromCounts: Qb(bb.from),
+               edgeCounts: null !== (Lb = null === (Yb = Qb(bb.to)) || void 0 === Yb ? void 0 : Yb.incomingEdges.get(rY(bb.from))) && void 0 !== Lb ? Lb : null
```

#### 156. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8221-L8225` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4398) · [Before (L8221-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8221-L8225)

```diff
-           } catch (os) {
-             console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", os), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
-           }
+           }))
```

#### 157. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8227-L8231` → after: `L4400-L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4400-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4400-L4403) · [Before (L8227-L8231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8227-L8231)

```diff
-       }
-       async persistEntryRepair(ss, Cs) {
-         if (this.handle) {
-           for (const ts of Object.keys(ss)) ts in Cs || await (0, zE.s)(this.handle, ts);
-           for (const [ts, ks] of Object.entries(Cs)) ss[ts] !== ks && await (0, zE.G)(this.handle, ts, ks)
+         const IV = 300;
+ 
+         function EV(bb, Lb) {
+           return "" === bb ? Lb("general:default") : bb === WQ ? Lb("studioBloxdCategory:label") : bb
```

#### 158. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8233-L8268` → after: `L4405-L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4405-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4405-L4422) · [Before (L8233-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8233-L8268)

```diff
-       }
-       async applyRemoteTreeToDisk(ss) {
-         if (!this.handle) return;
-         const Cs = this.lastLobbySeen;
-         if (null === Cs) return void(this.lastLobbySeen = {
-           ...ss
-         });
-         const ts = Object.keys(ss).filter((ts => Cs[ts] !== ss[ts])),
-           ks = Object.keys(Cs).filter((Cs => !(Cs in ss)));
-         if (0 !== ts.length || 0 !== ks.length) {
-           this.applying = !0;
-           try {
-             for (const Cs of [...ks, ...ts]) try {
-               if (Cs in ss) await (0, zE.G)(this.handle, Cs, ss[Cs]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [Cs]: ss[Cs]
- ... (20 more removed lines; see GitHub link above)
+         const OV = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
+         };
+ 
+         function BV(bb, Lb) {
+           const Qb = (bb, Lb) => null !== Lb && Object.hasOwn(bb, Lb) ? Lb : Object.keys(bb).sort()[0];
+           if (null === bb) return null;
+           const Yb = Qb(bb, Lb.gameCategory);
+           if (void 0 === Yb) return null;
+           const Vb = Qb(bb[Yb], Lb.eventType);
+           if (void 0 === Vb) return null;
+           const Hb = Qb(bb[Yb][Vb], Lb.eventValue);
+           return void 0 === Hb ? null : {
+             gameCategory: Yb,
+ ... (2 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8271-L8301` → after: `L4425-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4425-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4425-L4430) · [Before (L8271-L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8271-L8301)

```diff
-       }
-       async renameLobbyEntryIfSwitched(ss, Cs) {
-         const ts = function(ss, Cs) {
-           const ts = (0, ro.d)(ss),
-             ks = (0, ro.d)(Cs);
-           return ts && ks && ts !== ks ? {
-             from: ts,
-             to: ks
-           } : null
-         }(ss, Cs);
-         return !!ts && (this.bridge.renameFile(ts.from, ts.to), await this.bridge.waitForLobbyPath(ts.to, !0), !0)
-       }
-       async applyLocalTreeToLobby(ss) {
-         var Cs;
-         const ts = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), ss);
- ... (15 more removed lines; see GitHub link above)
+ 
+         function hV(bb, Lb) {
+           return null === bb ? [] : Object.keys(bb).sort().map((bb => ({
+             value: bb,
+             label: Lb(bb)
+           })))
```

#### 160. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8303-L8444` → after: `L4432-L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4432-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4432-L4465) · [Before (L8303-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8303-L8444)

```diff
-         const Ps = this.bridge.getLobbyFiles();
-         for (const hs of Object.keys(ss))(0, No.c)(hs) || Ps[hs] !== ss[hs] && await qE(this.bridge, hs, ss[hs]);
-         const Os = this.bridge.getLobbyFiles(),
-           zs = ts in Os ? ts : null !== (Cs = (0, ro.d)(Os)) && void 0 !== Cs ? Cs : Wo.k;
-         await this.bridge.ensureJoined(zs)
-       }
-       async pushDiskDeltaToLobby(ss, Cs) {
-         const ts = this.bridge.getActivePath(),
-           ks = await this.renameLobbyEntryIfSwitched(Cs, ss) ? this.bridge.getLobbyFiles() : Cs,
-           os = pE(this.lastSynced, ss),
-           Es = DE(os.deletes, ks).filter((ss => ss in ks));
-         for (const Ps of os.creates)(0, No.c)(Ps) || (Ps in this.bridge.getLobbyFiles() || (this.bridge.createFile(Ps, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(Ps, !0)), await qE(this.bridge, Ps, ss[Ps]));
-         for (const Ps of Es)(0, No.c)(Ps) ? await this.bridge.deleteSchematic(Ps) : (this.bridge.deleteFile(Ps), await this.bridge.waitForLobbyPath(Ps, !1));
-         for (const Ps of os.updates)(0, No.c)(Ps) || await qE(this.bridge, Ps, ss[Ps]);
- ... (126 more removed lines; see GitHub link above)
+ 
+         function tV(bb, Lb, Qb, Yb) {
+           var Vb;
+           const Hb = bb.find((bb => bb.value === Lb));
+           return void 0 !== Hb ? Hb : Qb && null !== Lb ? {
+             value: Lb,
+             label: Yb(Lb)
+           } : null !== (Vb = bb[0]) && void 0 !== Vb ? Vb : null
+         }
+ 
+         function CV(bb) {
+           var Lb, Qb;
+           let {
+             events: Vb,
+             picks: Hb,
+             onPicksChange: Sb,
+ ... (18 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8449-L8508` → after: `L4468-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4468-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4468-L4514) · [Before (L8449-L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8449-L8508)

```diff
-         }
-       }
-       return (0, ps.jsxs)("div", {
-         className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
-         children: [(0, ps.jsx)("div", {
-           className: "PromptGenericPopupTitle SmallTextBold",
-           children: Ps ? "New schematic" : Ds ? "Rename schematic" : "Schematic"
-         }), Ss && (0, ps.jsx)("div", {
-           className: "InputGenericPopupError SmallTextLight",
-           role: "alert",
-           children: Ss
-         }), !Os && !Ss && (0, ps.jsx)("div", {
-           className: "SmallTextLight",
-           children: "Loading schematic\u2026"
-         }), (0, ps.jsxs)("fieldset", {
-           disabled: bs,
- ... (44 more removed lines; see GitHub link above)
+           const sb = rb || null !== Xb,
+             xb = (0, Yb.useMemo)((() => hV(Vb, ab)), [Vb, ab]),
+             zb = (0, Yb.useMemo)((() => tV(xb, Nb.gameCategory, sb, ab)), [xb, Nb.gameCategory, sb, ab]),
+             Pb = null === zb ? null : null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb[zb.value]) && void 0 !== Lb ? Lb : null,
+             gb = (0, Yb.useMemo)((() => hV(Pb, ib)), [Pb, ib]),
+             Jb = (0, Yb.useMemo)((() => tV(gb, Nb.eventType, sb, ib)), [gb, Nb.eventType, sb, ib]),
+             eb = null === Jb ? null : null !== (Qb = null === Pb || void 0 === Pb ? void 0 : Pb[Jb.value]) && void 0 !== Qb ? Qb : null,
+             Kb = (0, Yb.useMemo)((() => hV(eb, ib)), [eb, ib]),
+             Mb = (0, Yb.useMemo)((() => tV(Kb, Nb.eventValue, rb, ib)), [Kb, Nb.eventValue, rb, ib]);
+           let ob = null;
+           null !== zb && null !== Jb && null !== Mb && (ob = {
+             gameCategory: zb.value,
+             eventType: Jb.value,
+             eventValue: Mb.value
+           });
+           const jb = null === zb || null === Jb ? [] : Kb.map((bb => ({
+ ... (31 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8510-L8518` → after: `L4516-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4516-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4516-L4525) · [Before (L8510-L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8510-L8518)

```diff
-               }), (0, ps.jsx)("div", {
-                 className: "InputGenericPopupButtons",
-                 children: (0, ps.jsx)(qs.c, {
-                   className: "InputGenericPopupButton",
-                   disabled: bs,
-                   onClick: () => {
-                     Ts(!1)
-                   },
-                   children: "Back"
+               }
+             })), Ib(gb, Nb.eventType, sb) && Eb((0, pb.jsx)(Rb.e, {
+               options: gb,
+               value: Jb,
+               disabled: null !== Xb,
+               onChange: bb => {
+                 Sb({
+                   ...Nb,
+                   eventType: bb.value,
+                   eventValue: rb ? null : Nb.eventValue
```

#### 163. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8520-L8552` → after: `L4527-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4527-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4527-L4530) · [Before (L8520-L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8520-L8552)

```diff
-               })]
-             }) : (0, ps.jsxs)("div", {
-               className: "InputGenericPopupButtons",
-               children: [(0, ps.jsx)(qs.c, {
-                 className: "InputGenericPopupButton",
-                 disabled: bs || !Bs,
-                 onClick: () => {
-                   (0, AE.e)(ns.current)
-                 },
-                 children: "Upload Schematic"
-               }), (0, ps.jsx)(qs.c, {
-                 className: "InputGenericPopupButton",
-                 disabled: bs || !Bs,
-                 onClick: () => {
-                   !async function() {
-                     if (Ts(!0), us(""), !Ms) try {
- ... (17 more removed lines; see GitHub link above)
+               }
+             })), Ib(Kb, Nb.eventValue, rb) && (0, pb.jsx)(Rb.e, {
+               options: Kb,
+               value: Mb,
```

#### 164. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8554-L8569` → after: `L4532-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4532-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4532-L4535) · [Before (L8554-L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8554-L8569)

```diff
-                 var Cs;
-                 const ts = null === (Cs = ss.target.files) || void 0 === Cs ? void 0 : Cs[0];
-                 if (ss.target.value = "", !ts) return;
-                 if (ts.size > No.i) return void us("The schematic file is too large.");
-                 const ks = as;
-                 As(!0);
-                 const os = new FileReader;
-                 os.onload = () => {
-                   cs({
-                     action: "upload",
-                     path: ks,
-                     base64: String(os.result).split(",")[1]
-                   })
-                 }, os.onerror = () => {
-                   console.error("Could not read schematic file", os.error), ls.current && (As(!1), us("Could not read the selected file."))
-                 }, os.readAsDataURL(ts)
+                 Sb({
+                   ...Nb,
+                   eventValue: bb.value
+                 })
```

#### 165. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8571-L8859` → after: `L4537-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4537-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4537-L4538) · [Before (L8571-L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8571-L8859)

```diff
-             })]
-           }) : Vs ? (0, ps.jsxs)(ps.Fragment, {
-             children: [!Ds && (0, ps.jsx)(XE, {
-               path: ts,
-               revision: Os.revision
-             }), !Ds && (0, ps.jsxs)("p", {
-               className: "SchematicDetails SmallTextLight",
-               children: [Math.ceil(Vs.byteSize / 1024), " KB \xb7 ", Vs.dimensions.join(" \xd7 "), " blocks"]
-             }), (0, ps.jsx)("div", {
-               className: "InputGenericPopupButtons",
-               children: Ds ? (0, ps.jsxs)(ps.Fragment, {
-                 children: [(0, ps.jsx)(qs.c, {
-                   className: "InputGenericPopupButton",
-                   disabled: bs || !Bs,
-                   onClick: () => {
-                     cs({
- ... (273 more removed lines; see GitHub link above)
+             }), void 0 !== Ab && (0, pb.jsx)(lb.ab, {
+               disabled: null === ob || !mb(ob),
```

#### 166. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8861` → after: `L4540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4540) · [Before (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8861)

```diff
-                 Ps() || os(ss)
+                 null !== ob && Ab(ob)
```

#### 167. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8863-L8881` → after: `L4542-L4551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4542-L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4542-L4551) · [Before (L8863-L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8863-L8881)

```diff
-               children: [Es && (0, ps.jsx)(Ts.c, {
-                 name: "grip-dots-vertical",
-                 className: "PanelTabGrip"
-               }), (0, ps.jsx)(Ts.c, {
-                 name: hs ? "pause" : mE[ss]
-               }), (0, ps.jsx)("span", {
-                 className: "PanelTabTitle",
-                 children: hs ? Os("codeEditorPanels:worldPaused") : Cs
-               })]
-             }), zs && (0, ps.jsx)("button", {
-               type: "button",
-               className: "PanelTabClose",
-               "aria-label": Os("codeEditorPanels:closeTab", {
-                 panel: Cs
-               }),
-               onClick: zs,
- ... (3 more removed lines; see GitHub link above)
+               children: fb
+             }), void 0 !== wb && (0, pb.jsx)(lb.ab, {
+               disabled: 0 === jb.length,
+               onClick: () => {
+                 wb(jb)
+               },
+               children: Fb
+             }), (null === zb || void 0 === zb ? void 0 : zb.value) === WQ && (0, pb.jsx)("span", {
+               className: "StudioStatsBarChartFiltersHint",
+               children: Tb("studioBloxdCategory:hint")
```

#### 168. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L8883-L9046` → after: `L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4553) · [Before (L8883-L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L8883-L9046)

```diff
-           }, ss)
-         }))
-       })
-     }
-     const sP = [
-         ["worldView", "max(18rem, 40%)"],
-         ["docs", "40%"],
-         ["ai", "max(18rem, 36%)"],
-         ["chat", "max(16rem, 24%)"]
-       ],
-       CP = ["ai", "docs"];
- 
-     function tP(ss) {
-       return ss.some((ss => CP.includes(ss))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
-     }
- 
- ... (148 more removed lines; see GitHub link above)
+           })
```

#### 169. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9048-L9070` → after: `L4555-L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4555-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4555-L4561) · [Before (L9048-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9048-L9070)

```diff
-       }
-       const os = .3 * ks.height;
-       return {
-         left: ks.left,
-         top: "top" === ss ? ks.top : ks.top + ks.height - os,
-         width: ks.width,
-         height: os
-       }
-     }
- 
-     function xP(ss, Cs, ts, ks) {
-       return WE(ss) ? ts.codeWidth + ks - Cs.width < 280 : ts.code.height + ks - Cs.height < 160
-     }
- 
-     function DP(ss, Cs, ts) {
-       const [ks, os] = OP(Cs), Es = ss.filter((ss => "worldView" !== ss));
- ... (7 more removed lines; see GitHub link above)
+ 
+         function qV(bb) {
+           return {
+             game_category_id: bb.gameCategory,
+             event_type: bb.eventType,
+             event_value: bb.eventValue
+           }
```

#### 170. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9072-L9158` → after: `L4563-L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4563-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4563-L4569) · [Before (L9072-L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9072-L9158)

```diff
-       }
-       return Ps
-     }
- 
-     function qP(ss, Cs, ts, ks) {
-       const os = YE(ss, Cs),
-         Es = gE.flatMap((ss => os[ss].filter((ss => !ss.ids.includes(ts))).map((ss => ss.active)))),
-         Ps = ss => os[ss].filter((ss => ss.ids.some((ss => ss !== ts)))).length + 1,
-         Os = iE(ss, ts),
-         zs = 1 === os[Os].length && 1 === os[Os][0].ids.length && !!ks.docks[Os],
-         hs = ss => zs && WE(ss) === WE(Os) ? WE(ss) ? ks.docks[Os].width : ks.docks[Os].height : 0,
-         ps = os[Os].some((ss => 1 === ss.ids.length && ss.ids[0] === ts)),
-         xs = ss => {
-           const Cs = ks.docks[ss];
-           if (!Cs || ss === Os && ps) return !1;
-           const Es = ((ss, Cs) => {
- ... (71 more removed lines; see GitHub link above)
+         const uV = .01,
+           cV = .1;
+ 
+         function yV(bb) {
+           return Math.min(1, bb).toLocaleString(void 0, {
+             style: "percent",
+             maximumFractionDigits: 0
```

#### 171. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9165-L9335` → after: `L4573-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4573-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4573-L4585) · [Before (L9165-L9335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9165-L9335)

```diff
-     function fP(ss, Cs, ts) {
-       var ks, os;
-       return null !== (ks = null !== (os = ss.find((ss => Math.abs(Cs - ss.x) <= 20 && Math.abs(ts - ss.y) <= 20))) && void 0 !== os ? os : ss.find((ss => "tab" === ss.kind && (ss => {
-         let {
-           left: ks,
-           top: os,
-           width: Es,
-           height: Ps
-         } = ss;
-         return Cs >= ks && Cs <= ks + Es && ts >= os && ts <= os + Ps
-       })(ss.preview)))) && void 0 !== ks ? ks : null
-     }
-     const HP = {
-       left: {
-         name: "arrow-left"
-       },
- ... (155 more removed lines; see GitHub link above)
+         function WV(bb) {
+           let {
+             gameName: Lb,
+             gameAnalyticsId: Qb,
+             enabled: Vb,
+             playerTotalsState: Hb,
+             includesPlayersFromBeforeTracking: Sb,
+             setIncludesPlayersFromBeforeTracking: rb,
+             shape: mb,
+             setShape: Ab,
+             picks: Fb,
+             onPicksChange: wb,
+             openedEvent: Xb = null
```

#### 172. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9337-L9355` → after: `L4587-L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4587-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4587-L4650) · [Before (L9337-L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9337-L9355)

```diff
-         let xs = null;
-         zs.current = !1;
-         const Ds = Cs => {
-             if (Cs.pointerId === os) {
-               if (!xs) {
-                 if (Math.hypot(Cs.clientX - hs, Cs.clientY - ps) < 6) return;
-                 const {
-                   layout: ts,
-                   shown: os
-                 } = Ps.current, Es = SP(ks);
-                 xs = {
-                   id: ss,
-                   x: 0,
-                   y: 0,
-                   main: Es.main,
-                   code: Es.code,
- ... (3 more removed lines; see GitHub link above)
+           const {
+             t: kb
+           } = (0, Gb.F)(), {
+             userContext: ib
+           } = (0, Tb.e)(), ab = function(bb) {
+             let {
+               gameAnalyticsId: Lb,
+               shape: Qb,
+               includesPlayersFromBeforeTracking: Vb,
+               enabled: Hb
+             } = bb;
+             const {
+               userContext: Sb
+             } = (0, Tb.e)(), rb = (0, Yb.useMemo)((() => eV(Lb, Qb, Vb)), [Lb, Qb, Vb]), [fb, mb] = (0, Yb.useState)(new Map), [Ab, Fb] = (0, Yb.useState)(null), wb = (0, Yb.useRef)(new Set), [Xb, Gb] = (0, Yb.useState)(0), kb = (0, Yb.useRef)(rb), ib = (0, Yb.useRef)(null);
+             (0, Yb.useEffect)((() => {
+               if (kb.current = rb, mb((bb => pV(rb, bb))), !Hb || Ab === rb) return;
+ ... (48 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9364-L9467` → after: `L4653-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4653-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4653-L4665) · [Before (L9364-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9364-L9467)

```diff
-           },
-           qs = Cs => {
-             if (Cs.pointerId !== os) return;
-             const ts = xs && fP(xs.guides, Cs.clientX, Cs.clientY);
-             Ts(), Hs(), ts && Ps.current.onDrop(ss, ts.place, ts.keepsCodeRoom)
-           },
-           fs = ss => {
-             ss.pointerId === os && Ms()
-           },
-           Hs = () => {
-             setTimeout((() => {
-               zs.current = !1
-             }))
-           },
-           Ts = () => {
-             Os.current = null, window.removeEventListener("pointermove", Ds), window.removeEventListener("pointerup", qs), window.removeEventListener("lostpointercapture", fs), ts.isConnected && ts.hasPointerCapture(os) && ts.releasePointerCapture(os), Es(null)
- ... (88 more removed lines; see GitHub link above)
+           }({
+             gameAnalyticsId: Qb,
+             shape: mb,
+             includesPlayersFromBeforeTracking: Sb,
+             enabled: Vb
+           }), [sb, xb] = (0, Yb.useState)({
+             status: "idle"
+           }), zb = (0, Yb.useRef)(mb);
+           zb.current = mb;
+           const Pb = (0, Yb.useRef)(Qb);
+           Pb.current = Qb, (0, Yb.useEffect)((() => {
+             xb({
+               status: "idle"
```

#### 174. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9469-L9522` → after: `L4667-L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4667-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4667-L4677) · [Before (L9469-L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9469-L9522)

```diff
-           })
-         }), [Es]),
-         Xs = (0, os.useCallback)(((ss, Cs, ts) => {
-           zs(JE(eE.get(), ss, Cs)), ts && "join" in Cs && ws(ss, Cs.join)
-         }), [zs, ws]),
-         {
-           drag: As,
-           press: Ss,
-           consumeClick: us
-         } = uP(Os, xs, Xs),
-         ns = (0, os.useRef)(null);
-       ns.current = (ss, Cs) => {
-         const ts = Cs.target;
-         hs && ts.closest("[data-panel-drag]") && !ts.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && Ss(ss, Cs)
-       };
-       const vs = ss => {
- ... (38 more removed lines; see GitHub link above)
+           }), [Qb]);
+           const gb = mb.nodes[0],
+             Jb = void 0 === gb ? null : {
+               gameCategory: gb.game_category_id,
+               eventType: gb.event_type,
+               hoverInfo: kb("studioEventFlow:lockedInfo")
+             },
+             eb = null !== Jb && mb.nodes.some((bb => bb.game_category_id !== Jb.gameCategory || bb.event_type !== Jb.eventType)),
+             Kb = mb.nodes.some((bb => bb.game_category_id === YY)),
+             Mb = CV({
+               events: (0, Yb.useMemo)((() => "loaded" !== Hb.status ? null : Object.fromEntries(Object.entries(Hb.data).filter((bb => {
```

#### 175. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9524-L9525` → after: `L4679-L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4679-L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4679-L4912) · [Before (L9524-L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9524-L9525)

```diff
-                 return ts.includes(Cs)
-               }))[1] : "0px"
+                 return Lb !== YY && Lb !== WQ
+               })))), [Hb]),
+               picks: Fb,
+               onPicksChange: wb,
+               keepMissingPick: !0,
+               addLabel: kb("studioEventFlow:addEvent"),
+               canAdd: bb => XV(mb, qV(bb)),
+               pE: bb => {
+                 Ab((Lb => TV(Lb, [qV(bb)])))
+               },
+               addAllLabel: kb("studioEventFlow:addAll"),
+               onAddAll: bb => {
+                 Ab((Lb => TV(Lb, bb.map(qV))))
+               },
+               lockedTo: Jb
+             }),
+ ... (218 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9527-L9598` → after: `L4914-L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4914-L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4914-L4931) · [Before (L9527-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9527-L9598)

```diff
-             ks = Cs("left").some((ss => "chat" !== ss));
-           return {
-             left: ts("left"),
-             right: ks ? `min(${ts("right")}, calc(70% - ${ts("left")}))` : ts("right"),
-             top: tP(Cs("top")),
-             bottom: tP(Cs("bottom"))
-           }
-         }(Fs),
-         cs = ss => Fs[ss].length > 0 && (0, ps.jsx)(oP, {
-           dock: ss,
-           groups: Fs[ss],
-           groupKey: Bs,
-           size: bs[ss],
-           hostFor: vs,
-           closers: as,
-           worldExpanded: ts,
- ... (56 more removed lines; see GitHub link above)
+             csvExport: {
+               fileNameParts: [Lb, kb("Event Flow")],
+               getTable: () => function(bb, Lb) {
+                 const Qb = oV(bb);
+                 return [
+                   ["starteventid", "endeventid", "time", "fraction_completed"], ...jV(bb, Lb).map((bb => {
+                     var Lb;
+                     let {
+                       edge: Yb,
+                       fromCounts: Vb,
+                       edgeCounts: Hb
+                     } = bb;
+                     const Sb = null === Hb || null === Vb || Vb.playerCount <= 0 ? null : Math.min(1, Hb.playerCount / Vb.playerCount);
+                     return [Qb(Yb.from), Qb(Yb.to), null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.medianDeltaMs) && void 0 !== Lb ? Lb : null, Sb]
+                   }))
+                 ]
+ ... (2 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9600-L9713` → after: `L4933-L4935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4933-L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4933-L4935) · [Before (L9600-L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9600-L9713)

```diff
-             disabled: !1
-           })
-         })]
-       })
-     }
- 
-     function aP() {
-       const {
-         t: ss
-       } = (0, Ns.F)(), {
-         reset: Cs
-       } = nP();
-       return Cs ? (0, ps.jsxs)("div", {
-         className: "CodeEditorMoreOptionsRow",
-         children: [(0, ps.jsx)(VP, {
-           label: ss("codeEditorPanels:panelLayout"),
- ... (98 more removed lines; see GitHub link above)
+             onImport: bb => {
+               const Lb = lV(bb, kb);
+               return null !== Lb.shape && Ab(Lb.shape), Lb.error
```

#### 178. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9715-L9758` → after: `L4937-L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4937-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4937-L4944) · [Before (L9715-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9715-L9758)

```diff
-             children: ss.name
-           }, ss.tutorial)))
-         })]
-       })
-     }
- 
-     function KP() {
-       const {
-         t: ss
-       } = (0, Ns.F)();
-       return (0, ps.jsxs)("div", {
-         className: "WinterGameJamDescription",
-         children: [(0, ps.jsx)("p", {
-           children: ss("winterGameJam:enter")
-         }), (0, ps.jsx)("p", {
-           children: ss("winterGameJam:prize")
- ... (28 more removed lines; see GitHub link above)
+             onAddEdge: (bb, Lb) => {
+               Ab((Qb => function(bb, Lb, Qb) {
+                 return bb.edges.length >= HY ? bb : {
+                   ...bb,
+                   edges: [...bb.edges, {
+                     from: Lb,
+                     to: Qb
+                   }]
```

#### 179. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9760-L9898` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4946) · [Before (L9760-L9898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9760-L9898)

```diff
-               }
-             }),
-             unlockPointerKey: "winterGameJam",
-             middleScreenPopupContainerClassName: sE.e
-           })
-         }({
-           onPublish: () => {
-             Es.current("Holiday")
-           }
-         })
-       };
-       return (0, os.useEffect)((() => {
-         const ss = () => {
-           !0 === cs.i.getItem(RP) || LP.some((ss => null !== (0, bP.q)(ss))) || Do.NotificationProvider.hasPopup() || Ps()
-         };
-         let Cs = setTimeout(ss, 0);
- ... (123 more removed lines; see GitHub link above)
+               }(Qb, bb, Lb)))
```

#### 180. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9900-L9901` → after: `L4948-L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4948-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4948-L4954) · [Before (L9900-L9901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9900-L9901)

```diff
-             onClick: () => {
-               WP.b.selectNextChannel(), Cs.current.focus()
+             onRemoveEdge: (bb, Lb) => {
+               Ab((Qb => function(bb, Lb, Qb) {
+                 return {
+                   ...bb,
+                   edges: bb.edges.filter((bb => !iY(bb.from, Lb) || !iY(bb.to, Qb)))
+                 }
+               }(Qb, bb, Lb)))
```

#### 181. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9903-L9913` → after: `L4956-L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4956-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4956-L4962) · [Before (L9903-L9913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9903-L9913)

```diff
-             children: (0, ps.jsx)(ns.c, {
-               text: Ps.elementContent
-             })
-           }),
-           onKeyDown: ss => {
-             const Cs = Os === hs.current.text;
-             if ("ArrowUp" !== ss.key && "ArrowDown" !== ss.key || !Cs && "" !== Os) "Tab" === ss.key && !ss.shiftKey && Ps && (ss.preventDefault(), WP.b.selectNextChannel());
-             else {
-               ss.preventDefault();
-               const ts = Cs ? hs.current.stepsBack : 0;
-               hs.current = (0, WP.g)(ts + ("ArrowUp" === ss.key ? 1 : -1)), zs(hs.current.text)
+             onRemoveNode: bb => {
+               Ab((Lb => function(bb, Lb) {
+                 return {
+                   nodes: bb.nodes.filter((bb => !iY(bb, Lb))),
+                   edges: bb.edges.filter((bb => !iY(bb.from, Lb) && !iY(bb.to, Lb)))
+                 }
+               }(Lb, bb)))
```

#### 182. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9915-L9932` → after: `L4964-L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4964-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4964-L4974) · [Before (L9915-L9932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9915-L9932)

```diff
-           }
-         })]
-       })
-     }
-     var ZP = ts(2301),
-       QP = ts(1540);
-     class JP {
-       constructor(ss, Cs, ts) {
-         this.measure = ss, this.apply = Cs, this.now = ts, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
-       }
-       get rect() {
-         var ss, Cs;
-         return null !== (ss = null === (Cs = this.last) || void 0 === Cs ? void 0 : Cs.rect) && void 0 !== ss ? ss : null
-       }
-       sync() {
-         const ss = function(ss) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         }
+         const DV = 30;
+         const UV = 100,
+           ZV = .05;
+ 
+         function nV(bb, Lb) {
+           const Qb = bb.percentiles[Lb.indexOf(.05)],
+             Yb = bb.percentiles[Lb.indexOf(.95)],
+             Vb = UV * (Hb = Qb, Sb = Yb, Math.max(Sb - Hb, ZV * Math.max(Math.abs(Hb), Math.abs(Sb)), 1));
+           var Hb, Sb;
```

#### 183. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9934-L9937` → after: `L4976-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4976-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4976-L4979) · [Before (L9934-L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9934-L9937)

```diff
-             left: Cs,
-             top: ts,
-             width: Math.round(ss.right) - Cs,
-             height: Math.round(ss.bottom) - ts
+             p5: Qb,
+             p95: Yb,
+             below: Qb - Vb,
+             above: Yb + Vb
```

#### 184. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9939-L9949` → after: `L4981-L5008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4981-L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L4981-L5008) · [Before (L9939-L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9939-L9949)

```diff
-         }(this.measure());
-         if (ss.width <= 0 || ss.height <= 0) return;
-         const Cs = this.now(),
-           ts = this.last;
-         let ks = {
-           width: ss.width,
-           height: ss.height
-         };
-         null === ts || ss.width === ts.rect.width && ss.height === ts.rect.height || (this.resizing = Cs - this.resizedAt < 100, this.resizedAt = Cs);
-         const os = null !== ts && this.resizing && Cs - this.resizedAt < 100 && (ss.width !== ts.bufferSize.width || ss.height !== ts.bufferSize.height);
-         os && (this.stretchedAt ??= Cs), os && Cs - this.stretchedAt < 250 ? ks = ts.bufferSize : this.stretchedAt = null;
+         }
+         const vV = [
+           [1e9, 1e9, "B"],
+           [1e6, 1e6, "M"],
+           [1e4, 1e3, "K"]
+         ];
+ 
+         function RV(bb) {
+           const Lb = Number(bb.toPrecision(3));
+           for (const [Qb, Yb, Vb] of vV)
+             if (Math.abs(Lb) >= Qb) return `${Number((Lb/Yb).toPrecision(3)).toLocaleString("en-GB")}${Vb}`;
+           return Lb.toLocaleString("en-GB", {
+             maximumSignificantDigits: 3
+           })
+         }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L9951-L10071` → after: `L5010-L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5010-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5010-L5012) · [Before (L9951-L10071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L9951-L10071)

```diff
-           rect: ss,
-           bufferSize: ks
-         };
-         var Ps, Os;
-         null !== ts && (Os = Es, (Ps = ts).rect.left === Os.rect.left && Ps.rect.top === Os.rect.top && Ps.rect.width === Os.rect.width && Ps.rect.height === Os.rect.height && Ps.bufferSize.width === Os.bufferSize.width && Ps.bufferSize.height === Os.bufferSize.height) || (this.l … [truncated]
-       }
-       stop() {
-         null !== this.last && (this.last = null, this.apply(null))
-       }
-     }
- 
-     function IP(ss) {
-       const {
-         style: Cs
-       } = document.documentElement;
-       for (const [ts, ks] of [
- ... (105 more removed lines; see GitHub link above)
+             line: "StudioEventValuesSwatchLine",
+             band: "StudioStatsChartLegendSwatchComparisonBand",
+             dashed: "StudioStatsChartLegendSwatchComparison"
```

#### 186. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10073-L10204` → after: `L5014-L5023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5014-L5023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5014-L5023) · [Before (L10073-L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10073-L10204)

```diff
-           onPointerLeave: () => {
-             Ps.current = null
-           },
-           onPointerUp: null === ps || void 0 === ps ? void 0 : ps.onPointerUp,
-           onClick: ss => {
-             "pointerType" in ss.nativeEvent && "touch" === ss.nativeEvent.pointerType || zs(ss)
-           }
-         };
-       return {
-         picking: Cs,
-         setPicking: ts,
-         hovered: ks,
-         slotHandlers: xs
-       }
-     }
- 
- ... (116 more removed lines; see GitHub link above)
+           VH = 6;
+ 
+         function HH(bb, Lb) {
+           if (void 0 !== Lb) return (0, VL.B)(Lb, RV);
+           const Qb = bb.some((bb => bb < 0)),
+             Yb = bb.map((bb => ({
+               dateMs: 0,
+               value: Math.abs(bb)
+             })));
+           return (0, VL.C)(Yb, RV, !0) + (Qb ? VH : 0)
```

#### 187. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10662-L10663` → after: `L5028-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5028-L5030) · [Before (L10662-L10663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10662-L10663)

```diff
-             pos: ts,
-             source: ks
+             legend: Lb,
+             notes: Qb = [],
+             reading: Yb
```

#### 188. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10665-L10668` → after: `L5032-L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5032-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5032-L5055) · [Before (L10665-L10668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10665-L10668)

```diff
-           bs.featureFlags.canSeePlayerWrittenText && xs && (lt(), Ms(ts), Ds.current = "", ZC({
-             [Wo.k]: ""
-           }), gC(null), Ct(Wo.k), kt(null), Et(null), ft.current = null, Ht.current = null, null === (Cs = At.current) || void 0 === Cs || Cs.stopContinuousSync(), Es(), HO(ks, "lobbyCodeEditor"), Vt(Wo.k))
-         })), (0, vs.e)("EditCodeBlock", (ss => {
+           return (0, pb.jsxs)("div", {
+             className: "StudioEventValuesFooter",
+             children: [(Lb.length > 0 || Qb.length > 0) && (0, pb.jsxs)("div", {
+               className: "StudioStatsChartLegend SmallTextLight",
+               children: [Lb.map((bb => (0, pb.jsxs)("span", {
+                 className: "StudioStatsChartLegendEntry",
+                 children: [(0, pb.jsx)("span", {
+                   className: Sb()("StudioStatsChartLegendSwatch", YH[bb.kind]),
+                   style: {
+                     color: bb.colour
+                   }
+                 }), bb.label]
+               }, bb.label))), Qb.map((bb => (0, pb.jsx)("span", {
+                 className: "StudioEventValuesChartNote",
+                 children: bb
+               }, bb)))]
+ ... (8 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10670-L10672` → after: `L5057-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5057-L5058) · [Before (L10670-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10670-L10672)

```diff
-             pos: Cs,
-             canChangePos: ts,
-             source: os
+             title: Lb,
+             rows: Qb
```

#### 190. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10674-L10732` → after: `L5060-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5060-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5060-L5070) · [Before (L10674-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10674-L10732)

```diff
-           if (bs.featureFlags.canSeePlayerWrittenText && !xs)
-             if (lt(), null !== Cs && (Cs = [...Cs]), Ms(Cs), ws.current = ts, null !== Cs) {
-               Ds.current = "", qC(""), Es(), HO(os, "codeEditor");
-               const ss = {
-                   kind: "codeBlock",
-                   pos: Cs
-                 },
-                 ks = (0, io.v)(ss);
-               fC.current !== ks && (fC.current = ks, OC([]), xC(zC)), MC((0, zO.d)(ks, [Cs[0], Cs[1], Cs[2]], !!ts)), Ot.current = ss, hs.gameBridge.send("sendCodeCollab", {
-                 GE: io.c.Join,
-                 aE: (0, io.v)(ss)
-               }), Pt.current = !0
-             } else ks && Os()
-         })), (0, vs.e)("codeCollabRejoin", (ss => {
-           const Cs = Ot.current ? (0, io.v)(Ot.current) : null;
-           Cs && ss.docKey === Cs && (Ds.current = ss.doc, xs || qC(ss.doc), iC((Cs => Cs ? {
- ... (43 more removed lines; see GitHub link above)
+           return (0, pb.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, pb.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: Lb
+             }), Qb.map(((bb, Lb) => (0, pb.jsx)("div", {
+               className: 0 === Lb ? "StudioStatsChartTooltipValue" : "StudioStatsChartTooltipSub SmallTextLight",
+               children: bb
+             }, Lb)))]
+           })
+         }
```

#### 191. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10734-L10841` → after: `L5072-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5072-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5072-L5078) · [Before (L10734-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10734-L10841)

```diff
-                   function vs(Cs) {
-                     var ts, ks;
-                     if (Cs.schematicId && IC(Cs.schematicId), !Pt.current) return;
-                     const os = null !== (ts = Cs.code) && void 0 !== ts ? ts : "",
-                       Es = null !== (ks = Cs.collabVersion) && void 0 !== ks ? ks : 0;
-                     Ds.current = os, xs || qC(os), xs && Cs.files ? ZC(Cs.files) : xs && ZC((ss => ({
-                       ...ss,
-                       [zt.current]: os
-                     })));
-                     const Ps = {
-                       doc: os,
-                       version: Es,
-                       clientID: Ts,
-                       docKey: ns,
-                       peers: ps,
-                       editorCount: ss.editorCount,
- ... (92 more removed lines; see GitHub link above)
+         function fH(bb) {
+           const {
+             t: Lb
+           } = (0, Gb.F)();
+           return {
+             short: bb.map((bb => TL(bb, !0))),
+             long: bb.map(((Qb, Yb) => (Lb => Lb === bb.length - 1)(Yb) ? Lb("Today, so far") : TL(Qb, !0)))
```

#### 192. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10843-L10946` → after: `L5080-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5080-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5080-L5089) · [Before (L10843-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10843-L10946)

```diff
-         }), [ks]), (0, os.useEffect)((() => {
-           (0, bP.J)("exportButton", !!AC)
-         }), [AC]);
-         const {
-           t: Jt
-         } = (0, Ns.F)(), It = !tC && zC > pC, Yt = It ? qs.H : qs.x, dt = (0, os.useCallback)(((ss, Cs) => {
-           fs.j.vx("CodeEditorGoToLine", {
-             path: ss,
-             line: Cs
-           }), bt(ss)
-         }), [bt]), et = (0, os.useCallback)((ss => {
-           ut.current = ss
-         }), []), Nt = function(ss, Cs) {
-           const [ts, ks] = (0, os.useState)(null);
-           return (0, os.useEffect)((() => {
-             if (!Cs) return void ks(null);
- ... (88 more removed lines; see GitHub link above)
+         }
+         var mH = Qb(8228);
+ 
+         function AH(bb) {
+           return bb
+         }
+         const FH = {
+             toPlot: AH,
+             fromPlot: AH,
+             isLog: !1
```

#### 193. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10948-L10996` → after: `L5091-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5091-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5091-L5127) · [Before (L10948-L10996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10948-L10996)

```diff
-           t: ss => St.current.t(ss),
-           canEditCode: () => St.current.canEditCode,
-           getStorageKey: () => {
-             const {
-               gameNameWithVariation: ss,
-               lobbyName: Cs
-             } = hs.gameBridge.latest("connectedGame");
-             return (0, zE.f)(ss, Cs)
-           }
-         }));
-         const mt = (0, os.useCallback)((async ss => {
-             const Cs = At.current;
-             if (!Cs) return !1;
-             try {
-               return await Cs.writeLobbyFiles(ss)
-             } catch (ts) {
- ... (33 more removed lines; see GitHub link above)
+           wH = Array.from({
+             length: 13
+           }, ((bb, Lb) => 0 === Lb ? 0 : 10 ** (Lb - 1)));
+         const XH = .25,
+           GH = .5,
+           TH = 5,
+           kH = {
+             top: 8,
+             right: 16,
+             bottom: 0,
+             left: 0
+           };
+ 
+         function iH(bb) {
+           const {
+             t: Lb
+ ... (21 more added lines; see GitHub link above)
```

#### 194. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L10998-L11100` → after: `L5129-L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5129-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5129-L5134) · [Before (L10998-L11100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L10998-L11100)

```diff
-             gt();
-             const ts = (0, bs.isTouchscreen)() ? "open World Code again" : `press ${null!==(ss=null===(Cs=YC.p.OpenCodeEditor)||void 0===Cs?void 0:Cs[0])&&void 0!==ss?ss:"F8"}`,
-               ks = xs ? `\ud83e\udd16 Try out your change, then ${ts} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
-             fs.j.vx("chat", {
-               content: [{
-                 str: ks,
-                 style: {
-                   color: ls.I.cyanUiText
-                 }
-               }]
-             })
-           }), [gt, xs]),
-           Ek = (0, os.useCallback)((ss => {
-             const Cs = Hs,
-               ts = ws.current;
-             xs || !Cs || hs.gameBridge.lookup("codeBlockClickable", Cs) ? (0, OO.l)(ss, {
- ... (87 more removed lines; see GitHub link above)
+             const Vb = Math.min(...Lb),
+               Hb = Math.max(...Lb);
+             if (Vb < 0 || Math.max(...bb) < 30 * Math.max(1, Math.min(...bb))) return FH;
+             const Sb = bb => Math.log10(1 + bb),
+               rb = null !== (Qb = [...wH].reverse().find((bb => bb <= Vb))) && void 0 !== Qb ? Qb : 0,
+               fb = null !== (Yb = wH.find((bb => bb >= Hb))) && void 0 !== Yb ? Yb : Hb;
```

#### 195. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11102-L11104` → after: `L5136-L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5136-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5136-L5140) · [Before (L11102-L11104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11102-L11104)

```diff
-               OD: Ps,
-               setWorld: Os,
-               toggleWorld: xs
+               toPlot: Sb,
+               fromPlot: bb => Number((10 ** bb - 1).toPrecision(6)),
+               tickValues: wH.filter((bb => bb >= rb && bb <= fb)),
+               domain: [Sb(rb), Sb(fb)],
+               isLog: !0
```

#### 196. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11106-L11129` → after: `L5142-L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5142-L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5142-L5146) · [Before (L11106-L11129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11106-L11129)

```diff
-           }({
-             showAi: tC,
-             showDocs: Ls,
-             showChat: Us,
-             hideOtherRightPanels: Dk
-           }),
-           Tk = (0, os.useCallback)((() => {
-             fk("hidden")
-           }), [fk]),
-           Mk = (0, os.useCallback)((() => {
-             ys(!1)
-           }), []),
-           wk = tC && null !== HC && wC,
-           Xk = (0, os.useCallback)((() => {
-             EC(null)
-           }), []),
- ... (8 more removed lines; see GitHub link above)
+           }(Lb.map((bb => bb.median)), Lb.flatMap((bb => [bb.p25, bb.p75])))
+         }
+ 
+         function sH(bb) {
+           var Lb;
```

#### 197. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11131` → after: `L5148-L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5148-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5148-L5150) · [Before (L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11131)

```diff
-             content: Cs
+             points: Qb,
+             scale: Yb,
+             partialLabel: Vb
```

#### 198. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11133-L11152` → after: `L5152-L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5152-L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5152-L5170) · [Before (L11133-L11152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11133-L11152)

```diff
-           if (!xs && null === fC.current) return;
-           const ts = Array.isArray(Cs) ? Cs : [Cs],
-             ks = ts.some((ss => {
-               var Cs;
-               return (null === ss || void 0 === ss || null === (Cs = ss.style) || void 0 === Cs ? void 0 : Cs.color) === ls.I.redUiText
-             })),
-             os = ts.map((ss => {
-               var Cs;
-               const ts = null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.str) && void 0 !== Cs ? Cs : ss;
-               return "string" === typeof ts ? ts : ""
-             })).join("");
-           ks && /world code|error/i.test(os) && (OC((ss => [...ss, os].slice(-10))), hC((ss => ss + 1)), (0, OO.f)(os))
-         })), (0, os.useEffect)((() => {
-           if (!ks || !xs || !wt) return;
-           let ss = !1;
-           return (async (Cs, ts) => {
- ... (4 more removed lines; see GitHub link above)
+           const {
+             t: Hb
+           } = (0, Gb.F)(), Sb = [{
+             label: Hb("Median"),
+             kind: "line",
+             colour: bH
+           }, {
+             label: Hb("Middle half"),
+             kind: "band",
+             colour: bH
+           }];
+           void 0 !== Vb && null !== (null === (Lb = Qb[Qb.length - 1]) || void 0 === Lb ? void 0 : Lb.point) && Sb.push({
+             label: Vb,
+             kind: "dashed",
+             colour: bH
+           });
+ ... (3 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11154` → after: `L5172-L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5172-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5172-L5174) · [Before (L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11154)

```diff
-         }), [ks, xs, wt]), (0, os.useEffect)((() => {
+         }
+ 
+         function xH(bb) {
```

#### 200. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11156-L11169` → after: `L5176-L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5176-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5176-L5198) · [Before (L11156-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11156-L11169)

```diff
-           ks || (null === (ss = At.current) || void 0 === ss || ss.stopContinuousSync(), lt(!1), FC.current && (FC.current = !1, hs.gameBridge.send("sendChatMessage", {
-             zx: "//export",
-             channelName: null
-           })))
-         }), [ks, lt]);
-         const nk = (0, os.useCallback)((async () => {
-             if (wt && At.current) try {
-               if (!await At.current.linkFolder()) return;
-               Mt(!0), await At.current.startWhenReady()
-             } catch (ss) {
-               console.error("[WorldCodeDirectorySync] Link failed", ss), nt({
-                 message: Jt("codeEditor:directorySyncError"),
-                 type: "warning"
-               })
+           let {
+             points: Qb,
+             scale: Yb,
+             isLastPartial: Vb = !1,
+             labelEvery: Hb
+           } = bb;
+           const {
+             t: Sb
+           } = (0, Gb.F)(), rb = Qb.length - 1, fb = Qb.map(((bb, Lb) => {
+             const {
+               point: Qb
+             } = bb, Hb = null === Qb ? null : Yb.toPlot(Qb.median), Sb = null === Qb ? null : [Yb.toPlot(Qb.p25), Yb.toPlot(Qb.p75)], fb = null === Hb || null === Sb ? null : [Hb - Sb[0], Sb[1] - Hb], mb = Vb && Lb === rb;
+             return {
+               index: Lb,
+               label: bb.label,
+               tooltipTitle: bb.tooltipTitle,
+ ... (7 more added lines; see GitHub link above)
```

#### 201. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11171-L11376` → after: `L5200-L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5200-L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5200-L5216) · [Before (L11171-L11376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11171-L11376)

```diff
-           }), [wt, Jt]),
-           vk = (0, os.useCallback)((async () => {
-             At.current && await At.current.unlinkFolder()
-           }), []),
-           lk = (0, os.useCallback)((() => {
-             wt ? Tt ? vk() : nk() : Do.NotificationProvider.showAlertPopup({
-               title: "codeEditor:directorySyncUnsupported",
-               subtitle: "codeEditor:directorySyncUnsupportedBody",
-               confirmText: "general:ok",
-               middleScreenPopupContainerClassName: sE.e
-             })
-           }), [wt, Tt, nk, vk]),
-           Vk = {
-             chat: Us && Qs,
-             worldView: "hidden" !== qk,
-             docs: Ls,
- ... (190 more removed lines; see GitHub link above)
+           })), mb = fb.findLastIndex((bb => null !== bb.median && !bb.isPartial)), Ab = bb => !bb.isPartial, Fb = bb => bb.isPartial || bb.index === mb;
+           return (0, pb.jsx)(ub.b, {
+             width: "100%",
+             height: "100%",
+             children: (0, pb.jsxs)(cb.d, {
+               data: fb,
+               margin: kH,
+               children: [(0, pb.jsx)(yb.d, {
+                 stroke: QL.grid,
+                 strokeOpacity: .3,
+                 strokeDasharray: "3 3",
+                 vertical: !1
+               }), (0, pb.jsx)(Wb.c, {
+                 dataKey: "label",
+                 stroke: QL.axis,
+                 pF: {
+ ... (1 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11378-L11380` → after: `L5218-L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5218-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5218-L5223) · [Before (L11378-L11380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11378-L11380)

```diff
-                 worldView: Vk.worldView && {
-                   content: Rk,
-                   close: Tk
+                 interval: void 0 === Hb ? "preserveStartEnd" : Hb - 1,
+                 minTickGap: 6
+               }), (0, pb.jsx)(Db.c, {
+                 stroke: QL.axis,
+                 pF: {
+                   fontSize: 11
```

#### 203. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11382-L11384` → after: `L5225-L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5225-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5225-L5232) · [Before (L11382-L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11382-L11384)

```diff
-                 docs: Vk.docs && {
-                   content: Lk,
-                   close: pk ? void 0 : Zt
+                 ticks: null === (Lb = Yb.tickValues) || void 0 === Lb ? void 0 : Lb.map(Yb.toPlot),
+                 domain: Yb.domain,
+                 tickFormatter: bb => RV(Yb.fromPlot(bb)),
+                 width: HH(fb.flatMap((bb => null === bb.point ? [] : [bb.point.p25, bb.point.p75])), Yb.tickValues)
+               }), (0, pb.jsx)(Ub.b, {
+                 cursor: {
+                   stroke: QL.axis,
+                   strokeDasharray: "3 3"
```

#### 204. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11386-L11388` → after: `L5234-L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5234-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5234-L5249) · [Before (L11386-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11386-L11388)

```diff
-                 ai: Vk.ai && {
-                   content: gk,
-                   close: xk ? void 0 : Pk
+                 content: bb => {
+                   var Lb;
+                   let {
+                     active: Qb,
+                     payload: Yb
+                   } = bb;
+                   const Vb = null === Yb || void 0 === Yb || null === (Lb = Yb[0]) || void 0 === Lb ? void 0 : Lb.payload;
+                   return Qb && void 0 !== Vb && null !== Vb.point ? (0, pb.jsx)(rH, {
+                     title: Vb.tooltipTitle,
+                     rows: [Sb("studioEventValues:tooltipMedian", {
+                       median: RV(Vb.point.median)
+                     }), Sb("studioEventValues:tooltipMiddleHalf", {
+                       from: RV(Vb.point.p25),
+                       to: RV(Vb.point.p75)
+                     }), ...Vb.tooltipNotes]
+                   }) : null
```

#### 205. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11390-L11403` → after: `L5251-L5284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5251-L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5251-L5284) · [Before (L11390-L11403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11390-L11403)

```diff
-               },
-               worldExpanded: "expanded" === qk,
-               children: [xs && (0, ps.jsx)(CE, {
-                 schematics: eC.assets,
-                 onManageSchematic: ss => {
-                   XC && Do.NotificationProvider.showCustomPopup({
-                     body: Cs => (0, ps.jsx)(SE, {
-                       initialPath: ss,
-                       onChanged: jC,
-                       onClose: Cs
-                     }),
-                     unlockPointerKey: "worldCodeSchematics",
-                     middleScreenPopupContainerClassName: sE.e
-                   })
+               }), (0, pb.jsx)(Zb.c, {
+                 dataKey: bb => Ab(bb) ? bb.band : null,
+                 stroke: "none",
+                 fill: bH,
+                 fillOpacity: XH,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+               }), (0, pb.jsx)(Zb.c, {
+                 dataKey: bb => Fb(bb) ? bb.band : null,
+                 stroke: "none",
+                 fill: bH,
+                 fillOpacity: XH * GH,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+ ... (18 more added lines; see GitHub link above)
```

#### 206. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11405-L11423` → after: `L5286-L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5286-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5286-L5289) · [Before (L11405-L11423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11405-L11423)

```diff
-                 files: rC,
-                 activePath: st,
-                 canEdit: !!XC,
-                 directoryLinked: Tt,
-                 pluginNames: null !== Nt && void 0 !== Nt ? Nt : MO,
-                 activePluginName: tt,
-                 activePluginFile: ot,
-                 onSelect: bt,
-                 onSelectPlugin: ct,
-                 onToggleDirectorySync: lk,
-                 onCreate: ss => {
-                   ft.current = ss, hs.gameBridge.send("sendCodeCollab", {
-                     GE: io.c.CreateFile,
-                     aE: (0, io.v)({
-                       kind: "lobby",
-                       path: zt.current
- ... (3 more removed lines; see GitHub link above)
+                 activeDot: {
+                   r: 4,
+                   fillOpacity: GH,
+                   strokeWidth: 0
```

#### 207. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11425-L11437` → after: `L5291-L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5291-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5291-L5307) · [Before (L11425-L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11425-L11437)

```diff
-                 onRename: (ss, Cs) => {
-                   zt.current === ss && (Ht.current = {
-                     fromPath: ss,
-                     toPath: Cs
-                   }, Ct(Cs)), hs.gameBridge.send("sendCodeCollab", {
-                     GE: io.c.RenameFile,
-                     aE: (0, io.v)({
-                       kind: "lobby",
-                       path: zt.current
-                     }),
-                     Qp: ss,
-                     Jp: Cs
-                   })
+                 isAnimationActive: !1,
+                 children: (0, pb.jsx)(mH.d, {
+                   dataKey: "partialWhisker",
+                   direction: "y",
+                   width: TH,
+                   stroke: bH,
+                   strokeOpacity: GH,
+                   strokeWidth: 1.5
+                 })
+               }), (0, pb.jsx)(nb.d, {
+                 dataKey: bb => Ab(bb) ? bb.median : null,
+                 stroke: bH,
+                 strokeWidth: 2,
+                 dot: {
+                   r: 3,
+                   fill: bH,
+ ... (1 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11439-L11452` → after: `L5309-L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5309-L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5309-L5311) · [Before (L11439-L11452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11439-L11452)

```diff
-                 onRenameFolder: (ss, Cs) => {
-                   const [ts] = (0, ro.i)([zt.current], ss, Cs);
-                   ts && (Ht.current = {
-                     fromPath: ts[0],
-                     toPath: ts[1]
-                   }, Ct(ts[1])), hs.gameBridge.send("sendCodeCollab", {
-                     GE: io.c.RenameFolder,
-                     aE: (0, io.v)({
-                       kind: "lobby",
-                       path: zt.current
-                     }),
-                     Qp: ss,
-                     Jp: Cs
-                   })
+                 activeDot: {
+                   r: 4,
+                   strokeWidth: 0
```

#### 209. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11454-L11484` → after: `L5313-L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5313-L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5313-L5320) · [Before (L11454-L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11454-L11484)

```diff
-                 onDelete: Bt
-               }), (0, ps.jsx)(os.Suspense, {
-                 fallback: (0, ps.jsx)("div", {
-                   className: "CodeEditorContent",
-                   children: (0, ps.jsx)(Gs.b, {})
-                 }),
-                 children: (0, ps.jsx)(hO, {
-                   isLobbyCode: xs,
-                   code: WC ? WC.doc : Ds.current,
-                   files: xs ? rC : void 0,
-                   activePath: xs ? st : void 0,
-                   pluginName: tt,
-                   pluginFile: ot,
-                   pluginSource: tt && ot ? null === (ts = Yo.d[tt]) || void 0 === ts ? void 0 : ts.files[ot] : void 0,
-                   onChange: it,
-                   canEditCode: XC,
- ... (15 more removed lines; see GitHub link above)
+                 connectNulls: !0,
+                 isAnimationActive: !1,
+                 children: (0, pb.jsx)(mH.d, {
+                   dataKey: "whisker",
+                   direction: "y",
+                   width: TH,
+                   stroke: bH,
+                   strokeWidth: 1.5
```

#### 210. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11487-L11510` → after: `L5323-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5323-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5323-L5384) · [Before (L11487-L11510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11487-L11510)

```diff
-             }), (0, ps.jsx)("div", {
-               className: vt()("CodeEditorMessage", {
-                 CodeEditorMessageHidden: !ns.message,
-                 CodeEditorMessageSuccess: "success" === ns.type
-               }),
-               children: ns.message && (0, ps.jsx)("div", {
-                 className: "CodeEditorMessageText",
-                 children: ns.message
-               })
-             })]
-           }), !xs && XC && ws.current && (0, ps.jsx)(nE, {
-             length: DC.length
-           }), (null === pt || void 0 === pt ? void 0 : pt.fallback) && (0, ps.jsx)(vE, {
-             fallback: pt.fallback,
-             onGoToLine: dt
-           }), (0, ps.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+             })
+           })
+         }
+         const zH = {
+           minute: 5,
+           fiveMinutes: 3
+         };
+ 
+         function PH(bb) {
+           let {
+             stats: Lb,
+             eventLabel: Qb,
+             isPerPlayer: Vb,
+             includesPlayersFromBeforeTracking: Hb,
+             setIncludesPlayersFromBeforeTracking: Sb
+           } = bb;
+ ... (46 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11512` → after: `L5386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5386) · [Before (L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11512)

```diff
-                   cs(!Bs)
+                   mb("minute")
```

#### 212. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11514-L11522` → after: `L5388-L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5388-L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5388-L5390) · [Before (L11514-L11522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11514-L11522)

```diff
-                 children: (0, ps.jsx)(Ts.c, {
-                   name: Bs ? "moon" : "sun-bright"
-                 })
-               })
-             }), (0, ps.jsx)(ds.g, {
-               tooltipInner: Jt(Uk ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
-               placement: "top",
-               children: (0, ps.jsx)(qs.h, {
-                 className: "CodeEditorButton",
+                 children: rb("20 min")
+               }), (0, pb.jsx)(lb.ab, {
+                 active: "fiveMinutes" === fb,
```

#### 213. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11524` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5392) · [Before (L11524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11524)

```diff
-                   gt(Uk), Uk && NE("worldView")
+                   mb("fiveMinutes")
```

#### 214. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11526-L11588` → after: `L5394-L5519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5394-L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5394-L5519) · [Before (L11526-L11588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11526-L11588)

```diff
-                 padDefaultFocus: !0,
-                 children: Jt("codeEditor:submitCode")
-               })
-             }), (0, ps.jsx)(ds.g, {
-               tooltipInner: Fk("docs") ? Jt("codeEditor:hideDocsTooltip") : Jt("codeEditor:showDocsTooltip"),
-               placement: "top",
-               hideTooltip: "docsButton" === vC || "hideDocsButton" === vC,
-               children: (0, ps.jsx)(BP.i, {
-                 tutorial: nC,
-                 step: Ls ? "hideDocsButton" : "docsButton",
-                 text: Jt(Ls ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
-                 enabled: !!XC,
-                 placement: "top",
-                 waitForClick: !0,
-                 onPrevious: Ls && "welcome" === nC ? Zt : void 0,
-                 children: (0, ps.jsx)(qs.x, {
- ... (47 more removed lines; see GitHub link above)
+                 children: rb("1 hour")
+               })]
+             }),
+             filters: (0, pb.jsxs)("div", {
+               className: "StudioEventValuesCheckbox",
+               children: [(0, pb.jsxs)("label", {
+                 children: [(0, pb.jsx)(FY.c, {
+                   checked: Hb,
+                   onChange: bb => {
+                     Sb(bb.target.checked)
+                   },
+                   disabled: !1
+                 }), rb("Include players from before tracking")]
+               }), (0, pb.jsx)(qb.c, {
+                 hoverInfo: rb("studioEventValues:includesPlayersFromBeforeTrackingInfo"),
+                 placement: "top"
+ ... (110 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11590` → after: `L5521-L5593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5521-L5593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5521-L5593) · [Before (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11590)

```diff
-                 children: Jt("codeEditor:formatCode")
+                 barCategoryGap: "8%",
+                 children: [(0, pb.jsx)(yb.d, {
+                   stroke: QL.grid,
+                   strokeOpacity: .3,
+                   strokeDasharray: "3 3",
+                   vertical: !1
+                 }), (0, pb.jsx)(Wb.c, {
+                   dataKey: "index",
+                   type: "category",
+                   stroke: QL.axis,
+                   pF: {
+                     fontSize: 11
+                   },
+                   tickFormatter: bb => {
+                     var Lb, Qb;
+                     return null !== (Lb = null === (Qb = wb[bb]) || void 0 === Qb ? void 0 : Qb.label) && void 0 !== Lb ? Lb : ""
+ ... (57 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11592-L11596` → after: `L5595-L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5595-L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5595-L5662) · [Before (L11592-L11596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11592-L11596)

```diff
-             }), (0, ps.jsx)(ds.g, {
-               tooltipInner: Jt("codeEditor:copyCodeTooltip"),
-               placement: "top",
-               children: (0, ps.jsx)(qs.c, {
-                 className: "CodeEditorButton",
+             })
+           })
+         }
+         const MH = 1.5;
+ 
+         function oH(bb, Lb) {
+           const Qb = hb(bb.summary, Lb),
+             Yb = nV(bb.summary, Lb),
+             Vb = [];
+           Qb.playerCount < DV && Vb.push({
+             kind: "fewPlayers",
+             players: Qb.playerCount
+           }), Qb.max > Yb.above && Vb.push({
+             kind: "biggest",
+             biggest: Qb.max,
+             p95: Yb.p95
+ ... (52 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11598-L11606` → after: `L5664-L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5664-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5664-L5687) · [Before (L11598-L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11598-L11606)

```diff
-                   navigator.clipboard.writeText(Ds.current).then((() => {
-                     nt({
-                       message: "Successfully copied code to clipboard",
-                       type: "success"
-                     })
-                   })).catch((() => {
-                     nt({
-                       message: "Failed to copy code to clipboard",
-                       type: "warning"
+                   Hb({
+                     gameCategory: Vb.gameCategory,
+                     eventType: Lb,
+                     eventValue: Qb
+                   })
+                 }
+               }, (0, pb.jsx)(Nb.b, {
+                 name: "triangle-exclamation"
+               }), function(bb, Lb, Qb) {
+                 switch (bb.kind) {
+                   case "fewPlayers":
+                     return 1 === bb.players ? Qb("studioEventValues:flagOnePlayer", {
+                       event: Lb
+                     }) : Qb("studioEventValues:flagFewPlayers", {
+                       event: Lb,
+                       players: LH(bb.players)
+ ... (8 more added lines; see GitHub link above)
```

#### 218. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11608-L11610` → after: `L5689-L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5689-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5689-L5714) · [Before (L11608-L11610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11608-L11610)

```diff
-                   }))
-                 },
-                 children: Jt("codeEditor:copyCode")
+                 }
+               }(fb, mb, rb))
+             }))]
+           })
+         }
+ 
+         function IH(bb, Lb) {
+           switch (bb.kind) {
+             case "fewPlayers":
+               return 1 === bb.players ? Lb("studioEventValues:fewPlayersOne") : Lb("studioEventValues:fewPlayers", {
+                 players: LH(bb.players)
+               });
+             case "biggest":
+               return Lb("studioEventValues:biggestFarOut", {
+                 biggest: RV(bb.biggest),
+                 p95: RV(bb.p95)
+ ... (10 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11612-L11616` → after: `L5716-L5908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5716-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5716-L5908) · [Before (L11612-L11616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11612-L11616)

```diff
-             }), (0, ps.jsx)(ds.g, {
-               tooltipInner: Jt(as ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
-               placement: "top",
-               children: (0, ps.jsx)(qs.c, {
-                 className: "CodeEditorButton",
+           }
+         }
+ 
+         function EH(bb) {
+           let {
+             stats: Lb,
+             percentiles: Qb
+           } = bb;
+           const {
+             t: Yb
+           } = (0, Gb.F)(), Vb = oH(Lb, Qb);
+           return 0 === Vb.length ? null : (0, pb.jsx)("div", {
+             className: "StudioEventValuesWarnings",
+             children: Vb.map((bb => (0, pb.jsxs)("div", {
+               className: "StudioEventValuesWarning",
+               children: [(0, pb.jsx)(Nb.b, {
+ ... (177 more added lines; see GitHub link above)
```

#### 220. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11618` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5910) · [Before (L11618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11618)

```diff
-                   Fs(!as)
+                   Ab(!1)
```

#### 221. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11620-L11647` → after: `L5912-L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5912-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5912-L5914) · [Before (L11620-L11647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11620-L11647)

```diff
-                 children: Jt(as ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
-               })
-             }), !xs && (0, ps.jsx)(ds.g, {
-               tooltipInner: Jt("codeEditor:worldCodeTooltip"),
-               placement: "top",
-               hideTooltip: "worldCodeButton" === SC,
-               children: (0, ps.jsx)(BP.i, {
-                 tutorial: "welcome",
-                 step: "worldCodeButton",
-                 text: Jt("codeEditor:tutorialWorldCodeButton"),
-                 enabled: !!XC,
-                 placement: "top",
-                 waitForClick: !0,
-                 children: (0, ps.jsx)(qs.x, {
-                   className: "CodeEditorButton",
-                   onClick: () => {
- ... (12 more removed lines; see GitHub link above)
+                 children: fb("Total")
+               }), (0, pb.jsx)(lb.ab, {
+                 active: mb,
```

#### 222. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L11651-L11654` → after: `L5918-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5918-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5918-L5931) · [Before (L11651-L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L11651-L11654)

```diff
-                 children: (0, ps.jsx)(Ts.c, {
-                   name: "ellipsis"
-                 })
-               })
+                 children: fb("Spread")
+               })]
+             }),
+             legend: (0, pb.jsx)(SH, {
+               legend: mb ? ib.legend : Pb,
+               notes: mb ? ib.notes : [],
+               reading: eb
+             }),
+             children: [mb && (0, pb.jsx)(xH, {
+               points: Tb,
+               scale: kb,
+               isLastPartial: !0
+             }), !mb && (0, pb.jsx)(BH, {
+               data: zb
```

#### 223. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12181-L12244` → after: `L5935-L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5935-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5935-L5940) · [Before (L12181-L12244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12181-L12244)

```diff
-         return Es ? (0, ps.jsxs)("div", {
-           className: "TopRightHelperBox",
-           style: {
-             ...Cs
-           },
-           children: [(0, ps.jsx)("div", {
-             className: "LeftSide",
-             style: ts,
-             children: (0, ps.jsx)(gs.c, {
-               name: this.currMessage.icon,
-               className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
-             })
-           }), (0, ps.jsx)("div", {
-             className: "RightSide",
-             style: ks,
-             children: (0, ps.jsx)("div", {
- ... (48 more removed lines; see GitHub link above)
+         var tH = Qb(6900);
+         const CH = 2e3,
+           qH = 2e4;
+ 
+         function uH(bb) {
+           return bb.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 224. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12246-L12458` → after: `L5942-L5944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5942-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5942-L5944) · [Before (L12246-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12246-L12458)

```diff
-       }), [Cs, ks, ss])
-     }
-     var Ys = ts(1717);
-     const ds = (0, Ys.f)((ss => ss.PadSneakChip));
- 
-     function es(ss) {
-       const [Cs, ts, ks] = function(ss) {
-         const Cs = parseInt(ss.substring(1), 16),
-           ts = (Cs >> 16) / 255,
-           ks = (Cs >> 8 & 255) / 255,
-           os = (255 & Cs) / 255,
-           Es = Math.max(ts, ks, os),
-           Ps = Math.min(ts, ks, os),
-           Os = (Es + Ps) / 2,
-           zs = Es - Ps;
-         if (0 === zs) return [0, 0, Os];
- ... (197 more removed lines; see GitHub link above)
+ 
+         function cH(bb) {
+           return bb.replace(/\$/g, "\\$")
```

#### 225. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12460-L12501` → after: `L5946-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5946-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5946-L5951) · [Before (L12460-L12501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12460-L12501)

```diff
-       }), [ss]), (0, is.c)("localPlayerAliveSet", (() => {
-         ks.current && ts.current({
-           cause: "aliveSet"
-         })
-       }))
-     }
- 
-     function uC(ss, Cs) {
-       const ts = (0, os.useRef)(null),
-         ks = (0, os.useRef)(Cs);
-       return ks.current = Cs, (0, os.useEffect)((() => {
-         if (!ss) return;
-         const {
-           create: Cs,
-           elementRef: os,
-           ringRef: Es,
- ... (26 more removed lines; see GitHub link above)
+         const yH = /[.!?](?=\s|\*|_|$)|\n|$/g;
+ 
+         function WH(bb, Lb) {
+           yH.lastIndex = Lb;
+           const Qb = yH.exec(bb);
+           return Qb.index + Qb[0].length
```

#### 226. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12503-L12582` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5953-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5953-L5955) · [Before (L12503-L12582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12503-L12582)

```diff
-       }), [ss]), SC(ss, (ss => {
-         const Cs = ts.current;
-         if (null === Cs) return;
-         const {
-           keptBehindMovementPanels: os,
-           resizeEnds: Es
-         } = ks.current;
-         "unlock" === ss.cause && ss.keepsMovement && os || "resize" === ss.cause && !(Es && ss.widthChanged) ? Cs.suspendArming() : Cs.suspend()
-       })), ts
-     }
-     var nC = ts(1795);
-     const vC = "data-joystick-tap";
- 
-     function lC(ss) {
-       var Cs, ts;
-       const ks = null === (Cs = (ts = ss).closest) || void 0 === Cs ? void 0 : Cs.call(ts, `[${vC}]`);
- ... (64 more removed lines; see GitHub link above)
+ 
+         function DH(bb) {
+           return (0, tH.z)(bb, /\s+/g, (0, tH.w)(".!?")).flatMap((bb => bb.split("\n")))
```

#### 227. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12766-L12769` → after: `L5958-L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5958-L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5958-L5964) · [Before (L12766-L12769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12766-L12769)

```diff
-       function Ls() {
-         const ss = hs.current.getBoundingClientRect();
-         ws.current = zC(Ms.current, ss, 80, hC(`.TouchInventoryKey, .TouchSprintKey, ${BC.c}`)), Xs.current = null !== ws.current && pC(Ss.current, ws.current)
-       }
+         function UH(bb, Lb) {
+           let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lb;
+           const Yb = [...bb.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((bb => bb.index)),
+             Vb = Yb.filter((bb => bb < Lb)),
+             Hb = Yb.find((bb => bb >= Qb));
+           return [0 === Vb.length ? 0 : Vb.at(-1) + 1, void 0 === Hb ? bb.length : Hb + 1]
+         }
```

#### 228. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12771-L12778` → after: `L5966-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5966-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5966-L5968) · [Before (L12771-L12778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12771-L12778)

```diff
-       function Us() {
-         const {
-           innerWidth: ss,
-           innerHeight: Cs
-         } = window, ts = (0, BC.I)(cs, ss, Cs, (0, BC.N)(ls, ss, Cs), Gs.current);
-         return {
-           left: ts[3],
-           bottom: ts[2]
+         function ZH(bb, Lb) {
+           const Qb = bb.charCodeAt(Lb - 1);
+           return bb.slice(0, Lb > 0 && Lb < bb.length && Qb >= 55296 && Qb <= 56319 ? Lb - 1 : Lb)
```

#### 229. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12782-L12789` → after: `L5971-L5972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5971-L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5971-L5972) · [Before (L12782-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12782-L12789)

```diff
-       function ys() {
-         const {
-           innerWidth: ss,
-           innerHeight: Cs
-         } = window, ts = Us(), ks = Vs * ss / 100 + ts.left, os = Os.current.offsetHeight || Cs, Es = ((0, aC.g)(ss, Cs) ? yC.d : yC.c) + ts.bottom;
-         return {
-           x: Math.min(ss - Ks, Math.max(Ks, ks + yC.h + Fs * ss)),
-           y: Math.min(os - Ks, Math.max(Ks, os - Es + Bs * os))
+         function nH(bb, Lb) {
+           return `${Lb}${bb.replace(/\\/g,"\\\\").split(Lb).join(`\\${Lb}`)}${Lb}`
```

#### 230. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12793-L12795` → after: `L5975-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5975-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5975-L5977) · [Before (L12793-L12795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12793-L12795)

```diff
-       function Ws(ss) {
-         hs.current.style.transform = `translate(${ss.x-Ks}px, ${ss.y-Ks}px)`
-       }
+         function vH(bb) {
+           return bb.charAt(0).toUpperCase() + bb.slice(1)
+         }
```

#### 231. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12797-L12800` → after: `L5979-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5979-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5979-L5981) · [Before (L12797-L12800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12797-L12800)

```diff
-       function is(ss) {
-         const Cs = hs.current;
-         Cs.classList.add("Resting"), Cs.classList.toggle("Returning", ss), Cs.style.display = "fixed_hidden" === ts ? "none" : "block", Ws(ys())
-       }
+         function RH(bb) {
+           return Math.round(bb).toLocaleString("en-US")
+         }
```

#### 232. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12802-L12812` → after: `L5983-L5985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5983-L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5983-L5985) · [Before (L12802-L12812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12802-L12812)

```diff
-       function rs() {
-         var ss;
-         if (null !== (ss = Rs.current) && void 0 !== ss && ss.locked) {
-           const ss = hs.current;
-           ss.classList.remove("Resting", "Returning"), ss.style.display = "block", Ws(ys())
-         } else is(!1)
-       }
-       const Zs = (0, os.useRef)({
-         rehomeFixed: rs,
-         release: Ys
-       });
+         function dH(bb) {
+           return bb.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((bb => "" !== bb))
+         }
```

#### 233. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12814-L12819` → after: `L5987-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5987-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5987-L5989) · [Before (L12814-L12819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12814-L12819)

```diff
-       function Qs() {
-         vs ? is("fixed_shown" === ts) : "floating" === ts && (hs.current.style.display = "none"), Cs({
-           x: 0,
-           y: 0
-         })
-       }
+         function bS(bb, Lb) {
+           return dH(bb).filter((bb => bb.length >= 3 && !/\d/.test(bb))).map((bb => `${bb} ${Lb}`))
+         }
```

#### 234. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12821-L12823` → after: `L5991-L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5991-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5991-L5993) · [Before (L12821-L12823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12821-L12823)

```diff
-       function Is() {
-         qs.current = null, Ds.current = null, xs.current.style.transform = "translate(-50%, -50%)"
-       }
+         function LS(bb) {
+           return bb.split(/[\s:_]+/).filter((bb => "" !== bb)).map(uH).join("[`:_\\s]+")
+         }
```

#### 235. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12825-L12832` → after: `L5995-L5997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5995-L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5995-L5997) · [Before (L12825-L12832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12825-L12832)

```diff
-       function Ys(ss) {
-         Is();
-         const ts = Rs.current;
-         ss && null !== ts && void 0 !== ts && ts.lift() ? Cs({
-           x: 0,
-           y: -ts.lockedSpeed
-         }) : (null === ts || void 0 === ts || ts.cancel(), Qs())
-       }
+         function QS(bb) {
+           return dH(bb.split(".").pop())
+         }
```

#### 236. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12834-L12840` → after: `L5999-L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5999-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L5999-L6009) · [Before (L12834-L12840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12834-L12840)

```diff
-       function ds(ss) {
-         var Cs;
-         if (null === (Cs = Rs.current) || void 0 === Cs || Cs.startTouch(), "pinned" === ts) {
-           const ss = hs.current.getBoundingClientRect();
-           Ds.current = {
-             x: ss.left + ss.width / 2,
-             y: ss.top + ss.height / 2
+         function YS(bb) {
+           return bb.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+         }
+ 
+         function VS(bb) {
+           let Lb = null;
+           return () => {
+             const Qb = Lb ??= bb();
+             return Qb.catch((() => {
+               Lb === Qb && (Lb = null)
+             })), Qb
```

#### 237. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12858-L12884` → after: `L6013-L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6013-L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6013-L6020) · [Before (L12858-L12884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12858-L12884)

```diff
-       function es(ss) {
-         const ts = Hs.slidFrom(Array.from(ss.touches));
-         ts && null === qs.current && (qs.current = ts.identifier, ds(ts));
-         const os = Array.from(ss.touches).find((ss => ss.identifier === qs.current));
-         if (null === Ds.current || null === qs.current || (0, OC.N)(os)) return;
-         const Es = Rs.current,
-           Ps = os.clientX - Ds.current.x,
-           Os = os.clientY - Ds.current.y,
-           zs = Math.hypot(Ps, Os),
-           hs = zs > 0 ? Math.min(1, Ks / zs) : 0,
-           ps = Ps * hs,
-           fs = Os * hs,
-           Ts = Math.hypot(ps, fs) / Ks,
-           Ms = ks && Ts > 0 ? ks(Ts) / Ts : 1;
-         xs.current.style.transform = `translate(calc(-50% + ${ps}px), calc(-50% + ${fs}px))`;
-         const As = ps / Ks,
- ... (11 more removed lines; see GitHub link above)
+         function HS(bb, Lb) {
+           for (const Yb of Object.values(null !== Lb && void 0 !== Lb ? Lb : {}))
+             for (const [Lb, Vb] of Object.entries(Yb)) {
+               var Qb;
+               const Yb = null !== (Qb = bb.get(Lb)) && void 0 !== Qb ? Qb : new Set;
+               for (const bb of Object.keys(Vb)) "" !== bb && Yb.add(bb);
+               bb.set(Lb, Yb)
+             }
```

#### 238. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12886-L12969` → after: `L6022-L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6022-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6022-L6043) · [Before (L12886-L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12886-L12969)

```diff
-       }
-       return Zs.current = {
-         rehomeFixed: rs,
-         release: Ys
-       }, (0, os.useLayoutEffect)((() => {
-         if (!vs) return;
-         const ss = () => {
-           Gs.current = (0, BC.S)(document)
-         };
-         ss(), null === qs.current && Zs.current.rehomeFixed();
-         const Cs = new ResizeObserver((() => {
-           ss(), null === qs.current && Zs.current.rehomeFixed()
-         }));
-         Cs.observe(Os.current);
-         const ts = hs.current;
-         return () => {
- ... (68 more removed lines; see GitHub link above)
+ 
+         function SS(bb) {
+           var Lb, Qb, Yb;
+           const Vb = new Map;
+           HS(Vb, null === (Lb = bb.playerTotals) || void 0 === Lb ? void 0 : Lb.playerTotals), HS(Vb, null === (Qb = bb.customEvents) || void 0 === Qb ? void 0 : Qb.byEvent), HS(Vb, null === (Yb = bb.eventValues) || void 0 === Yb ? void 0 : Yb.eventValues);
+           const Hb = bb.heatmaps.flatMap((bb => {
+             const Lb = new Map;
+             for (const Yb of bb.events) {
+               var Qb;
+               const bb = null !== (Qb = Lb.get(Yb.eventType)) && void 0 !== Qb ? Qb : new Set;
+               "" !== Yb.eventValue && bb.add(Yb.eventValue), Lb.set(Yb.eventType, bb)
+             }
+             return [...Lb].map((Lb => {
+               var Qb;
+               let [Yb, Hb] = Lb;
+               const Sb = null !== (Qb = Vb.get(Yb)) && void 0 !== Qb ? Qb : new Set;
+ ... (6 more added lines; see GitHub link above)
```

#### 239. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12971-L12973` → after: `L6045-L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6045-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6045-L6053) · [Before (L12971-L12973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12971-L12973)

```diff
-           for (const ks of Cs) {
-             const ss = lC(ks.target);
-             ss && Hs.land(ss, ks)
+           return {
+             events: [...Vb].map((bb => {
+               let [Lb, Qb] = bb;
+               return {
+                 eventType: Lb,
+                 values: [...Qb]
+               }
+             })),
+             heatmaps: Hb
```

#### 240. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L12975-L13049` → after: `L6055-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6055-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6055-L6060) · [Before (L12975-L13049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L12975-L13049)

```diff
-           const ts = Cs.find((ss => null === lC(ss.target)));
-           ts && null === qs.current && (qs.current = ts.identifier, ds(ts), es(ss))
-         },
-         onTouchMove: es,
-         children: [(0, ps.jsx)("div", {
-           ref: zs,
-           className: "JoystickTouchLayer"
-         }), (0, ps.jsxs)("div", {
-           ref: hs,
-           className: "Joystick",
-           style: {
-             width: 2 * Ks + "px",
-             height: 2 * Ks + "px",
-             transform: "pinned" === ts ? "translate(4vw, calc(50vh - 50%))" : void 0
-           },
-           children: [(0, ps.jsx)("div", {
- ... (59 more removed lines; see GitHub link above)
+         }
+         const rS = "(?![\\w-]|[.,]\\d)",
+           fS = "[`'\"\u201c\u201d\u2018\u2019]?",
+           mS = new RegExp(`^${fS}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${fS}\\d|(?:and|or|,)\\s*${fS}\\d+${fS}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           AS = /\d\s*(?:->|\u2192|\u2013|-)\s*[`'"\u201c\u2018]?$/;
+         const FS = /(?:^| )(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part|phase|lap|day|night|area|section|tier)s?(?: |$)/;
```

#### 241. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13051-L13157` → after: `L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6062) · [Before (L13051-L13157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13051-L13157)

```diff
-     function QC(ss) {
-       return function(ss, Cs) {
-         const {
-           deadZone: ts,
-           creepEnd: ks,
-           fullSpeedAt: os,
-           creepMin: Es,
-           creepMax: Ps
-         } = ss;
-         if (Cs < ts) return 0;
-         if (Cs < ks) {
-           const ss = (Cs - ts) / (ks - ts);
-           return Es + (Ps - Es) * ss * ss
-         }
-         return Cs < os ? Ps + (1 - Ps) * (Cs - ks) / (os - ks) : 1
-       }(ZC[iC.b.mobile_walk_curve_v1], ss)
- ... (91 more removed lines; see GitHub link above)
+         function wS(bb, Lb, Qb) {
```

#### 242. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13159-L13276` → after: `L6064-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6064-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6064-L6090) · [Before (L13159-L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13159-L13276)

```diff
-           zs.current = null, null === (Cs = Hs.current) || void 0 === Cs || Cs.cancel(), fs(ss)
-         },
-         Ms = (0, dC.e)((() => {
-           Ts()
-         })),
-         ws = ss => {
-           const Cs = zs.current;
-           var ts;
-           return null === Cs ? null !== (ts = Hs.current) && void 0 !== ts && ts.locked ? null : "lifted" : eC(ss, Cs) ? "lifted" : (0, IC.f)(ss.nativeEvent.touches, Cs.id) ? null : "dropped"
-         };
-       return (0, ps.jsxs)(JC.b, {
-         ref: Es,
-         slot: JC.d.Jump,
-         className: "JumpKey",
-         onTouchStart: ss => {
-           Ms.onTouchStart(ss), (0, nC.j)(ss.currentTarget, !0), null === zs.current || (0, IC.f)(ss.nativeEvent.touches, zs.current.id) || Ts();
- ... (102 more removed lines; see GitHub link above)
+           const Vb = uH(Qb),
+             Hb = Lb.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
+             Sb = /^\d+$/.test(Qb) && !FS.test(Hb) ? "\\s*:\\s*" : "(?:\\s*:\\s*|\\s+)",
+             rb = /^[A-Za-z]{1,2}$/.test(Qb) ? "g" : "gi",
+             fb = new RegExp(`${uH(Lb)}${fS}${Sb}${fS}${Vb}${rS}`, rb),
+             mb = (0, tH.m)("\\w-"),
+             Ab = (0, tH.i)(bb, fb, mb),
+             Fb = /^\d+$/.test(Qb) ? null === (Yb = FS.exec(Hb)) || void 0 === Yb ? void 0 : Yb[0].trim() : void 0;
+           return void 0 !== Fb && Fb !== Hb && Ab.push(...(0, tH.i)(bb, new RegExp(`${Fb}s?${fS}\\s+${fS}${Vb}${rS}`, "gi"), mb)), /[A-Za-z]/.test(Qb) && Ab.push(...bb.matchAll(new RegExp(`[\`'"\u201c\u2018]${Vb}[\`'"\u201d\u2019]`, "gi"))),
+             function(bb) {
+               return /[A-Za-z]/.test(bb) && (/_|[a-z][A-Z]/.test(bb) || /\d/.test(bb) && /\s/.test(bb))
+             }(Qb) && Ab.push(...(0, tH.i)(bb, new RegExp(`${Vb}${rS}`, "gi"), mb)), Ab
+         }
+ 
+         function XS(bb, Lb, Qb) {
+           var Yb, Vb;
+ ... (11 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13278-L13293` → after: `L6092-L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6092-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6092-L6101) · [Before (L13278-L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13278-L13293)

```diff
-             isTrusted: Es
-           } = Cs;
-           Os.current = {
-             pointerId: ts,
-             ring: wC(Ps.current),
-             stopWatching: () => {
-               window.removeEventListener("pointerdown", ks, {
-                 capture: !0
-               }), os()
-             },
-             timer: setTimeout((() => {
-               zs(), (0, oC.k)(kC.r.DropStack, {
-                 isTrusted: Es,
-                 timeStamp: performance.now()
-               }) && xC.e.play("lockLocked")
-             }), DC)
+             gameCategory: Qb,
+             eventType: Yb,
+             eventValue: Vb
+           } = bb, Hb = null !== Qb && null !== Yb && function(bb, Lb, Qb, Yb) {
+             var Vb;
+             return (null !== (Vb = null === Yb || void 0 === Yb ? void 0 : Yb.heatmaps) && void 0 !== Vb ? Vb : []).some((Yb => Yb.gameCategory === bb && Yb.eventType === Lb && Yb.values.includes(Qb)))
+           }(Qb, Yb, Vb, Lb);
+           return Hb ? bb : {
+             ...bb,
+             eventValue: null
```

#### 244. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13295-L13380` → after: `L6103-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6103-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6103-L6158) · [Before (L13295-L13380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13295-L13380)

```diff
-         },
-         onPointerUp: xs,
-         onPointerCancel: xs,
-         onPointerMove: ss => {
-           null !== Os.current && (Os.current.pointerId !== ss.pointerId || pC(ss, ss.currentTarget.getBoundingClientRect()) || hs())
-         },
-         children: [(0, ps.jsx)(gs.c, {
-           name: "hand-holding-box"
-         }), (0, ps.jsx)(XC, {
-           ref: Ps,
-           className: "DropKeyRing"
-         })]
-       }) : null
-     }
-     var st = ts(11079);
- 
- ... (70 more removed lines; see GitHub link above)
+         }
+         const TS = new Set(["playersPerEvent", "eventsPerGame", "eventValues", "heatmap", "eventFlow"]);
+ 
+         function kS(bb, Lb) {
+           var Qb;
+           const Yb = Qb => Object.hasOwn(Lb, Qb) && (null === bb.eventType || Object.hasOwn(Lb[Qb], bb.eventType));
+           return null !== bb.gameCategory ? Yb(bb.gameCategory) ? bb.gameCategory : null : null === bb.eventType ? null : Yb(YY) ? YY : null !== (Qb = Object.keys(Lb).sort().find(Yb)) && void 0 !== Qb ? Qb : null
+         }
+ 
+         function iS(bb, Lb) {
+           if (null !== bb.gameCategory) return bb;
+           const Qb = bb.eventType,
+             Yb = (null !== Lb && void 0 !== Lb ? Lb : []).filter((bb => null !== Qb && bb.eventTypes.includes(Qb)));
+           return 1 === Yb.length ? {
+             ...bb,
+             gameCategory: Yb[0].gameCategory
+ ... (40 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13387-L13388` → after: `L6161-L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6161-L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6161-L6172) · [Before (L13387-L13388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13387-L13388)

```diff
-       }
-       start() {
+         var zS = Qb(4423);
+         const PS = 1500,
+           gS = 1e4,
+           JS = 3e3,
+           eS = "StudioOpenedStat",
+           KS = ["wheel", "touchstart", "keydown", "pointerdown"];
+ 
+         function pS(bb) {
+           let Lb = bb.getBoundingClientRect().top;
+           for (let Qb = bb.parentElement; null !== Qb; Qb = Qb.parentElement) Lb += Qb.scrollTop;
+           return Lb
+         }
```

#### 246. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13390` → after: `L6174-L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6174-L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6174-L6176) · [Before (L13390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13390)

```diff
-           passive: !0
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
```

#### 247. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13392-L13393` → after: `L6178-L6202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6178-L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6178-L6202) · [Before (L13392-L13393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13392-L13393)

```diff
-         return document.addEventListener("touchstart", this.onStart, ss), document.addEventListener("touchmove", this.onMove, ss), document.addEventListener("touchend", this.onEnd, ss), document.addEventListener("touchcancel", this.onEnd, ss), document.addEventListener("visibilit … [truncated]
-           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+ 
+         function oS() {
+           let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           const [Lb, Qb] = (0, Yb.useState)(null), [Vb, Hb] = (0, Yb.useState)(0), Sb = (0, Yb.useRef)(0), rb = (0, Yb.useCallback)((bb => {
+             Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.id) === bb ? null : Lb))
+           }), []), fb = (0, Yb.useCallback)((bb => {
+             Qb(bb), window.clearTimeout(Sb.current), null !== bb && (Sb.current = window.setTimeout((() => {
+               rb(bb.id)
+             }), gS))
+           }), [rb]);
+           (0, Yb.useEffect)((() => () => {
+             window.clearTimeout(Sb.current)
+           }), []), (0, Yb.useEffect)((() => {
+             window.clearTimeout(Sb.current), Qb(null)
+           }), [bb]);
+           const mb = (0, Yb.useCallback)((() => {
+ ... (9 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13395-L13464` → after: `L6204-L6267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6204-L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6204-L6267) · [Before (L13395-L13464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13395-L13464)

```diff
-       }
-       releaseMissing(ss) {
-         for (const Cs of [...this.followed.keys()])(0, IC.f)(ss, Cs) || this.release(Cs)
-       }
-       releaseAll() {
-         for (const ss of [...this.followed.keys()]) this.release(ss)
-       }
-       release(ss) {
-         const Cs = this.followed.get(ss);
-         if (!Cs) return;
-         this.followed.delete(ss);
-         for (const os of this.followed.values())
-           if (os.key === Cs.key) return;
-         (0, nC.j)(Cs.hit, !1);
-         const {
-           key: ts
- ... (54 more removed lines; see GitHub link above)
+ 
+         function jS(bb, Lb, Qb) {
+           (0, Yb.useEffect)((() => {
+             null !== bb && Qb(bb) && Lb(bb.id)
+           }))
+         }
+ 
+         function IS(bb, Lb) {
+           const Qb = (0, Yb.useRef)(null),
+             Vb = (0, Yb.useRef)(0);
+           return (0, Yb.useEffect)((() => () => {
+             var bb;
+             null === (bb = Qb.current) || void 0 === bb || bb.call(Qb)
+           }), []), (0, Yb.useCallback)((function(Yb) {
+             var Hb;
+             let Sb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+ ... (48 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13466-L13525` → after: `L6269-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6269-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6269-L6354) · [Before (L13466-L13525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13466-L13525)

```diff
-               const ks = (0, Ot.getOperatingSystem)();
-               xt < 5 && (xt++, (0, Pt.reportAnalyticsClick)({
-                 id: "touch.os_cancel",
-                 value: null === Cs ? `${ks}:${ss}` : `${ks}:${ss}:${Cs}`
-               })), null === Cs && (Dt || !0 === us.i.getItem(ht) || (Dt = !0, us.i.setItem(ht, !0), zt.NotificationProvider.showAlertPopup({
-                 title: "touchHint:threeFingerTitle",
-                 subtitle: null !== (ts = pt[ks]) && void 0 !== ts ? ts : "touchHint:threeFingerOther",
-                 confirmText: "general:ok",
-                 disablePressBackgroundToClose: !0,
-                 unlockPointerKey: "threeFingerHint"
-               })))
-             }(os, ss ? "hide" : zs ? "blur" : null)
-           }), 500)
-         },
-         Os = () => {
-           ts = performance.now()
- ... (44 more removed lines; see GitHub link above)
+               wb(), clearTimeout(Ab), null === (bb = Fb) || void 0 === bb || bb.classList.remove(eS)
+             }
+           }), [bb, Lb])
+         }
+ 
+         function ES(bb) {
+           var Lb, Qb, Vb, Hb;
+           let {
+             gameAnalyticsId: Sb,
+             picks: rb,
+             onPicksChange: fb,
+             includesPlayersFromBeforeTracking: mb,
+             setIncludesPlayersFromBeforeTracking: Ab,
+             statRequest: Fb,
+             onStatRequestApplied: wb
+           } = bb;
+ ... (70 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13528-L13768` → after: `L6402-L6486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6402-L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6402-L6486) · [Before (L13528-L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13528-L13768)

```diff
-         })
-       })),
-       wt = (0, os.memo)((function() {
-         const ss = Ht(),
-           {
-             clientEscMenuOptions: Cs
-           } = (0, As.j)(["clientEscMenuOptions"]),
-           ts = Cs.touchActionButtons;
-         (0, os.useEffect)((() => new ot(EC.l).start()), []), (0, os.useEffect)((() => {
-           qs.j.vx(FC.d)
-         }), [ss]);
-         const ks = (0, os.useRef)(null),
-           Es = (0, tt.c)(ts, ks);
-         return (0, ps.jsxs)("div", {
-           ref: ks,
-           className: Ps()("TouchComponentsButtons", {
- ... (225 more removed lines; see GitHub link above)
+         }
+         const OS = [QL.ccu, QL.plays, QL.sessionsPerPlayer, QL.avgSession, QL.dropoff];
+ 
+         function BS(bb, Lb) {
+           const Qb = [Lb, ...OS.filter((bb => bb !== Lb))],
+             Yb = Qb[bb % Qb.length],
+             Vb = Math.floor(bb / Qb.length);
+           if (0 === Vb) return Yb;
+           return function(bb, Lb, Qb) {
+             return `#${[1,3,5].map((Yb=>{const Vb=parseInt(bb.slice(Yb,Yb+2),16),Hb=parseInt(Lb.slice(Yb,Yb+2),16);return Math.round(Vb+(Hb-Vb)*Qb).toString(16).padStart(2,"0")})).join("")}`
+           }(Yb, Vb % 2 === 1 ? "#ffffff" : "#000000", Math.min(.2 * Math.ceil(Vb / 2), .8))
+         }
+ 
+         function hS(bb, Lb) {
+           const Qb = Lb("general:default");
+           return [EV(bb.gameCategory, Lb), ...[bb.eventType, bb.eventValue].map((bb => "" === bb ? Qb : bb))].join(" / ")
+ ... (69 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13776-L13809` → after: `L6490-L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6490-L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6490-L6497) · [Before (L13776-L13809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13776-L13809)

```diff
-     function rt(ss) {
-       return "string" === typeof ss ? "" : {
-         ...ss,
-         str: ""
-       }
-     }
- 
-     function Zt(ss, Cs) {
-       const ts = it(ss),
-         ks = it(Cs);
-       if (null === ts || null === ks || ss.length !== Cs.length || ts.part !== ks.part || ts.before !== ks.before) return null;
-       if (!ss.every(((ss, ks) => ks === ts.part ? yt()(rt(ss), rt(Cs[ks])) : yt()(ss, Cs[ks])))) return null;
-       const os = Math.max(ts.decimals, ks.decimals);
-       if (os > 20) return null;
-       const Es = (ts.amount + ks.amount).toFixed(os);
-       if (Number(Es) > Number.MAX_SAFE_INTEGER) return null;
- ... (18 more removed lines; see GitHub link above)
+         function ZS(bb) {
+           return {
+             minX: bb.min[0],
+             maxX: bb.max[0],
+             minZ: bb.min[2],
+             maxZ: bb.max[2]
+           }
+         }
```

#### 252. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13811-L13813` → after: `L6499-L6506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6499-L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6499-L6506) · [Before (L13811-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13811-L13813)

```diff
-       function Os(Cs) {
-         ss.current = ss.current.filter((ss => ss.id !== Cs))
-       }
+         function nS(bb, Lb) {
+           return {
+             minX: Math.min(bb.minX, Lb.minX),
+             maxX: Math.max(bb.maxX, Lb.maxX),
+             minZ: Math.min(bb.minZ, Lb.minZ),
+             maxZ: Math.max(bb.maxZ, Lb.maxZ)
+           }
+         }
```

#### 253. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13815-L13850` → after: `L6508-L6518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6508-L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6508-L6518) · [Before (L13815-L13850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13815-L13850)

```diff
-       function xs(ts, ks, os, Es, Ps) {
-         if (Ps && Qt(ts)) {
-           const Cs = ss.current.filter((ss => ss.isMessage && Qt(ss.content)));
-           Cs.length >= 6 && (clearTimeout(Cs[0].removeTimeout), Os(Cs[0].id))
-         }
-         const zs = (0, Lt.i)(),
-           hs = setTimeout((() => {
-             Os(zs), Cs()
-           }), Es);
-         fs.gameBridge.send("recordFlyingMiddleText", {
-           content: ts,
-           bs: ks,
-           angle: os,
-           cs: Es
-         }), ss.current.push({
-           id: zs,
- ... (20 more removed lines; see GitHub link above)
+         function vS(bb, Lb) {
+           const Qb = {};
+           for (const [Yb, Vb] of Object.entries(bb.values)) {
+             const bb = Number(Yb);
+             if (bb < Lb.minX || bb > Lb.maxX) continue;
+             const Hb = {};
+             for (const [Qb, Yb] of Object.entries(Vb)) {
+               const bb = Number(Qb);
+               bb >= Lb.minZ && bb <= Lb.maxZ && (Hb[bb] = Yb)
+             }
+             Qb[bb] = Hb
```

#### 254. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13852-L13885` → after: `L6520-L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6520-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6520-L6539) · [Before (L13852-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13852-L13885)

```diff
-         }] : [Cs.toString()], ks, os, 1e3, !1)
-       })), (0, zs.e)("flyingMiddleMessage", (ss => {
-         let {
-           content: Cs,
-           bs: os,
-           cs: Os
-         } = ss, zs = !1;
-         for (let ts = Es.current.length - 1; ts >= 0 && !zs; ts--) {
-           const ss = Es.current[ts],
-             ks = ss.bs === os && ss.cs === Os ? Zt(ss.content, Cs) : null;
-           null !== ks && (ss.content = ks, zs = !0)
-         }
-         zs || Es.current.push({
-           content: Cs,
-           bs: os,
-           cs: Os
- ... (18 more removed lines; see GitHub link above)
+           return {
+             ...Lb,
+             values: Qb
+           }
+         }
+ 
+         function RS(bb, Lb) {
+           const Qb = {};
+           let Yb = 0,
+             Vb = 0;
+           const Hb = (bb, Qb) => bb >= Lb.min[Qb] && bb <= Lb.max[Qb];
+           for (const [Sb, rb] of Object.entries(bb.frequencies)) {
+             const bb = Number(Sb);
+             if (!Hb(bb, 0)) continue;
+             const Lb = Qb[bb] = {};
+             for (const [Qb, Sb] of Object.entries(rb)) {
+ ... (4 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13887-L13895` → after: `L6541-L6547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6541-L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6541-L6547) · [Before (L13887-L13895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13887-L13895)

```diff
-             return Ps
-           }(ks.current);
-           ks.current = Ps, ts.current = Date.now(), xs(ss, Cs, Ps, os, !0)
-         };
-         if (!Ps.current) {
-           const ss = () => {
-             Es.current.length > 0 && hs(), 0 === Es.current.length && (clearInterval(Ps.current), Ps.current = null)
-           };
-           Ps.current = setInterval(ss, 200), ts.current + 200 < Date.now() && ss()
+           }
+           return {
+             ...bb,
+             frequencies: Qb,
+             totalCount: Yb,
+             maxCount: Vb
+           }
```

#### 256. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13897-L13923` → after: `L6549-L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6549-L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6549-L6563) · [Before (L13897-L13923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13897-L13923)

```diff
-         for (; Es.current.length > 4;) hs()
-       })), (0, zs.e)("forceFlyingMiddleMessage", (ss => {
-         let {
-           content: Cs,
-           bs: ts,
-           angle: ks,
-           cs: os
-         } = ss;
-         xs(Cs, ts, ks, os, !0)
-       })), (0, os.useEffect)((() => () => {
-         clearInterval(Ps.current), Ps.current = null;
-         for (const Cs of ss.current) clearTimeout(Cs.removeTimeout)
-       }), []), (0, gt.g)(ss.current.some((ss => ss.isMessage))), (0, ps.jsx)("div", {
-         className: "FlyingMiddleTextWrapper",
-         children: ss.current.map((ss => {
-           const {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function dS(bb, Lb) {
+           return Lb > 0 ? Math.min(1, bb / Lb) : 1
+         }
+ 
+         function br(bb, Lb, Qb) {
+           const Yb = {};
+           for (const [Sb, rb] of Object.entries(bb.values)) {
+             const bb = Number(Sb),
+               fb = {};
+             for (const [Yb, Sb] of Object.entries(rb)) {
+               var Vb, Hb;
+               const rb = Number(Yb),
+                 mb = null !== (Vb = null === (Hb = Lb.values[bb]) || void 0 === Hb ? void 0 : Hb[rb]) && void 0 !== Vb ? Vb : 0;
+               (mb <= 0 || !Qb(mb)) && (fb[rb] = Sb)
```

#### 257. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13925-L13931` → after: `L6565-L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6565-L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6565-L6605) · [Before (L13925-L13931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13925-L13931)

```diff
-           }(ks, Es)), (0, ps.jsx)(It, {
-             className: "FlyingMiddleText",
-             classNames: "FlyingMiddleText",
-             timeout: os,
-             enterActiveStyle: {
-               transform: `translate(${ss.pos.x}vw, ${ss.pos.y}vh)`,
-               transition: `transform ${os}ms ease-out`
+             Yb[bb] = fb
+           }
+           return {
+             ...bb,
+             values: Yb
+           }
+         }
+ 
+         function Lr(bb) {
+           let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "positions";
+           if (bb.max <= 0) return [];
+           if ("positions" !== Lb) return [{
+             count: 0,
+             position: 0
+           }, {
+             count: (Qb = bb.max / 4, Qb >= 10 ? Math.round(Qb) : Number(Qb.toPrecision(2))),
+ ... (25 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L13933-L14095` → after: `L6607-L6613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6607-L6613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6607-L6613) · [Before (L13933-L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L13933-L14095)

```diff
-             children: (0, ps.jsx)("div", {
-               children: (0, ps.jsx)(hs.c, {
-                 text: ts
-               })
-             })
-           }, Cs)
-         }))
-       })
-     }));
- 
-     function It(ss) {
-       let {
-         children: Cs,
-         className: ts,
-         classNames: ks,
-         timeout: Es,
- ... (147 more removed lines; see GitHub link above)
+             children: [(0, pb.jsx)("span", {
+               className: "StudioHeatmapChipName",
+               title: Lb.label,
+               children: Lb.label
+             }), null !== Lb.count && (0, pb.jsx)("span", {
+               className: "StudioHeatmapChipCount",
+               children: (0, fb.N)(Lb.count)
```

#### 259. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14194-L14270` → after: `L6616-L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6616-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6616-L6618) · [Before (L14194-L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14194-L14270)

```diff
-         })]
-       })
-     }
-     var bk = ts(39710);
-     const ck = {
-         FallDamage: "respawnPage:diedFallDamage",
-         VoidJump: "respawnPage:diedVoid",
-         Lava: "respawnPage:diedLava",
-         "Toxic Waste": "respawnPage:diedToxicWaste",
-         "Poison Potion": "respawnPage:diedPoisoned",
-         "Rotten Brain": "respawnPage:diedPoisoned"
-       },
-       Kk = (0, os.memo)((function() {
-         var ss, Cs;
-         const ts = (0, Gs.b)(),
-           ks = (0, Hs.useNavigatePreserveSearch)(),
- ... (61 more removed lines; see GitHub link above)
+         }
+ 
+         function Yr(bb) {
```

#### 260. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14272-L14274` → after: `L6620-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6620-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6620-L6622) · [Before (L14272-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14272-L14274)

```diff
-             killer: Cs,
-             victim: ts,
-             withItem: ks
+             eventTypes: Lb,
+             selection: Qb,
+             onPick: Vb
```

#### 261. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14276-L14280` → after: `L6624-L6636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6624-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6624-L6636) · [Before (L14276-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14276-L14280)

```diff
-           if (!ts.local) return;
-           const os = ((ss, Cs) => {
-             if (ss.local) {
-               const ss = ck[Cs];
-               return ss ? Es(ss) : null
+           const {
+             t: Hb
+           } = (0, Gb.F)(), Sb = (0, Yb.useRef)(null), {
+             chips: rb,
+             moreTypes: mb
+           } = function(bb, Lb) {
+             let Qb = bb,
+               Yb = [];
+             if (bb.length > yS) {
+               const Vb = bb.slice(0, yS - 1),
+                 Hb = bb.slice(yS - 1),
+                 Sb = Hb.find((bb => bb.eventType === (null === Lb || void 0 === Lb ? void 0 : Lb.eventType)));
+               Qb = void 0 === Sb ? Vb : [...Vb, Sb], Yb = Hb.filter((bb => bb !== Sb))
```

#### 262. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14282-L14311` → after: `L6638-L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6638-L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6638-L6648) · [Before (L14282-L14311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14282-L14311)

```diff
-             const ts = Dk(ss, Es);
-             return ts ? Es("respawnPage:killedBy", {
-               name: ts
-             }) : null
-           })(Cs, ks);
-           os && ws({
-             text: os,
-             deathCount: cs.current ? Us.current + 1 : Us.current
-           })
-         }));
-         const es = () => {
-             xs && Rs.current && cs.current && Ws && Ds(!1)
-           },
-           Ns = xs && Rs.current && cs.current && Ws && !Os;
-         (0, zs.e)("usedKeyboard", (() => {
-           es()
- ... (14 more removed lines; see GitHub link above)
+             return {
+               chips: Qb.map((bb => ({
+                 selection: {
+                   eventType: bb.eventType,
+                   eventValue: null
+                 },
+                 label: bb.name,
+                 count: bb.count,
+                 isPicked: bb.eventType === (null === Lb || void 0 === Lb ? void 0 : Lb.eventType)
+               }))),
+               moreTypes: Yb
```

#### 263. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14313-L14598` → after: `L6650-L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6650-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6650-L6694) · [Before (L14313-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14313-L14598)

```diff
-           },
-           CC = (0, os.useMemo)((() => {
-             var ss;
-             return null === (ss = (0, zk.l)(Bs)) || void 0 === ss ? void 0 : ss.otherGameLinksOnRespawnPage
-           }), [Bs]),
-           kC = 0 === bs.current,
-           oC = (null === Ms || void 0 === Ms ? void 0 : Ms.deathCount) === Us.current ? Ms.text : null,
-           EC = ak(),
-           PC = !1 === (0, Gk.i)(),
-           OC = null === (0, Ss.i)("postMatchReport"),
-           [zC, hC] = (0, os.useState)(!1),
-           [pC, xC] = (0, os.useState)(EC);
-         pC !== EC ? (xC(EC), hC(!EC && OC)) : zC && xs && hC(!1), (0, os.useEffect)((() => {
-           if (!zC) return;
-           const ss = setTimeout((() => {
-             hC(!1)
- ... (270 more removed lines; see GitHub link above)
+           }(Lb, Qb);
+           return (0, pb.jsxs)("div", {
+             className: "StudioHeatmapTypeChips",
+             role: "group",
+             "aria-label": Hb("Event shown"),
+             children: [rb.map((bb => {
+               const Lb = DS(bb.selection);
+               return (0, pb.jsx)(Qr, {
+                 chip: bb,
+                 onPick: Lb => {
+                   Vb(bb.isPicked ? null : Lb)
+                 },
+                 buttonRef: bb => {
+                   null !== bb && Lb === Sb.current && (Sb.current = null, bb.focus())
+                 }
+               }, Lb)
+ ... (29 more added lines; see GitHub link above)
```

#### 264. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14600-L14711` → after: `L6696-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6696-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6696-L6705) · [Before (L14600-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14600-L14711)

```diff
-                 }), !Cs && ss.columns.map((ss => (0, ps.jsxs)("tr", {
-                   children: [(0, ps.jsx)("th", {
-                     className: "PostMatchAdvancedStat",
-                     children: (0, ps.jsx)(ik.d, {
-                       column: ss
-                     })
-                   }), zs.map((Cs => {
-                     var ts;
-                     return (0, ps.jsx)("td", {
-                       className: Ps()({
-                         IsLocal: Cs.isLocal
-                       }),
-                       children: (null !== (ts = Cs.stats[ss.key]) && void 0 !== ts ? ts : 0).toLocaleString()
-                     }, Cs.index)
-                   }))]
-                 }, ss.key)))]
- ... (96 more removed lines; see GitHub link above)
+                 }), mb.map((bb => {
+                   const Lb = DS({
+                     eventType: bb.eventType,
+                     eventValue: null
+                   });
+                   return (0, pb.jsx)("option", {
+                     value: Lb,
+                     children: `${bb.name} \xb7 ${(0,fb.N)(bb.count)}`
+                   }, Lb)
+                 }))]
```

#### 265. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14805-L14910` → after: `L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6709) · [Before (L14805-L14910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14805-L14910)

```diff
-         });
-         if (os.length < 2) return null
-       }
-       return null !== ks && os.length > 2 && (0, Uk.i)(Cs.Rx) ? (0, ps.jsxs)("span", {
-         children: [ts("postMatch:yourPlace", {
-           place: String((0, Uk.j)(ks)),
-           count: String(os.length)
-         }), !ks.won && void 0 !== Es && ` \xb7 ${ts("postMatch:playerWins",{name:Es.name})}`]
-       }) : void 0 !== Es ? (0, ps.jsx)("span", {
-         children: ts("postMatch:playerWins", {
-           name: Es.name
-         })
-       }) : null
-     }
- 
-     function so(ss) {
- ... (90 more removed lines; see GitHub link above)
+         }
```

#### 266. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14943-L14944` → after: `L6713-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6713-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6713-L6715) · [Before (L14943-L14944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14943-L14944)

```diff
-             Uo: Cs,
-             screenPos: ks
+             eventType: Lb,
+             selection: Qb,
+             onPick: Yb
```

#### 267. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L14946-L14948` → after: `L6717-L6750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6717-L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6717-L6750) · [Before (L14946-L14948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L14946-L14948)

```diff
-           ts({
-             Uo: Cs,
-             screenPos: ks
+           const {
+             t: Vb
+           } = (0, Gb.F)(), Hb = function(bb, Lb, Qb) {
+             return 0 === bb.values.length ? [] : [{
+               selection: {
+                 eventType: bb.eventType,
+                 eventValue: null
+               },
+               label: Qb,
+               count: null,
+               isPicked: null === Lb.eventValue
+             }, ...bb.values.map((Qb => ({
+               selection: {
+                 eventType: bb.eventType,
+                 eventValue: Qb.eventValue
+               },
+ ... (18 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15056-L15061` → after: `L6753-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6753-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6753-L6755) · [Before (L15056-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15056-L15061)

```diff
-       }), []);
-       const ks = (0, Ho.m)();
-       return (0, ps.jsx)("div", {
-         className: "Killfeed",
-         children: Cs.current.map((ss => {
-           var Cs, ts, os;
+ 
+         function Hr(bb) {
+           var Lb;
```

#### 269. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15063-L15077` → after: `L6757-L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6757-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6757-L6759) · [Before (L15063-L15077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15063-L15077)

```diff
-             kill: Es,
-             arrivedAt: Os,
-             deadName: zs,
-             killerName: hs,
-             withItem: xs,
-             wasHeadshot: Ds,
-             killstreak: qs,
-             killstreakLabel: fs,
-             isLocal: Hs,
-             killerBackground: Ts,
-             deadBackground: Ms,
-             killerColour: ws,
-             deadColour: Xs,
-             reactId: As,
-             isFriend: Ss
+             eventTypes: Qb,
+             selection: Yb,
+             onPick: Vb
```

#### 270. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15079` → after: `L6761-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6761-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6761-L6763) · [Before (L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15079)

```diff
-           const us = null !== (Cs = null === ks || void 0 === ks || null === (ts = ks.mark) || void 0 === ts ? void 0 : ts.call(ks, Es, Os)) && void 0 !== Cs ? Cs : null;
+           const {
+             t: Hb
+           } = (0, Gb.F)(), Sb = null !== (Lb = Qb.find((bb => bb.eventType === (null === Yb || void 0 === Yb ? void 0 : Yb.eventType)))) && void 0 !== Lb ? Lb : null;
```

#### 271. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15081-L15097` → after: `L6765-L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6765-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6765-L6781) · [Before (L15081-L15097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15081-L15097)

```diff
-             className: Ps()("IndividualKillWrapper SmallTextLight", null === us || void 0 === us ? void 0 : us.className, {
-               Local: Hs
-             }),
-             style: {
-               "--killfeedBackground": `linear-gradient(90deg, ${Ts} calc(100% - 10rem), ${Ms} 100%)`,
-               "--killfeedKillerColour": null !== ws && void 0 !== ws ? ws : void 0,
-               "--killfeedDeadColour": null !== Xs && void 0 !== Xs ? Xs : void 0
-             },
-             children: [qs >= 2 && null === fs && (0, ps.jsx)("div", {
-               className: "KillfeedKillstreak",
-               children: (0, xk.T)(qs)
-             }), (0, ps.jsx)("div", {
-               className: "KillfeedKillerName",
-               children: hs
-             }), Ss.killer && (0, ps.jsx)(Do.d, {}), null !== fs && (0, ps.jsx)("div", {
-               className: "KillfeedKillstreak",
- ... (1 more removed lines; see GitHub link above)
+             className: "StudioHeatmapLayerBar",
+             children: [(0, pb.jsxs)("div", {
+               className: "StudioHeatmapLayerTitle",
+               children: [(0, pb.jsx)("span", {
+                 className: "SmallTextLight",
+                 children: Hb("Events")
+               }), null !== Yb && (0, pb.jsx)(lb.ab, {
+                 className: "StudioHeatmapClear",
+                 onClick: () => {
+                   Vb(null)
+                 },
+                 children: Hb("Clear")
+               })]
+             }), (0, pb.jsx)(Yr, {
+               eventTypes: Qb,
+               selection: Yb,
+ ... (1 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15099-L15106` → after: `L6783-L6787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6783-L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6783-L6787) · [Before (L15099-L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15099-L15106)

```diff
-               className: Ps()("KillfeedItem", {
-                 Gun: wo(xs)
-               }),
-               children: (0, ps.jsx)(Ks.c, {
-                 itemName: xs,
-                 amount: 0,
-                 gunTransform: "scaleX(-1)",
-                 itemMarginTop: 0
+               className: "StudioHeatmapLayerLine",
+               children: null !== Yb && null !== Sb && (0, pb.jsx)(Vr, {
+                 eventType: Sb,
+                 selection: Yb,
+                 onPick: Vb
```

#### 273. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15108-L15169` → after: `L6789-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6789-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6789-L6820) · [Before (L15108-L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15108-L15169)

```diff
-             }), Ds ? (0, ps.jsx)(gs.c, {
-               name: "crosshairs",
-               className: "3x KillfeedHeadshotIcon"
-             }) : null, (null === us || void 0 === us ? void 0 : us.tag) && (0, ps.jsx)("div", {
-               className: "KillfeedTag",
-               children: us.tag
-             }), (0, ps.jsx)("div", {
-               className: "KillfeedDeadName",
-               children: null !== (os = null === us || void 0 === us ? void 0 : us.victimName) && void 0 !== os ? os : zs
-             }), Ss.dead && (0, ps.jsx)(Do.d, {})]
-           }, As)
-         }))
-       })
-     }));
-     var So = ts(39768),
-       uo = ts(39776),
- ... (46 more removed lines; see GitHub link above)
+             })]
+           })
+         }
+         Qb(8447);
+         var Sr = Qb(4805);
+         const rr = .002;
+         const fr = 48,
+           mr = 4096,
+           Ar = 16e6,
+           Fr = .25,
+           wr = 8,
+           Xr = [.5, .25, .125, 0],
+           Gr = 1.5,
+           Tr = 70,
+           kr = 14,
+           ir = 18,
+ ... (16 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15171` → after: `L6822-L6832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6822-L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6822-L6832) · [Before (L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15171)

```diff
-             id: ks
+             grid: Vb,
+             area: Hb,
+             fitArea: rb = Hb,
+             scale: mb,
+             fullyOpaqueFrom: Ab = cS.d,
+             backdrop: Fb = null,
+             background: wb = null,
+             controls: Xb = null,
+             getReadout: Tb = null,
+             canPan: kb = !1,
+             canZoom: ib = !1
```

#### 275. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15173-L15205` → after: `L6834-L6902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6834-L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6834-L6902) · [Before (L15173-L15205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15173-L15205)

```diff
-           const os = ss.current;
-           if (null === ks)
-             for (const ss in os) delete os[ss];
-           else delete os[ks];
-           Cs()
-         })), (0, os.useEffect)((() => {
-           const Cs = ss.current,
-             ts = (0, Fo.L)((() => {
-               ! function(ss) {
-                 const Cs = fs.gameBridge.lookup("localPos", null),
-                   ts = Go.e - co,
-                   ks = (0, Go.p)() - co;
-                 for (const os in ss) {
-                   const Es = ss[os];
-                   if (!Es.N_) continue;
-                   const Ps = fs.gameBridge.lookup("screenPos", Es.position),
- ... (17 more removed lines; see GitHub link above)
+           const {
+             t: ab
+           } = (0, Gb.F)(), sb = (0, Yb.useRef)(null), xb = (0, Yb.useRef)(null), zb = (0, Sr.c)(sb), [Pb, gb] = (0, Yb.useState)(null), [Jb, eb] = (0, Yb.useState)({
+             maxX: Hb.maxX,
+             minZ: Hb.minZ
+           });
+           Jb.maxX === Hb.maxX && Jb.minZ === Hb.minZ || (eb({
+             maxX: Hb.maxX,
+             minZ: Hb.minZ
+           }), null !== Pb && gb({
+             ...Pb,
+             x: Pb.x + (Jb.maxX - Hb.maxX) * Pb.scale,
+             y: Pb.y + (Hb.minZ - Jb.minZ) * Pb.scale
+           }));
+           const [Kb, Mb] = (0, Yb.useState)(null), ob = kb || ib, [jb, Ib] = (0, Yb.useState)(null), Eb = (0, Yb.useRef)(null), Ob = (0, Yb.useMemo)((() => function(bb, Lb) {
+             const Qb = {
+ ... (53 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15207-L15227` → after: `L6904-L6967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6904-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6904-L6967) · [Before (L15207-L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15207-L15227)

```diff
-         }), []);
-         const ts = ss.current;
-         return (0, ps.jsx)("div", {
-           className: "DirectionArrows",
-           children: Object.entries(ts).map((ss => {
-             var Cs;
-             let [ks, os] = ss;
-             const Es = null !== (Cs = (0, Vo.jc)(os.style)) && void 0 !== Cs ? Cs : "#ffffff";
-             return (0, ps.jsxs)("div", {
-               ref: ss => {
-                 ts[ks] && (ts[ks].N_ = ss)
-               },
-               className: "DirectionArrow",
-               style: {
-                 fontSize: os.style.fontSize,
-                 opacity: os.style.opacity
- ... (5 more removed lines; see GitHub link above)
+           var ub;
+           const cb = (0, Yb.useMemo)((() => {
+               if (null === qb) return null;
+               let bb = Eb.current;
+               null !== bb && bb.grid === Vb && bb.backdrop === Fb && bb.scale === mb && bb.fullyOpaqueFrom === Ab || (bb = {
+                 grid: Vb,
+                 backdrop: Fb,
+                 scale: mb,
+                 fullyOpaqueFrom: Ab,
+                 images: new Map
+               }, Eb.current = bb);
+               const Lb = Kr(qb),
+                 Qb = bb.images.get(Lb);
+               if (void 0 !== Qb) return Qb;
+               const Yb = new Set([jb, Ob.fitted, Ob.whole, qb].flatMap((bb => null === bb ? [] : [Kr(bb)])));
+               for (const Vb of bb.images.keys()) Yb.has(Vb) || bb.images.delete(Vb);
+ ... (48 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15229-L15544` → after: `L6969-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6969-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6969-L6971) · [Before (L15229-L15544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15229-L15544)

```diff
-                 children: [(0, ps.jsxs)("div", {
-                   className: "DirectionArrowShadowLayer",
-                   children: [(0, ps.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   }), (0, ps.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   })]
-                 }), (0, ps.jsxs)("div", {
-                   className: "DirectionArrowBarLayer",
-                   children: [(0, ps.jsx)("div", {
-                     className: "DirectionArrowBar",
-                     style: {
-                       background: Es
-                     }
-                   }), (0, ps.jsx)("div", {
-                     className: "DirectionArrowBar",
- ... (300 more removed lines; see GitHub link above)
+                 mb = bb => {
+                   Vb.current.delete(bb.pointerId), Sb(Vb.current.size > 0)
+                 };
```

#### 278. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15546-L15548` → after: `L6973-L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6973-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L6973-L7003) · [Before (L15546-L15548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15546-L15548)

```diff
-                 signIn: !ss.isLoggedIn() && (0, DE.c)().length > 0 && await (0, zE.d)(),
-                 appDownload: null !== (0, zE.i)(),
-                 dailyDrop: "ready" === (null === (Cs = (0, pE.m)(ss.dailyDrop, Date.now())) || void 0 === Cs ? void 0 : Cs.kind)
+                 isDragging: Hb,
+                 pointerHandlers: {
+                   onPointerDown: bb => {
+                     rb && (bb.currentTarget.setPointerCapture(bb.pointerId), Vb.current.set(bb.pointerId, fb(bb)), Sb(!0), Lb.onHover(null))
+                   },
+                   onPointerMove: bb => {
+                     const Qb = fb(bb),
+                       Yb = Vb.current,
+                       Hb = Yb.get(bb.pointerId);
+                     if (void 0 !== Hb) {
+                       var Sb;
+                       if (1 === Yb.size) null === (Sb = Lb.onDrag) || void 0 === Sb || Sb.call(Lb, Qb.x - Hb.x, Qb.y - Hb.y);
+                       else if (2 === Yb.size && null !== Lb.onZoom) {
+                         const Vb = Array.from(Yb.entries()).find((Lb => {
+                           let [Qb] = Lb;
+                           return Qb !== bb.pointerId
+ ... (15 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15550-L15565` → after: `L7005-L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7005-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7005-L7032) · [Before (L15550-L15565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15550-L15565)

```diff
-             }(Cs.current).then((ss => {
-               (0, xE.K)(ss),
-               function(ss) {
-                 HE(ss) || ss.dailyDrop && (0, xE.m)("daily_drop_ingame_v1")
-               }(ss)
-             }), (ss => {
-               console.error("Couldn't read who the in-game prompts may ask", ss)
-             })), ss = (0, xE.x)(ts) ? 0 : ss + 1,
-             function(ss, Cs, ts, ks) {
-               var os;
-               const Es = (0, xE.q)();
-               if (null === Es || (0, xE.v)()) return;
-               const Ps = !ss.isLoggedIn(),
-                 Os = iC.b.save_prompt_where_v1;
-               if (Es.signIn && Ps && "hud_chip" === Os && Cs >= 3e5 && !(0, xE.c)() && (0, xE.e)("signIn", "hud")) return void(0, xE.O)(!0);
-               if (Ps && HE(Es)) return;
+             }(xb, {
+               onDrag: kb ? (bb, Lb) => {
+                 gb((Qb => {
+                   const Yb = null !== Qb && void 0 !== Qb ? Qb : hb;
+                   return {
+                     ...Yb,
+                     x: Yb.x + bb,
+                     y: Yb.y + Lb
+                   }
+                 }))
+               } : null,
+               onZoom: ib ? (bb, Lb) => {
+                 gb((Qb => Pr(null !== Qb && void 0 !== Qb ? Qb : hb, bb, Lb, yb, Wb)))
+               } : null,
+               onHover: bb => {
+                 Mb(null === bb ? null : (bb => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 280. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15567-L15673` → after: `L7034-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7034-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7034-L7116) · [Before (L15567-L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15567-L15673)

```diff
-               const zs = ss.dailyDrop;
-               if (null !== zs && Es.dailyDrop && "toast" === iC.b.daily_drop_ingame_v1 && Cs >= 18e4 && "ready" === (null === (os = (0, pE.m)(zs, ks)) || void 0 === os ? void 0 : os.kind) && us.i.getItem(fE) !== zs.collected.length && (0, xE.i)()) return us.i.setItem(fE, zs.colle … [truncated]
-               if (Cs < 6e5) return;
-               const hs = Es.signIn && Ps && (0, zE.b)("signIn");
-               hs && (0, xE.m)("save_prompt_where_v1"), hs && "in_game" === Os && (0, xE.e)("signIn", "in_game") ? jo.j.showInGamePrompt("signIn") : Es.appDownload && !hs && ((0, xE.m)("app_prompt_ingame_v1"), "in_game" === iC.b.app_prompt_ingame_v1 && (0, xE.e)("appDownload", "in … [truncated]
-             }(Cs.current, ks, ss >= 2, ts)
-         }), 1e3);
-         return () => {
-           clearInterval(ts)
-         }
-       }), []), (0, os.useEffect)((() => (0, qE.i)()), []);
-       const [Es, Ps] = (0, os.useState)(xE.B);
-       return (0, os.useEffect)((() => (Ps((0, xE.B)()), (0, xE.G)((() => {
-         Ps((0, xE.B)())
-       })))), []), !Es || ss.isLoggedIn() ? null : (0, ps.jsx)(wE, {})
-     }
- ... (91 more removed lines; see GitHub link above)
+               Ab.setTransform(mb, 0, 0, mb, 0, 0), Ab.clearRect(0, 0, Qb.width, Qb.height), Ab.imageSmoothingEnabled = !1, Ab.fillStyle = cS.L, Ab.fillRect(0, 0, Qb.width, Qb.height), null !== Vb && Ab.drawImage(Vb.canvas, sr(Hb, Sb, Vb.maxX), Sb.y + (Vb.minZ - Hb.minZ) * Sb.scal … [truncated]
+               for (const Fb of null === Yb ? [] : [Yb.backdropImage, Yb.image])
+                 if (null !== Fb) {
+                   const bb = Fb.blocksPerPixel * Sb.scale;
+                   Ab.drawImage(Fb.canvas, sr(Hb, Sb, Fb.region.maxX), Sb.y + (Fb.region.minZ - Hb.minZ) * Sb.scale, Fb.canvas.width * bb, Fb.canvas.height * bb)
+                 } if (Sb.scale >= kr) {
+                 Ab.strokeStyle = "rgba(0, 40, 80, 0.1)", Ab.lineWidth = 1, Ab.beginPath();
+                 for (let bb = Math.floor(-Sb.x / Sb.scale); bb <= Math.ceil((Qb.width - Sb.x) / Sb.scale); bb++) {
+                   const Lb = Math.round(Sb.x + bb * Sb.scale) + .5;
+                   Ab.moveTo(Lb, 0), Ab.lineTo(Lb, Qb.height)
+                 }
+                 for (let bb = Math.floor(-Sb.y / Sb.scale); bb <= Math.ceil((Qb.height - Sb.y) / Sb.scale); bb++) {
+                   const Lb = Math.round(Sb.y + bb * Sb.scale) + .5;
+                   Ab.moveTo(0, Lb), Ab.lineTo(Qb.width, Lb)
+                 }
+                 Ab.stroke()
+ ... (67 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15676-L15764` → after: `L7127-L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7127-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7127-L7140) · [Before (L15676-L15764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15676-L15764)

```diff
-             }, Cs)
-           })), (0, ps.jsx)(Yt.b, {
-             placement: "bottomLeft"
-           })]
-         })
-       }));
-     var uE = ts(39797),
-       nE = ts(39990),
-       vE = ts(831),
-       lE = ts(4506);
-     var VE = ts(4713);
- 
-     function GE(ss, Cs) {
-       (0, os.useLayoutEffect)((() => {
-         let Cs, ts;
-         const ks = requestAnimationFrame((() => {
- ... (73 more removed lines; see GitHub link above)
+             })]
+           })
+         }
+ 
+         function zr(bb, Lb, Qb, Yb) {
+           const Vb = Yb ? ar : 0,
+             Hb = Yb ? ir : 0,
+             Sb = Math.max(1, Qb.width - Vb - (Yb ? ir : 0)),
+             rb = Math.max(1, Qb.height - 2 * Hb),
+             fb = Math.min(Sb / lr(Lb), rb / Nr(Lb));
+           return {
+             x: Vb + (Sb - lr(Lb) * fb) / 2 - (bb.maxX - Lb.maxX) * fb,
+             y: Hb + (rb - Nr(Lb) * fb) / 2 - (Lb.minZ - bb.minZ) * fb,
+             scale: fb
```

#### 282. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15766-L15771` → after: `L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7142) · [Before (L15766-L15771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15766-L15771)

```diff
-         }));
-         let Es = performance.now();
-         Cs = 0;
-         let zs = null,
-           hs = !document.hidden,
-           ps = !1;
+         }
```

#### 283. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15773-L15776` → after: `L7144-L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7144-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7144-L7151) · [Before (L15773-L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15773-L15776)

```diff
-         function xs() {
-           const ss = performance.now() - Es,
-             ts = 1e3 * Cs / ss;
-           hs && !ps && (null === zs && (zs = ts), lE.d.setFps(ts, zs)), Cs = 0, Es = performance.now()
+         function Pr(bb, Lb, Qb, Yb, Vb) {
+           const Hb = Math.min(Vb, Math.max(Yb, bb.scale * Lb)),
+             Sb = Hb / bb.scale;
+           return {
+             x: Qb.x - (Qb.x - bb.x) * Sb,
+             y: Qb.y - (Qb.y - bb.y) * Sb,
+             scale: Hb
+           }
```

#### 284. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15780-L15781` → after: `L7154-L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7154-L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7154-L7155) · [Before (L15780-L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15780-L15781)

```diff
-         function Hs() {
-           Cs = 0, Es = performance.now(), clearInterval(Ds), Ds = setInterval(xs, VE.d)
+         function gr(bb, Lb) {
+           return bb.minX <= Lb.minX && bb.maxX >= Lb.maxX && bb.minZ <= Lb.minZ && bb.maxZ >= Lb.maxZ
```

#### 285. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L15784-L15808` → after: `L7158-L7163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7158-L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7158-L7163) · [Before (L15784-L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L15784-L15808)

```diff
-         function Ts() {
-           const ss = hs;
-           hs = !document.hidden, !ss && hs && Hs()
-         }
-         document.addEventListener("visibilitychange", Ts);
-         const Ms = (0, qs.l)(Ek.q, (ss => {
-           const Cs = ps;
-           ps = (0, Ek.u)(ss), Cs && !ps && Hs()
-         }));
-         return () => {
-           os(), document.removeEventListener("visibilitychange", Ts), Ms(), clearInterval(Ds)
-         }
-       }))), [zs]), GE((() => {
-         var ss;
-         if (ts) {
-           const ss = document.createTextNode("");
- ... (9 more removed lines; see GitHub link above)
+         function Jr(bb, Lb, Qb, Yb) {
+           return {
+             minX: Math.max(Yb.minX, bb.minX - Lb),
+             maxX: Math.min(Yb.maxX, bb.maxX + Lb),
+             minZ: Math.max(Yb.minZ, bb.minZ - Qb),
+             maxZ: Math.min(Yb.maxZ, bb.maxZ + Qb)
```

#### 286. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16006-L16018` → after: `L7167-L7168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7167-L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7167-L7168) · [Before (L16006-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16006-L16018)

```diff
-       function ws(ss) {
-         return Math.floor(ss / ts) === Cs ? 100 : ss % ts / ts * 100
-       }
-       return (0, os.useEffect)((() => () => {
-         clearTimeout(Hs.current), clearTimeout(Ts.current), Hs.current = null, Ts.current = null
-       }), []), (0, is.c)("aura", (ss => {
-         if (Ts.current && clearTimeout(Ts.current), null === ss) return clearTimeout(Hs.current), Ts.current = null, Hs.current = null, Ds.current = [], qs.current = {
-           width: 0,
-           level: 0
-         }, Es(void 0), void Os(0);
-         Ts.current = setTimeout((() => {
-           const Cs = Math.floor(ks / ts),
-             os = Math.floor(ss / ts),
+         function er(bb) {
+           const Lb = lr(bb),
```

#### 287. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16020-L16465` → after: `L7170-L7181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7170-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7170-L7181) · [Before (L16020-L16465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16020-L16465)

```diff
-           ss > ks && rE.e.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), os > Cs ? (os % 5 === 0 && rE.e.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), hs(), Ds.current.push({
-             width: 100,
-             level: Cs
-           })) : os < Cs && Ds.current.push({
-             width: 0,
-             level: Cs
-           }), ss === ks && os === Cs || Ds.current.push({
-             width: Ps,
-             level: os
-           }), Es(ss), Ms()
-         }), 50)
-       })), (0, Gs.e)(), (0, ps.jsxs)("div", {
-         className: "AuraBarWrapper",
-         children: [(0, ps.jsxs)("div", {
-           className: "AuraBarLabel SmallTextBold",
-           children: [(0, ps.jsx)(ZE.e, {
- ... (430 more removed lines; see GitHub link above)
+           return Math.max(1, Math.ceil(Lb / mr), Math.ceil(Qb / mr), Math.ceil(Math.sqrt(Lb * Qb / Ar)))
+         }
+ 
+         function Kr(bb) {
+           let {
+             region: Lb,
+             blocksPerPixel: Qb
+           } = bb;
+           return `${Lb.minX},${Lb.maxX},${Lb.minZ},${Lb.maxZ},${Qb}`
+         }
+ 
+         function pr(bb, Lb, Qb) {
```

#### 288. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16467-L16469` → after: `L7183-L7190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7183-L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7183-L7190) · [Before (L16467-L16469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16467-L16469)

```diff
-             files: ks
-           } = Cs, os = () => ks.replayKey() === ts, Es = (ss, Cs) => {
-             os() && ks.markSaved(ss, Cs)
+             region: Yb,
+             blocksPerPixel: Vb
+           } = Lb, Hb = Math.ceil(lr(Yb) / Vb), Sb = Math.ceil(Nr(Yb) / Vb), rb = document.createElement("canvas");
+           rb.width = Hb, rb.height = Sb;
+           const fb = rb.getContext("2d");
+           if (!fb) return {
+             ...Lb,
+             canvas: rb
```

#### 289. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16471-L16483` → after: `L7192-L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7192-L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7192-L7201) · [Before (L16471-L16483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16471-L16483)

```diff
-           let Ps = null;
-           if (Cs.pickerSupported()) {
-             try {
-               if (Ps = await Cs.chooseFile(ss ? null : ks.fileHandle()), null === Ps) return "kC"
-             } catch (zs) {
-               Cs.onFallback(zs)
-             }
-             if (!os()) throw new Error(BP.b.saveClosed.text)
-           }
-           const Os = await ks.encode();
-           if (null === Os) {
-             if (null !== Ps) throw new Error(BP.b.saveClosed.text);
-             return "none"
+           const mb = new Float64Array(Hb * Sb);
+           for (const [Fb, wb] of Object.entries(bb.values)) {
+             const bb = Number(Fb);
+             if (!(bb < Yb.minX || bb > Yb.maxX))
+               for (const [Lb, Qb] of Object.entries(wb)) {
+                 const Sb = Number(Lb);
+                 if (Qb <= 0 || Sb < Yb.minZ || Sb > Yb.maxZ) continue;
+                 const rb = Math.floor((Sb - Yb.minZ) / Vb) * Hb + Math.floor((Yb.maxX - bb) / Vb);
+                 mb[rb] = Math.max(mb[rb], Qb)
+               }
```

#### 290. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16485-L16488` → after: `L7203-L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7203-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7203-L7211) · [Before (L16485-L16488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16485-L16488)

```diff
-           if (null !== Ps) try {
-             return await Cs.write(Ps, Os), Es(Ps), "written"
-           } catch (zs) {
-             Cs.onFallback(zs)
+           const Ab = fb.createImageData(Hb, Sb);
+           return mb.forEach(((bb, Lb) => {
+             const Yb = bb > 0 ? Qb(bb) : null;
+             if (null === Yb) return;
+             const [Vb, Hb, Sb, rb] = Yb;
+             Ab.data[4 * Lb] = Vb, Ab.data[4 * Lb + 1] = Hb, Ab.data[4 * Lb + 2] = Sb, Ab.data[4 * Lb + 3] = Math.round(255 * rb)
+           })), fb.putImageData(Ab, 0, 0), {
+             ...Lb,
+             canvas: rb
```

#### 291. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16490-L16594` → after: `L7213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7213) · [Before (L16490-L16594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16490-L16594)

```diff
-           return Es(null, Cs.download(Os)), "downloaded"
-         }(ss, Cs, Es)
-       } finally {
-         bP = !1
-       }
-     }
-     var KP = ts(40064),
-       RP = ts(11166),
-       LP = ts(5982);
-     const gP = [1, 2, 4, 8, 16, 32, 64];
- 
-     function UP(ss, Cs) {
-       return Math.max(0, Math.min(ss, Cs))
-     }
- 
-     function yP(ss, Cs, ts) {
- ... (89 more removed lines; see GitHub link above)
+         }
```

#### 292. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16596-L16650` → after: `L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7215) · [Before (L16596-L16650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16596-L16650)

```diff
-     function CO(ss, Cs, ts, ks, os) {
-       return {
-         x: (0, YP.s)(ss, ts, os),
-         y: (0, YP.s)(Cs, ks, os)
-       }
-     }
-     const tO = (0, os.memo)((function(ss) {
-       let {
-         value: Cs,
-         onChange: ts
-       } = ss;
-       const ks = (0, os.useRef)(null),
-         Es = (0, os.useRef)(null),
-         [Ps, Os] = (0, os.useState)(null),
-         zs = (0, os.useCallback)((() => {
-           const ss = ks.current;
- ... (39 more removed lines; see GitHub link above)
+         function Mr(bb) {
```

#### 293. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16652-L16693` → after: `L7217-L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7217-L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7217-L7231) · [Before (L16652-L16693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16652-L16693)

```diff
-             x: Ps,
-             y: zs
-           } = sO(ss.clientX, ss.clientY, os);
-           Ps = xk.d.clamp(Ps, 0, 1), zs = xk.d.clamp(zs, 0, 1);
-           const [ps, xs, Ds, qs] = Cs.map((ss => xk.d.clamp(ss, 0, 1))), fs = Math.hypot(Ps - ps, zs - xs), Hs = Math.hypot(Ps - Ds, zs - qs), Ts = fs <= Hs ? "p1" : "p2";
-           ("p1" === Ts ? fs : Hs) > .12 || (Es.current = Ts, Os(Ts), ts.setPointerCapture(ss.pointerId), hs(ss.clientX, ss.clientY))
-         }), [hs, Cs]),
-         Ds = (0, os.useCallback)((ss => {
-           Es.current && hs(ss.clientX, ss.clientY)
-         }), [hs]),
-         qs = (0, os.useCallback)((ss => {
-           Es.current = null, Os(null), ss.currentTarget.hasPointerCapture(ss.pointerId) && ss.currentTarget.releasePointerCapture(ss.pointerId)
-         }), []);
-       return (0, ps.jsxs)("div", {
-         className: "CubicBezierEasingEditor",
-         children: [(0, ps.jsx)("canvas", {
- ... (26 more removed lines; see GitHub link above)
+             categories: Lb,
+             getCategoryLabel: Qb,
+             onPick: Yb
+           } = bb;
+           return (0, pb.jsx)("div", {
+             className: "StudioHeatmapOverview",
+             children: Lb.map((bb => (0, pb.jsx)(or, {
+               category: bb,
+               label: Qb(bb.gameCategoryId),
+               onPick: () => {
+                 Yb(bb.gameCategoryId)
+               }
+             }, bb.gameCategoryId)))
+           })
+         }
```

#### 294. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16695-L16747` → after: `L7233-L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7233-L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7233-L7276) · [Before (L16695-L16747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16695-L16747)

```diff
-     function OO(ss, Cs) {
-       const [ts, ks] = (0, os.useState)(null);
-       return (0, os.useLayoutEffect)((() => {
-         const ts = ss.current;
-         if (!ts) return;
-         const {
-           width: os,
-           height: Es
-         } = ts.getBoundingClientRect();
-         ks(function(ss, Cs, ts) {
-           const ks = window.innerWidth,
-             os = window.innerHeight,
-             Es = Cs / 2;
-           let Ps = ss.left + ss.width / 2;
-           Ps = Math.max(EO + Es, Math.min(Ps, ks - EO - Es));
-           const Os = ss.top - 8 - EO,
- ... (37 more removed lines; see GitHub link above)
+         function or(bb) {
+           let {
+             category: Lb,
+             label: Qb,
+             onPick: Vb
+           } = bb;
+           const Hb = (0, Yb.useMemo)((() => (0, cS.P)(Lb.heatmap)), [Lb.heatmap]),
+             Sb = (0, Yb.useMemo)((() => ZS(Lb.heatmap)), [Lb]),
+             rb = (0, Yb.useMemo)((() => (0, cS.e)(Hb)), [Hb]),
+             fb = (0, Yb.useMemo)((() => (0, cS.w)((0, cS.f)(Hb))), [Hb]);
+           return (0, pb.jsxs)("button", {
+             className: "StudioHeatmapTile",
+             onClick: Vb,
+             children: [(0, pb.jsx)("span", {
+               className: "StudioHeatmapTileName SmallTextLight",
+               children: (0, pb.jsx)("span", {
+ ... (28 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16750-L16752` → after: `L7279-L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7279-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7279-L7282) · [Before (L16750-L16752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16750-L16752)

```diff
-               type: "number",
-               step: "any",
-               value: ts[Cs],
+               ref: rb,
+               type: "file",
+               accept: ".bloxdschem",
+               hidden: !0,
```

#### 296. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16754-L16757` → after: `L7284-L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7284-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7284-L7287) · [Before (L16754-L16757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16754-L16757)

```diff
-                 const os = Number.parseFloat(ss.target.value);
-                 if (Number.isNaN(os)) return;
-                 const Es = [ts[0], ts[1], ts[2]];
-                 Es[Cs] = os, ks(Es)
+                 var Lb;
+                 const Qb = bb.currentTarget,
+                   Yb = null === (Lb = Qb.files) || void 0 === Lb ? void 0 : Lb[0];
+                 Qb.value = "", void 0 !== Yb && Vb(Yb)
```

#### 297. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16759-L16856` → after: `L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7289) · [Before (L16759-L16856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16759-L16856)

```diff
-             })]
-           }, ss)))
-         })]
-       })
-     }
-     const pO = (0, os.memo)((function(ss) {
-         var Cs, ts, ks;
-         let {
-           keyframe: Es,
-           anchor: Os,
-           hasOutgoingSegment: zs,
-           onClose: hs,
-           onApply: xs,
-           onDelete: Ds,
-           onUseCurrentCamera: qs
-         } = ss;
- ... (82 more removed lines; see GitHub link above)
+             }), Lb && (0, pb.jsxs)(lb.ab, {
```

#### 298. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16858-L16941` → after: `L7291-L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7291-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7291-L7294) · [Before (L16858-L16941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16858-L16941)

```diff
-               children: "Use current view"
-             }), (0, ps.jsx)(Ck.h, {
-               className: "ReplayViewerCompactButton",
-               onClick: us,
-               children: "Apply"
-             }), (0, ps.jsx)(Ck.H, {
-               className: "ReplayViewerCompactButton",
-               onClick: ns,
-               children: "Delete"
-             })]
-           })]
-         })
-       })),
-       xO = (0, os.memo)((function(ss) {
-         var Cs, ts, ks;
-         let {
- ... (68 more removed lines; see GitHub link above)
+               children: [(0, pb.jsx)(Nb.b, {
+                 name: "xmark"
+               }), Sb("Remove schematic")]
+             }), (0, pb.jsxs)(lb.ab, {
```

#### 299. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16943` → after: `L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7296) · [Before (L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16943)

```diff
-                 fs()
+                 (0, XY.g)(rb.current)
```

#### 300. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16945-L16947` → after: `L7298-L7300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7298-L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7298-L7300) · [Before (L16945-L16947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16945-L16947)

```diff
-               children: (0, ps.jsx)("span", {
-                 children: " Clear range "
-               })
+               children: [(0, pb.jsx)(Nb.b, {
+                 name: "upload"
+               }), Sb("Upload schematic")]
```

#### 301. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L16950-L17030` → after: `L7303-L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7303-L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7303-L7315) · [Before (L16950-L17030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L16950-L17030)

```diff
-         })
-       }));
-     var DO = ts(4910);
- 
-     function qO(ss) {
-       ss.stopPropagation()
-     }
- 
-     function fO(ss) {
-       let {
-         cluster: Cs,
-         zM: ts,
-         onSeek: ks
-       } = ss;
-       const [os] = Cs.markers, Es = Cs.markers.length, Ps = Cs.markers.every((ss => ss.tone === os.tone));
-       return (0, ps.jsx)(Ls.g, {
- ... (65 more removed lines; see GitHub link above)
+         }
+ 
+         function Ir(bb) {
+           const Lb = Math.floor(bb / 3600),
+             Qb = Math.floor(bb % 3600 / 60),
+             Yb = String(bb % 60).padStart(2, "0");
+           return Lb > 0 ? `${Lb}:${String(Qb).padStart(2,"0")}:${Yb}` : `${Qb}:${Yb}`
+         }
+ 
+         function Er(bb, Lb, Qb) {
+           return null === Qb ? function(bb, Lb) {
+             return 1 === Lb ? bb("studio:heatmapPositionCountOne") : bb("studio:heatmapPositionCount", {
+               count: (0, fb.N)(Lb)
```

#### 302. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17032-L17062` → after: `L7317-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7317-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7317-L7319) · [Before (L17032-L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17032-L17062)

```diff
-           }
-           return Es.flatMap((ss => {
-             const ks = ss.markers.filter((ss => ss.kD >= Cs)),
-               os = 0 === ks.length ? -1 : yP(ks[0].kD, Cs, ts);
-             return os >= 0 && os <= 100 ? [{
-               left: os,
-               markers: ks
-             }] : []
-           }))
-         }(Cs.markers, ts, ks, zs.track, zs.marker) : []), [Cs.markers, ks, ts, zs]);
-         return (0, ps.jsx)("div", {
-           ref: Os,
-           className: "ReplayTimelineMoments",
-           children: xs.map((ss => (0, ps.jsx)(fO, {
-             cluster: ss,
-             zM: Es,
- ... (15 more removed lines; see GitHub link above)
+           }(bb, Lb) : function(bb, Lb) {
+             return 1 === Lb ? bb("studio:heatmapEventCountOne") : bb("studio:heatmapEventCount", {
+               count: (0, fb.N)(Lb)
```

#### 303. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17064-L17207` → after: `L7321-L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7321-L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7321-L7341) · [Before (L17064-L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17064-L17207)

```diff
-           }, {
-             value: "all",
-             label: "All"
-           }],
-           value: Cs.scope,
-           onChange: Cs.onScopeChange,
-           ariaLabel: "Moments shown",
-           keepsFocus: !0
-         })
-       })),
-       MO = (0, os.memo)((function(ss) {
-         var Cs, ts;
-         let {
-           maxTick: ks,
-           displayTick: Es,
-           zM: Os,
- ... (128 more removed lines; see GitHub link above)
+           }(bb, Lb)
+         }
+ 
+         function Or(bb) {
+           return String(Number(bb.toPrecision(2)))
+         }
+ 
+         function Br(bb, Lb) {
+           return (Qb, Yb, Vb) => {
+             var Hb, Sb;
+             if (null === Lb) return bb("studio:heatmapEventColumnReadout", {
+               x: Qb,
+               z: Yb,
+               count: (0, fb.N)(Vb)
+             });
+             const rb = null !== (Hb = null === (Sb = Lb.values[Qb]) || void 0 === Sb ? void 0 : Sb[Yb]) && void 0 !== Hb ? Hb : 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17209-L17235` → after: `L7343-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7343-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7343-L7361) · [Before (L17209-L17235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17209-L17235)

```diff
-           }), [EC, qs, Ds]),
-           DC = (0, os.useCallback)(((ss, Cs) => ts => {
-             0 === ts.button && (ts.stopPropagation(), rs(null), EC(), qs(), Bs.current = {
-               fromTick: ss,
-               startX: ts.clientX,
-               startY: ts.clientY,
-               didDrag: !1,
-               track: Cs
-             }, Ws({
-               fromTick: ss,
-               previewTick: ss,
-               track: Cs
-             }), ts.currentTarget.setPointerCapture(ts.pointerId))
-           }), [EC, qs]),
-           qC = (0, os.useCallback)((ss => {
-             if (!ys) return;
- ... (11 more removed lines; see GitHub link above)
+           }
+         }
+ 
+         function hr(bb, Lb) {
+           return (Qb, Yb, Vb, Hb) => {
+             var Sb, rb, mb;
+             if (null === Lb) return bb("studio:heatmapEventBlockReadout", {
+               x: Qb,
+               y: Yb,
+               z: Vb,
+               count: (0, fb.N)(Hb)
+             });
+             const Ab = null !== (Sb = null === (rb = Lb.frequencies[Qb]) || void 0 === rb || null === (mb = rb[Yb]) || void 0 === mb ? void 0 : mb[Vb]) && void 0 !== Sb ? Sb : 0;
+             return bb("studio:heatmapEventBlockReadoutWithPlayers", {
+               x: Qb,
+               y: Yb,
+ ... (3 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17237-L17272` → after: `L7363-L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7363-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7363-L7374) · [Before (L17237-L17272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17237-L17272)

```diff
-           }), [ys, PC, OC]),
-           fC = (0, os.useCallback)((ss => {
-             if (!ys) return;
-             ss.stopPropagation();
-             const Cs = Bs.current,
-               ts = "detail" === ys.track ? PC(ss.clientX) : OC(ss.clientX);
-             Cs && !Cs.didDrag ? xC(Cs.fromTick, ss.currentTarget) : ts !== ys.fromTick && Hs(ys.fromTick, ts), Ws(null), Bs.current = null, ss.currentTarget.releasePointerCapture(ss.pointerId)
-           }), [ys, Hs, xC, PC, OC]),
-           HC = (0, os.useCallback)((ss => {
-             if (0 !== ss.button) return;
-             rs(null), qs();
-             const Cs = PC(ss.clientX);
-             bs.current = {
-               pointerId: ss.pointerId,
-               startX: ss.clientX,
-               startY: ss.clientY,
- ... (20 more removed lines; see GitHub link above)
+           }
+         }
+ 
+         function tr(bb, Lb, Qb) {
+           return (Yb, Vb, Hb) => {
+             var Sb, rb, mb, Ab;
+             return bb("studio:heatmapPerPositionColumnReadout", {
+               x: Yb,
+               z: Vb,
+               share: Or(Hb),
+               count: (0, fb.N)(null !== (Sb = null === (rb = Lb.values[Yb]) || void 0 === rb ? void 0 : rb[Vb]) && void 0 !== Sb ? Sb : 0),
+               players: (0, fb.N)(null !== (mb = null === (Ab = Qb.values[Yb]) || void 0 === Ab ? void 0 : Ab[Vb]) && void 0 !== mb ? mb : 0)
```

#### 306. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17274-L17296` → after: `L7376-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7376-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7376-L7388) · [Before (L17274-L17296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17274-L17296)

```diff
-           }), [PC]),
-           MC = (0, os.useCallback)((ss => {
-             const Cs = bs.current;
-             if (!Cs || Cs.pointerId !== ss.pointerId) return;
-             if (bs.current = null, ss.currentTarget.releasePointerCapture(ss.pointerId), !Cs.didSelect) return EC(), void tC(Cs.startTick, !0);
-             const ts = PC(ss.clientX),
-               ks = Math.min(Cs.startTick, ts),
-               os = Math.max(Cs.startTick, ts),
-               Es = {
-                 startTick: ks,
-                 endTick: os
-               };
-             Qs(Es);
-             const Ps = ls.current;
-             if (!Ps) return;
-             const Os = Ps.getBoundingClientRect(),
- ... (7 more removed lines; see GitHub link above)
+           }
+         }
+ 
+         function Cr(bb, Lb, Qb) {
+           return (Yb, Vb, Hb, Sb) => {
+             var rb, mb, Ab, Fb, wb, Xb;
+             return bb("studio:heatmapPerPositionBlockReadout", {
+               x: Yb,
+               y: Vb,
+               z: Hb,
+               share: Or(Sb),
+               count: (0, fb.N)(null !== (rb = null === (mb = Lb.frequencies[Yb]) || void 0 === mb || null === (Ab = mb[Vb]) || void 0 === Ab ? void 0 : Ab[Hb]) && void 0 !== rb ? rb : 0),
+               players: (0, fb.N)(null !== (Fb = null === (wb = Qb.frequencies[Yb]) || void 0 === wb || null === (Xb = wb[Vb]) || void 0 === Xb ? void 0 : Xb[Hb]) && void 0 !== Fb ? Fb : 0)
```

#### 307. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17367-L17407` → after: `L7391-L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7391-L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7391-L7416) · [Before (L17367-L17407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17367-L17407)

```diff
-         }), [ks, vs, ms, Ns, ns]);
-         const FC = yP(es, Ns, ms),
-           BC = JP(es, ks),
-           bC = JP(Ns, ks),
-           cC = ks > 0 ? JP(ms, ks) : 100,
-           KC = null !== hs,
-           RC = null !== (Cs = null === hs || void 0 === hs ? void 0 : hs.inTick) && void 0 !== Cs ? Cs : 0,
-           LC = null !== (ts = null === hs || void 0 === hs ? void 0 : hs.outTick) && void 0 !== ts ? ts : ks,
-           gC = JP(RC, ks),
-           UC = Math.max(JP(LC, ks) - gC, 0),
-           yC = yP(Math.max(RC, Ns), Ns, ms),
-           WC = yP(Math.min(LC, ms), Ns, ms),
-           iC = Math.max(WC - yC, 0),
-           rC = KC && LC >= Ns && RC <= ms,
-           ZC = yP(RC, Ns, ms),
-           QC = yP(LC, Ns, ms),
- ... (25 more removed lines; see GitHub link above)
+         }
+ 
+         function qr(bb, Lb) {
+           return null !== Lb && void 0 !== Lb ? Lb : bb("Positions per Block")
+         }
+ 
+         function ur(bb, Lb, Qb, Yb, Vb) {
+           return bb("studio:heatmapTimeSliderText", {
+             time: Ir(Lb * Qb),
+             count: Er(bb, Yb, Vb)
+           })
+         }
+ 
+         function cr(bb) {
+           let {
+             title: Lb,
+ ... (10 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17409-L17482` → after: `L7418-L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7418-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7418-L7424) · [Before (L17409-L17482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17409-L17482)

```diff
-                 left: `${os}%`
-               },
-               onPointerDown: DC(ts, Cs),
-               onPointerMove: qC,
-               onPointerUp: fC,
-               onPointerCancel: fC,
-               "aria-label": `Camera keyframe at tick ${ts}`
-             }, `cam-${Cs}-${ts}`)
-           }), [DC, is, fC, ys, ks, qC, ms, Ns]),
-           Et = (0, os.useCallback)((ss => ys && ss === ys.previewTick ? ys.fromTick : ss), [ys]);
-         return ks <= 0 ? null : (0, ps.jsxs)("div", {
-           className: "ReplayTimeline",
-           children: [is && hC && (0, OE.createPortal)((0, ps.jsx)(pO, {
-             keyframe: hC,
-             anchor: is,
-             hasOutgoingSegment: pC,
- ... (58 more removed lines; see GitHub link above)
+                 background: (0, cS.q)()
+               }
+             }), null !== Qb && Qb.max > 0 && (0, pb.jsx)("div", {
+               className: "StudioHeatmapLegendTicks",
+               children: Lr(Qb, Yb).map((bb => {
+                 const Lb = 100 * bb.position + "%";
+                 return (0, pb.jsx)("span", {
```

#### 309. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17484` → after: `L7426-L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7426-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7426-L7427) · [Before (L17484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17484)

```diff
-                     left: `${dC}%`
+                     left: Lb,
+                     transform: `translateX(-${Lb})`
```

#### 310. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17486-L17595` → after: `L7429-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7429-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7429-L7431) · [Before (L17486-L17595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17486-L17595)

```diff
-                   "aria-hidden": !0
-                 })]
-               }), zC.map((ss => ot(ss, "overview", Et(ss)))), (0, ps.jsx)("div", {
-                 className: "ReplayTimelineViewport",
-                 style: {
-                   left: `${bC}%`,
-                   width: `${Math.max(cC-bC,.5)}%`
-                 }
-               }), (0, ps.jsx)("button", {
-                 type: "button",
-                 className: Ps()("ReplayTimelinePlayhead Overview", {
-                   Scrubbing: null !== Rs
-                 }),
-                 style: {
-                   left: `${BC}%`
-                 },
- ... (94 more removed lines; see GitHub link above)
+                   children: "perPosition" === Yb ? Or(bb.count) : (0, fb.N)(bb.count)
+                 }, bb.count)
+               }))
```

#### 311. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L17625-L18534` → after: `L7434-L7437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7434-L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7434-L7437) · [Before (L17625-L18534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L17625-L18534)

```diff
-         }), [Cs]),
-         xs = (0, os.useCallback)((ss => {
-           ts.current && (ts.current = !1, Os(!1), ks.current = null, ss.currentTarget.releasePointerCapture(ss.pointerId))
-         }), []);
-       return Cs ? (0, ps.jsx)("div", {
-         className: Ps()("ReplayViewerCameraDragSurface", {
-           Dragging: Es
-         }),
-         onPointerDown: zs,
-         onPointerMove: hs,
-         onPointerUp: xs,
-         onPointerCancel: xs,
-         "aria-hidden": !0
-       }) : null
-     }));
-     var AO = ts(40079),
- ... (894 more removed lines; see GitHub link above)
+         }
+ 
+         function yr() {
+           const {
```

#### 312. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18537-L18685` → after: `L7440-L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7440-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7440-L7441) · [Before (L18537-L18685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18537-L18685)

```diff
-         return ss ? (0, ps.jsx)("div", {
-           className: "SpectatorBannerLayer",
-           "data-spectator-view": eO(ss),
-           children: (0, ps.jsx)("div", {
-             className: "SpectatorRibbon",
-             children: (0, ps.jsxs)("div", {
-               className: "SpectatorRibbonTitle FullyFancyText",
-               children: [(0, ps.jsx)(gs.c, {
-                 name: "eye"
-               }), Cs("sessionBasedGame:spectatingTitle")]
-             })
-           })
-         }) : null
-       })),
-       mO = (0, os.memo)((function() {
-         const ss = (0, Ss.i)("_spectatorHud");
- ... (133 more removed lines; see GitHub link above)
+           return (0, pb.jsxs)("div", {
+             className: "StudioHeatmapLegendKey StudioHeatmapPlayersKey",
```

#### 313. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18687-L18692` → after: `L7443-L7449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7443-L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7443-L7449) · [Before (L18687-L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18687-L18692)

```diff
-               className: "SpectatorButtonLabel",
-               children: ts
-             }), (0, ps.jsx)(kP.e, {
-               className: "SpectatorButtonKey",
-               keyCode: Cs.keycode,
-               padHidesKey: !0
+               className: "StudioHeatmapLegendTitle",
+               children: bb("Where players were")
+             }), (0, pb.jsx)("div", {
+               className: "StudioHeatmapLegendGradient",
+               style: {
+                 background: (0, cS.i)()
+               }
```

#### 314. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18694-L18706` → after: `L7451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7451) · [Before (L18694-L18706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18694-L18706)

```diff
-           })]
-         })
-       })
-     }
-     var oz = ts(3829),
-       Ez = ts(857);
-     const Pz = {
-       frame: ss => {
-         const Cs = requestAnimationFrame((() => {
-           ss()
-         }));
-         return () => {
-           cancelAnimationFrame(Cs)
+           })
```

#### 315. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18708-L18712` → after: `L7453-L7468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7453-L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7453-L7468) · [Before (L18708-L18712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18708-L18712)

```diff
-       },
-       afterFrame: ss => {
-         const Cs = setTimeout(ss, 0);
-         return () => {
-           clearTimeout(Cs)
+ 
+         function Wr() {
+           const {
+             t: bb
+           } = (0, Gb.F)();
+           return (0, pb.jsxs)("div", {
+             className: "StudioHeatmapLegend SmallTextLight",
+             children: [(0, pb.jsx)(cr, {
+               title: qr(bb, null),
+               scale: null
+             }), (0, pb.jsx)(qb.c, {
+               className: "StudioHeatmapLegendInfo",
+               hoverInfo: bb("Each map is coloured against its own busiest block. Click a map to see it larger."),
+               placement: "top"
+             })]
+           })
```

#### 316. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18714-L18751` → after: `L7470-L7475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7470-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7470-L7475) · [Before (L18714-L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18714-L18751)

```diff
-       }
-     };
-     class Oz {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ez.d,
-           Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pz,
-           ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.idle = ss, this.frames = Cs, this.onHiddenMount = ts, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.shown = !1
-       }
-       request(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.shown ? (ss(), () => {}) : (Cs ? this.waiting.unshift(ss) : this.waiting.push(ss), this.schedule(), () => {
-           const Cs = this.waiting.indexOf(ss);
-           Cs >= 0 && (this.waiting.splice(Cs, 1), this.settle())
-         })
-       }
- ... (22 more removed lines; see GitHub link above)
+         const Dr = 48,
+           Ur = [10, 20, 30, 60, 120, 300, 600, 900, 1800, 3600];
+ 
+         function Zr(bb, Lb, Qb) {
+           const Yb = null !== bb && void 0 !== bb ? bb : Lb > 0 ? -1 : Qb + 1;
+           return Math.min(Qb, Math.max(0, Yb + Lb))
```

#### 317. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18753-L18819` → after: `L7477-L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7477-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7477-L7514) · [Before (L18753-L18819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18753-L18819)

```diff
-       }
-       settle() {
-         0 === this.waiting.length && this.stop()
-       }
-       stop() {
-         var ss, Cs, ts;
-         null === (ss = this.cancelIdle) || void 0 === ss || ss.call(this), this.cancelIdle = null, null === (Cs = this.cancelFrame) || void 0 === Cs || Cs.call(this), this.cancelFrame = null, null === (ts = this.cancelAfterFrame) || void 0 === ts || ts.call(this), this.cancelAfte … [truncated]
-       }
-     }
-     const zz = (0, os.createContext)(null);
- 
-     function hz(ss) {
-       let {
-         children: Cs,
-         first: ts = !1
-       } = ss;
- ... (51 more removed lines; see GitHub link above)
+ 
+         function nr(bb) {
+           var Lb, Qb;
+           let {
+             timeline: Vb,
+             eventName: Hb,
+             pickedInterval: rb,
+             onPick: fb
+           } = bb;
+           const {
+             t: mb
+           } = (0, Gb.F)(), Ab = (0, Yb.useRef)(null), Fb = (0, Sr.c)(Ab), wb = (0, Yb.useRef)(!1), {
+             intervalSeconds: Xb,
+             lastInterval: Tb
+           } = Vb, kb = Tb + 1, ib = kb * Xb, ab = (0, Yb.useMemo)((() => function(bb) {
+             const Lb = [];
+ ... (22 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18821-L18826` → after: `L7516-L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7516-L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7516-L7524) · [Before (L18821-L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18821-L18826)

```diff
-             }), [ss])
-           }(), (0, os.useLayoutEffect)((() => xs.whenShown((() => {
-             var ss;
-             null === (ss = Ds.current) || void 0 === ss || ss.classList.remove("PreMounted")
-           }))), [xs]), (0, ps.jsxs)(ps.Fragment, {
-             children: [(0, ps.jsxs)("div", {
+             },
+             onPointerUp: () => {
+               wb.current = !1
+             },
+             onPointerCancel: () => {
+               wb.current = !1
+             },
+             children: (0, pb.jsxs)("div", {
+               className: "StudioHeatmapTimeAxisTrack",
```

#### 319. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18828-L18868` → after: `L7526-L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7526-L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7526-L7545) · [Before (L18828-L18868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18828-L18868)

```diff
-               className: Ps()("InGameUi", {
-                 PreMounted: !xs.shown,
-                 Hidden: ss,
-                 HiddenByCamera: Cs,
-                 HiddenByPostMatch: ts,
-                 ChatFoldedByPostMatch: ks,
-                 HiddenByWorldPanel: null !== Es,
-                 WorldPanelTouchControl: "touchControls" === Es
-               }),
-               ...hs,
-               children: [(0, ps.jsxs)(hz, {
-                 children: [(0, ps.jsx)(mO, {}), (0, ps.jsx)(to.b, {}), (0, ps.jsx)(Oo, {})]
-               }), (0, ps.jsx)(Ts.m, {
-                 children: (0, ps.jsx)(zo, {})
-               }), (0, ps.jsxs)(hz, {
-                 children: [(0, ps.jsx)(eE, {}), (0, ps.jsx)(EP, {}), Os && (0, ps.jsx)(OP, {})]
- ... (25 more removed lines; see GitHub link above)
+               children: [(0, pb.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLine"
+               }), (0, pb.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisPicked",
+                 style: null === rb ? {
+                   left: "0%",
+                   right: "0%"
+                 } : {
+                   left: rb / kb * 100 + "%",
+                   right: 100 * (1 - (rb + 1) / kb) + "%"
+                 }
+               }), zb.map((bb => (0, pb.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLabel SmallTextLight",
+                 style: {
+                   left: bb / ib * 100 + "%"
+                 },
+ ... (4 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18870-L18903` → after: `L7547-L7766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7547-L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7547-L7766) · [Before (L18870-L18903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18870-L18903)

```diff
-                 "data-camera-keeper-host": "",
-                 children: [(0, ps.jsxs)("div", {
-                   className: yo.f,
-                   "data-holds-camera-keeper": "",
-                   children: [(0, ps.jsxs)("div", {
-                     className: "TopRightElementsLeft",
-                     "data-holds-camera-keeper": "",
-                     children: [(0, ps.jsx)(hz, {
-                       children: (0, ps.jsx)(UE.c, {})
-                     }), (0, ps.jsxs)(hz, {
-                       children: [(0, ps.jsx)(Us, {}), (0, ps.jsx)(Io.b, {})]
-                     }), Ot.featureFlags.useSocialFeatures && (0, ps.jsx)(Ts.m, {
-                       children: (0, ps.jsx)(Yo.d, {
-                         placement: "inGame"
-                       })
-                     }), Ot.featureFlags.useSocialFeatures && (0, ps.jsx)(Ts.m, {
- ... (18 more removed lines; see GitHub link above)
+                 style: {
+                   left: 100 * Pb + "%"
+                 },
+                 role: "slider",
+                 tabIndex: 0,
+                 "aria-label": mb("Time into the game"),
+                 "aria-valuemin": 0,
+                 "aria-valuemax": Tb * Xb,
+                 "aria-valuenow": null === rb ? void 0 : rb * Xb,
+                 "aria-valuetext": null === rb ? mb("Whole game") : ur(mb, rb, Xb, lb, Hb),
+                 onKeyDown: bb => {
+                   const Lb = {
+                     ArrowRight: Zr(rb, 1, Tb),
+                     ArrowUp: Zr(rb, 1, Tb),
+                     ArrowLeft: Zr(rb, -1, Tb),
+                     ArrowDown: Zr(rb, -1, Tb),
+ ... (204 more added lines; see GitHub link above)
```

#### 321. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18911` → after: `L7786-L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7786-L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7786-L7806) · [Before (L18911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18911)

```diff
-                   children: (0, ps.jsx)(QO, {})
+                   heatmap: nb,
+                   scale: vb,
+                   fullyOpaqueFrom: ib,
+                   bounds: ub,
+                   fitBounds: bL,
+                   schematic: sb,
+                   controls: QL,
+                   onStepTime: bb => {
+                     null !== jb && Fb(Zr(Ab, bb, jb.lastInterval))
+                   },
+                   onShowAllTime: Ob,
+                   onTogglePlaying: Eb,
+                   getReadout: null === Hb ? null : Wb ? Cr(Kb, yb, Ub) : hr(Kb, null === Ab ? ob : null)
+                 })
+               }), 0 === LL && (0, pb.jsx)("span", {
+                 className: "StudioHeatmapMapNote SmallTextLight",
+ ... (5 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18914-L18917` → after: `L7809-L7857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7809-L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7809-L7857) · [Before (L18914-L18917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18914-L18917)

```diff
-                 className: "BottomCentre",
-                 "data-holds-camera-keeper": Os ? "" : void 0,
-                 children: [(0, ps.jsxs)(Ts.m, {
-                   children: [(0, ps.jsx)(Xs.f, {}), (0, ps.jsx)(cs, {})]
+                 className: "StudioHeatmapExpandedKey SmallTextLight",
+                 style: wb ? void 0 : {
+                   left: `calc(${ar}px + 0.5rem)`
+                 },
+                 children: [(0, pb.jsx)(cr, {
+                   title: qr(Kb, Hb),
+                   scale: vb,
+                   kind: null === Hb ? "positions" : Wb ? "perPosition" : "events"
+                 }), null !== ob && !wb && (0, pb.jsx)(yr, {}), (0, pb.jsxs)("label", {
+                   className: "StudioHeatmapFadeSlider",
+                   children: [(0, pb.jsx)("span", {
+                     children: Kb("Fade quiet blocks")
+                   }), (0, pb.jsx)("input", {
+                     type: "range",
+                     min: 0,
+                     max: cS.O,
+ ... (33 more added lines; see GitHub link above)
```

#### 323. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18919-L18935` → after: `L7859-L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7859-L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7859-L7867) · [Before (L18919-L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18919-L18935)

```diff
-                   children: (0, ps.jsx)(fz, {})
-                 }), (0, ps.jsxs)("div", {
-                   className: "BottomElements",
-                   "data-holds-camera-keeper": Os ? "" : void 0,
-                   children: [(0, ps.jsx)("div", {
-                     className: Ps()("BottomLeftElements", {
-                       Touch: Os
-                     }),
-                     children: (0, ps.jsxs)(hz, {
-                       children: [(0, ps.jsx)(SE, {}), !Os && (0, ps.jsx)(oz.d, {})]
-                     })
-                   }), (0, ps.jsx)(hz, {
-                     children: (0, ps.jsx)(wz, {})
-                   }), (0, ps.jsx)(hz, {
-                     children: (0, ps.jsx)(Ko, {
-                       isTouchScreen: Os
- ... (1 more removed lines; see GitHub link above)
+                   timeline: jb,
+                   eventName: Hb,
+                   pickedInterval: Ab,
+                   onPick: Fb
+                 }), (0, pb.jsxs)("span", {
+                   className: "StudioHeatmapExpandedTime SmallTextLight",
+                   children: [null === Ab ? Kb("Whole game") : (HL = Ab, SL = jb.intervalSeconds, `${Ir(HL*SL)}\u2013${Ir((HL+1)*SL)}`), null !== Ab && (0, pb.jsx)("span", {
+                     className: "StudioHeatmapExpandedTimeCount",
+                     children: Er(Kb, LL, Hb)
```

#### 324. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18938-L18944` → after: `L7873-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7873-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7873-L7875) · [Before (L18938-L18944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18938-L18944)

```diff
-               }), (0, ps.jsx)("div", {
-                 className: "MiddleLeft"
-               }), Os && (0, ps.jsx)(hz, {
-                 children: (0, ps.jsx)(Mt, {})
-               }), (0, ps.jsx)("div", {
-                 className: "CameraFadeHost",
-                 ref: RC.m
+               }), null === jb && (0, pb.jsxs)("span", {
+                 className: "StudioHeatmapExpandedTimelineStatus SmallTextLight",
+                 children: ["loading" === rb.status && Kb("Loading times into the game..."), "error" === rb.status && Kb("Times into the game are unavailable right now."), "loaded" === rb.status && Kb("No times into the game were recorded.")]
```

#### 325. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L18946-L19030` → after: `L7877-L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7877-L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7877-L7885) · [Before (L18946-L19030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L18946-L19030)

```diff
-             }), (0, ps.jsx)(Ts.m, {
-               children: (0, ps.jsx)(lP.e, {})
-             }), (0, ps.jsx)(Ts.m, {
-               children: (0, ps.jsx)(TP, {})
-             }), (0, ps.jsx)(hz, {
-               first: !0,
-               children: (0, ps.jsx)(uE.d, {})
-             }), (0, ps.jsx)(Ts.m, {
-               children: (0, ps.jsx)(qz, {})
-             })]
-           })
-       }));
- 
-     function qz() {
-       return (0, os.useEffect)((() => {
-         const ss = setTimeout((() => {
- ... (69 more removed lines; see GitHub link above)
+             }), eb]
+           });
+           var HL, SL
+         }
+ 
+         function Lf(bb, Lb, Qb) {
+           var Yb, Vb, Hb, Sb;
+           const rb = {
+               ...null === bb || void 0 === bb ? void 0 : bb.heatmapsByInterval
```

#### 326. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19032-L19040` → after: `L7887-L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7887-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7887-L7900) · [Before (L19032-L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19032-L19040)

```diff
-             xs = new ResizeObserver((() => {
-               const {
-                 width: ss,
-                 height: Cs
-               } = ks.getBoundingClientRect();
-               ss === Es && Cs === Ps || ps()
-             }));
-           return xs.observe(ks), window.addEventListener("resize", ps), () => {
-             xs.disconnect(), window.removeEventListener("resize", ps), cancelAnimationFrame(hs), os.style.removeProperty("zoom")
+             fb = {
+               ...null === bb || void 0 === bb ? void 0 : bb.allHeightsGrids
+             };
+           let mb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.lastInterval) && void 0 !== Yb ? Yb : -1,
+             Ab = null !== (Vb = null === bb || void 0 === bb ? void 0 : bb.area) && void 0 !== Vb ? Vb : null,
+             Fb = null !== (Hb = null === bb || void 0 === bb ? void 0 : bb.uQ) && void 0 !== Hb ? Hb : 1 / 0,
+             wb = null !== (Sb = null === bb || void 0 === bb ? void 0 : bb.cQ) && void 0 !== Sb ? Sb : -1 / 0;
+           for (const [Xb, Gb] of Object.entries(Lb)) {
+             if (Gb.totalCount <= 0) continue;
+             const bb = Number(Xb),
+               Lb = (0, cS.P)(Gb);
+             rb[bb] = Gb, fb[bb] = Lb, mb = Math.max(mb, bb);
+             const Qb = ZS(Gb);
+             Ab = null === Ab ? Qb : nS(Ab, Qb), Fb = Math.min(Fb, Gb.min[1]), wb = Math.max(wb, Gb.max[1])
```

#### 327. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19042-L19106` → after: `L7902-L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7902-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7902-L7909) · [Before (L19042-L19106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19042-L19106)

```diff
-         }), [ss, Cs, ts, ks])
-       }(Ps, Os, ks, Cs.content), (0, gt.g)(Es && Cs.hasText, Os, Cs.content), (0, ps.jsx)("div", {
-         ref: Ps,
-         className: "MiddleTextFit",
-         children: (0, ps.jsx)(AP, {
-           ref: Os,
-           text: Cs,
-           className: ts
-         })
-       })
-     }
-     const wz = (0, os.memo)((function() {
-         const ss = (0, zs.g)("aimingOverlay", "none");
-         (0, Gs.b)();
-         const Cs = (0, Ss.i)("useInventory"),
-           ts = (0, os.useRef)(null);
- ... (49 more removed lines; see GitHub link above)
+           return null === Ab ? null : {
+             intervalSeconds: Qb,
+             lastInterval: mb,
+             heatmapsByInterval: rb,
+             allHeightsGrids: fb,
+             area: Ab,
+             uQ: Fb,
+             cQ: wb
```

#### 328. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19108-L19353` → after: `L7911-L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7911-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7911-L7940) · [Before (L19108-L19353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19108-L19353)

```diff
-         }), []), Jo(as), (0, ps.jsxs)(ps.Fragment, {
-           children: [(0, ps.jsxs)("div", {
-             className: Ps()(yo.e, {
-               Touchscreen: Os
-             }),
-             ref: as,
-             children: [(0, ps.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, ps.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: ss => {
-                   ss.stopPropagation(), ss.preventDefault()
-                 },
-                 onClick: () => {
-                   As.c.set({
-                     openEverythingMenuName: Vo.l.SETTINGS
- ... (230 more removed lines; see GitHub link above)
+         }
+ 
+         function Qf(bb, Lb, Qb, Yb) {
+           const Vb = function(bb, Lb) {
+             return Lf(null, bb, Lb)
+           }(bb, Lb);
+           if (null === Qb) return Vb;
+           if (null === Vb) return {
+             ...Qb,
+             heatmapsByInterval: {},
+             allHeightsGrids: {}
+           };
+           const Hb = Math.max(Vb.lastInterval, Qb.lastInterval);
+           return {
+             ...Vb,
+             lastInterval: null === Yb ? Hb : Math.min(Hb, Yb - 1),
+ ... (14 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19355-L19372` → after: `L7942-L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7942-L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L7942-L8017) · [Before (L19355-L19372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19355-L19372)

```diff
-           return null !== (Cs = ss.items[zs]) && void 0 !== Cs ? Cs : null
-         })),
-         qs = (0, Xs.d)("hotbar", (ss => ss.ammo)),
-         [fs, Ts] = (0, ks.useState)(!1),
-         Ms = (0, ks.useRef)(null),
-         [ns, vs] = (0, ks.useState)(null),
-         [ls, Vs] = (0, ks.useState)(null),
-         Gs = (0, Os.i)("maxAuraLevel"),
-         as = (0, hs.c)(),
-         Fs = (0, os.e)(),
-         Bs = (0, ks.useCallback)((() => {
-           if (clearTimeout(Ms.current), xs) {
-             var ss, Cs, ts, ks;
-             const Os = xs.displayName,
-               zs = [],
-               hs = Array.isArray(Os) ? Os : [Os],
- ... (2 more removed lines; see GitHub link above)
+           let {
+             game: Vb,
+             statRequest: Hb,
+             onStatRequestApplied: rb
+           } = bb;
+           const {
+             t: fb
+           } = (0, Gb.F)(), {
+             userContext: mb,
+             isUserContextUpdating: Ab
+           } = (0, Tb.e)(), [Fb, wb] = (0, Yb.useState)(null), [Xb, kb] = (0, Yb.useState)(null), ib = vQ((() => Cb.b.getGamePlayerHeatmap(mb, Vb.gameAnalyticsId).then((bb => bb.heatmapsByCategory))), [mb, Vb.gameAnalyticsId], !Ab, "Failed to load player heatmaps"), ab = vQ((() => … [truncated]
+             gameCategoryId: Fb,
+             response: bb
+           })))), [mb, Vb.gameAnalyticsId, Fb], null !== Fb && !Ab, "Failed to load event heatmaps"), lb = "loaded" === ab.status && null !== ab.data && ab.data.gameCategoryId === Fb ? ab.data.response : null, {
+             timelineState: Nb,
+             progress: sb,
+ ... (60 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19374-L19376` → after: `L8019-L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8019-L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8019-L8056) · [Before (L19374-L19376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19374-L19376)

```diff
-             for (const ss of hs) ss.str ? zs.push(ss) : zs.push({
-               str: ss,
-               style: Ds
+               const {
+                 progress: bb,
+                 loadedUntil: Qb
+               } = Hb;
+               return null !== Hb.timeline ? {
+                 timelineState: {
+                   status: "loaded",
+                   data: Hb.timeline
+                 },
+                 progress: bb,
+                 loadedUntil: Qb
+               } : "loading" === bb ? {
+                 timelineState: {
+                   status: "loading"
+                 },
+                 progress: bb,
+ ... (22 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19378-L19384` → after: `L8058-L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8058-L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8058-L8063) · [Before (L19378-L19384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19378-L19384)

```diff
-             if (null !== (Cs = xs.attributes.customAttributes) && void 0 !== Cs && Cs.enchantments) {
-               zs.push(" ");
-               const ss = Object.entries(xs.attributes.customAttributes.enchantments).sort(((ss, Cs) => Cs[1] - ss[1])),
-                 Cs = xs.attributes.customAttributes.enchantmentData;
-               for (const [ts, ks] of ss) {
-                 var os, Es;
-                 const ss = null !== (os = null === Cs || void 0 === Cs || null === (Es = Cs[ts]) || void 0 === Es ? void 0 : Es.icon) && void 0 !== os ? os : `${ts} Enchantment`;
+             return Lb.sort(((bb, Lb) => bb.gameCategoryId.localeCompare(Lb.gameCategoryId)))
+           }(ib.data) : []), [ib]), gb = (0, Yb.useMemo)((() => {
+             var bb;
+             return function(bb, Lb) {
+               const Qb = new Map;
+               for (const Vb of bb) {
```

#### 332. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19386-L19398` → after: `L8065-L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8065-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8065-L8066) · [Before (L19386-L19398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19386-L19398)

```diff
-                 if (ks < 4)
-                   for (let Cs = 0; Cs < ks; Cs++) zs.push({
-                     icon: ss,
-                     style: {
-                       fontSize: "1.5em"
-                     }
-                   });
-                 else zs.push({
-                   icon: ss,
-                   style: {
-                     fontSize: "1.5em"
-                   }
-                 }), zs.push(null !== (Ps = (0, ps.T)(ks)) && void 0 !== Ps ? Ps : ks.toString())
+                 const bb = null !== (Yb = Qb.get(Vb.eventType)) && void 0 !== Yb ? Yb : [];
+                 bb.push(Vb), Qb.set(Vb.eventType, bb)
```

#### 333. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19401-L19626` → after: `L8108-L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8108-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8108-L8120) · [Before (L19401-L19626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19401-L19626)

```diff
-             vs(zs), Vs(null !== (ts = null === (ks = xs.attributes.customAttributes) || void 0 === ks ? void 0 : ks.enchantmentTier) && void 0 !== ts ? ts : null)
-           } else vs(null), Vs(null);
-           Ts(!0), Fs();
-           const Os = null === xs || void 0 === xs ? void 0 : xs.attributes.customAttributes;
-           void 0 === (null === Os || void 0 === Os ? void 0 : Os.shotsLeft) && (Ms.current = setTimeout((() => {
-             Ts(!1)
-           }), 2e3))
-         }), [null === xs || void 0 === xs ? void 0 : xs.name, zs, null === xs || void 0 === xs ? void 0 : xs.instance, null === xs || void 0 === xs ? void 0 : xs.displayName]);
-       (0, ks.useEffect)((() => (Bs(), () => {
-         clearTimeout(Ms.current), Ts(!1)
-       })), [null === xs || void 0 === xs ? void 0 : xs.name, zs, null === xs || void 0 === xs ? void 0 : xs.instance, Bs]);
-       const bs = null === xs || void 0 === xs || null === (Cs = xs.attributes.customAttributes) || void 0 === Cs ? void 0 : Cs.shotsLeft,
-         cs = void 0 === bs ? null : (0, us.jsx)("div", {
-           className: "SelectedItemShotsLeft",
-           children: `${bs}|${xs.requiresAmmo?`${qs}x${xs.clipSize}`:xs.clipSize}`
-         }),
- ... (210 more removed lines; see GitHub link above)
+           }(lb.events, Xb)), [lb, Xb]), eb = null === Xb || null === Jb ? null : function(bb, Lb) {
+             const Qb = bb.find((bb => bb.eventType === Lb.eventType));
+             var Yb;
+             if (void 0 === Qb || null === Lb.eventValue) return null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Yb ? Yb : null;
+             const Vb = Qb.values.find((bb => bb.eventValue === Lb.eventValue));
+             return void 0 === Vb ? null : `${Qb.eventType}: ${Vb.label}`
+           }(gb, Xb), Kb = (0, Yb.useMemo)((() => {
+             if (null === eb || null === Jb || null === lb) return Nb;
+             if ("loading" === Nb.status) return Nb;
+             const bb = "loaded" === Nb.status ? Nb.data : null;
+             return {
+               status: "loaded",
+               data: Qf(Jb.heatmapsByInterval, lb.intervalSeconds, bb, xb)
```

#### 334. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19628-L19643` → after: `L8122-L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8122-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8122-L8126) · [Before (L19628-L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19628-L19643)

```diff
-           }), [ss, ts])
-         }(Es, ps, ts), (0, Ls.c)(Es, ps, ts), (0, us.jsxs)("div", {
-           ref: Es,
-           className: Hs()("TouchInventoryKeys", {
-             NoAuraBar: 0 === os,
-             InventoryOpen: ts
-           }),
-           children: [(0, us.jsx)(Zs, {
-             touchKey: !0
-           }), (0, us.jsx)("div", {
-             className: Hs()("TouchInventoryKey BagKey", {
-               Hidden: !Cs
-             }),
-             ...gs.f,
-             children: (0, us.jsx)(Ys, {
-               touchKey: !0
+           }), [eb, Jb, lb, Nb, xb]), Mb = Kb !== Nb && "error" === Nb.status, [ob, jb] = (0, Yb.useState)(null), [Ib, Eb] = (0, Yb.useState)(!1), [Ob, Bb] = (0, Yb.useState)(!1), [hb, tb] = (0, Yb.useState)(cS.d), [qb, ub] = (0, Yb.useState)({
+             status: "none"
+           }), cb = (0, Yb.useRef)(0), yb = () => {
+             cb.current++, ub({
+               status: "none"
```

#### 335. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19645-L19672` → after: `L8128-L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8128-L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8128-L8139) · [Before (L19645-L19672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19645-L19672)

```diff
-           })]
-         })
-       })),
-       Zs = (0, ks.memo)((function(ss) {
-         var Cs, ts;
-         let {
-           touchKey: ks = !1
-         } = ss;
-         const os = (0, zs.e)(),
-           Es = (0, hs.d)(),
-           Os = (0, Us.g)(),
-           Ds = ks && null !== (Cs = null === Os || void 0 === Os ? void 0 : Os.opens) && void 0 !== Cs ? Cs : null;
-         return (0, us.jsx)("div", {
-           className: ks ? Hs()("TouchInventoryKey ShopKey", {
-             Hidden: !os || Es,
-             ShopKeyGlow: null !== Ds
- ... (12 more removed lines; see GitHub link above)
+           }, Wb = "loaded" === qb.status ? qb.schematic : null, Db = "loading" === qb.status ? fb("Reading the schematic...") : "error" === qb.status ? qb.message : null;
+           (0, Yb.useEffect)((() => {
+             const bb = cb;
+             return () => {
+               bb.current++
+             }
+           }), []);
+           const Ub = bb => {
+               wb(bb), kb(null), jb(null), yb()
+             },
+             Zb = bb => {
+               DS(bb) !== DS(Xb) && (kb(bb), jb(null))
```

#### 336. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19674-L19677` → after: `L8141-L8234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8141-L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8141-L8234) · [Before (L19674-L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19674-L19677)

```diff
-             showTouchTutorialPubSubId: "showShopTouchTutorial",
-             showRedDotPubSubId: "showShopIconRedDot",
-             goldDot: null !== (ts = null === Os || void 0 === Os ? void 0 : Os.goldDot) && void 0 !== ts ? ts : null,
-             touchIconPosition: "topleft"
+             nb = Pb.some((bb => bb.gameCategoryId === Fb));
+           (0, Yb.useEffect)((() => {
+             "ready" !== zb || null === Fb || nb || (wb(null), kb(null), jb(null), yb())
+           }), [zb, Fb, nb]);
+           const vb = (0, Yb.useRef)(null);
+           jS(Hb, rb, (bb => {
+             var Lb;
+             if ("heatmap" !== bb.key || "loading" === zb) return !1;
+             const Qb = function(bb, Lb) {
+                 const Qb = bb.gameCategory;
+                 return null !== Qb && Lb.includes(Qb) ? {
+                   gameCategoryId: Qb,
+                   event: null === bb.eventType ? null : {
+                     eventType: bb.eventType,
+                     eventValue: bb.eventValue
+                   }
+ ... (78 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19679-L19785` → after: `L8236-L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8236-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8236-L8243) · [Before (L19679-L19785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19679-L19785)

```diff
-         })
-       }));
- 
-     function Qs(ss) {
-       let {
-         player: Cs
-       } = ss;
-       return Cs.some((ss => null !== ss && ps.td.includes(ss.name)))
-     }
- 
-     function Is(ss) {
-       ss.creative || qs.i.getItem("LogInInventoryRedDotTutorialComplete") || (Qs(ss) ? (xs.j.vx("RedDotOpenInventoryIcon", !0), xs.j.vx("TouchTutorialOpenInventoryIcon", !0)) : (xs.j.vx("RedDotOpenInventoryIcon", !1), xs.j.vx("TouchTutorialOpenInventoryIcon", !1)))
-     }
-     const Ys = (0, ks.memo)((function(ss) {
-       let {
-         touchKey: Cs = !1
- ... (91 more removed lines; see GitHub link above)
+         }
+         var Sf = Qb(40);
+ 
+         function rf(bb) {
+           return `studioEventFlow:${bb}`
+         }
+ 
+         function ff(bb) {
```

#### 338. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19787-L19796` → after: `L8245-L8320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8245-L8320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8245-L8320) · [Before (L19787-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19787-L19796)

```diff
-           Fs = as.name, Bs = as.icon, bs = null !== (Ks = as.amount) && void 0 !== Ks ? Ks : 0, cs = as.attributes
-         }
-         const Rs = null === (Cs = cs) || void 0 === Cs || null === (ts = Cs.customAttributes) || void 0 === ts ? void 0 : ts.enchantmentTier,
-           Ls = (0, Ps.l)(cs),
-           {
-             displayedAmt: gs,
-             shown: Us
-           } = fs(os, bs, [ws, Xs, As]),
-           ys = Fs && Us,
-           Ws = void 0 !== us && function(ss, Cs) {
+           const Qb = Sf.j.getItem(rf(bb));
+           if ("object" !== typeof Qb || null === Qb) return wV;
+           return null !== (Lb = lV(JSON.stringify(Qb), (bb => bb)).shape) && void 0 !== Lb ? Lb : wV
+         }
+ 
+         function mf(bb) {
+           const [Lb, Qb] = (0, Yb.useState)((() => ({
+             gameAnalyticsId: bb,
+             shape: ff(bb)
+           })));
+           let Vb = Lb;
+           Lb.gameAnalyticsId !== bb && (Vb = {
+             gameAnalyticsId: bb,
+             shape: ff(bb)
+           }, Qb(Vb)), (0, Yb.useEffect)((() => {
+             ! function(bb, Lb) {
+ ... (60 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19798-L19904` → after: `L8322-L8382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8322-L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8322-L8382) · [Before (L19798-L19904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19798-L19904)

```diff
-               enchantable: ts,
-               salvageable: ks
-             } = zs.gameBridge.latest("stationItems");
-             return "Enchanting Table" === ss ? !0 === ts[Cs] : "Salvaging Table" === ss && !0 === ks[Cs]
-           }(us, Fs);
-         return (0, qs.jsxs)("div", {
-           className: Es()("InvenItem", {
-             Highlighted: ys && Ws,
-             Selected: ns,
-             HotbarHighlighted: vs,
-             HoverDisabled: ls
-           }),
-           onPointerEnter: () => {
-             null === Ds || void 0 === Ds || Ds(!0)
-           },
-           onPointerLeave: () => {
- ... (91 more removed lines; see GitHub link above)
+               [WQ]: bb, ...Lb
+             } = Rb.data.byEvent;
+             return nQ(Lb, (bb => bb.averageQuantity), {
+               excludedEventType: "match"
+             })
+           }), [Rb])), HL = (0, Yb.useMemo)((() => "loaded" !== db.status ? null : nQ(db.data, (bb => bb), {
+             categoryLabelOf: wb
+           })), [db, wb]);
+           jS(rb, mb, (bb => {
+             const Lb = "eventsPerGame" === bb.key ? {
+               status: Rb.status,
+               bars: YL,
+               setPicks: tb
+             } : "playersPerEvent" === bb.key ? {
+               status: db.status,
+               bars: HL,
+ ... (45 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19906-L19908` → after: `L8384-L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8384-L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8384-L8394) · [Before (L19906-L19908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19906-L19908)

```diff
-               return 0
-             }));
-             for (const ss of ks) {
+             }),
+             FL = (0, Yb.useMemo)((() => null === fL ? [] : fL.emptySeries.map((bb => {
+               let {
+                 minuteMs: Lb
+               } = bb;
+               return {
+                 dateMs: Lb,
+                 value: null
+               }
+             }))), [fL]),
+             wL = (0, Yb.useMemo)((() => null === fL ? [] : mL.map((bb => {
```

#### 341. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19910-L19933` → after: `L8396-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8396-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8396-L8415) · [Before (L19910-L19933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19910-L19933)

```diff
-               const {
-                 name: ks,
-                 ranks: os,
-                 cosmetics: Es
-               } = Cs.byId[ss], Os = [], zs = null !== (fs = null === (Hs = ts[ss]) || void 0 === Hs || null === (Ts = Hs.tags) || void 0 === Ts ? void 0 : Ts.flatMap((ss => 0 === ss.length ? ss : [...ss, String.fromCharCode(8198)]))) && void 0 !== fs ? fs : [];
-               Os.push(...zs), Os.push(...(0, As.q)(os, ks, (null === Es || void 0 === Es ? void 0 : Es.nameColour) === Ps.b || null === Es || void 0 === Es ? void 0 : Es.nameColour)), hs[ss] ??= {}, hs[ss].name = Os
-             }
- 
-             function Ms(ss, ts) {
-               if (hs[ss] && void 0 !== hs[ss][ts]) {
-                 if ("name" === ts) {
-                   const {
-                     name: ks,
-                     cosmetics: os
-                   } = Cs.byId[ss];
-                   return (0, vs.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+               const Vb = null !== (Lb = null === (Qb = fL.absolute[bb.gameCategory]) || void 0 === Qb || null === (Yb = Qb[bb.eventType]) || void 0 === Yb ? void 0 : Yb[bb.eventValue]) && void 0 !== Lb ? Lb : [],
+                 Hb = new Map(Vb.map((bb => {
+                   let {
+                     minuteMs: Lb,
+                     eventCount: Qb
+                   } = bb;
+                   return [Lb, Qb]
+                 })));
+               return {
+                 label: hS(bb, Fb),
+                 colour: BS(bb.colourIndex, QL.ccu),
+                 values: fL.emptySeries.map((bb => {
+                   var Lb;
+                   let {
+                     minuteMs: Qb
+                   } = bb;
+ ... (4 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19939-L19942` → after: `L8418-L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8418-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8418-L8434) · [Before (L19939-L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19939-L19942)

```diff
-               return ""
-             }
-             const us = Object.keys(ss).filter((Cs => !0 !== ss[Cs].hidden)).map((Cs => {
-               var ts;
+             }))), [fL, mL, Fb]),
+             XL = "loaded" === LL.status ? LL.data : null,
+             GL = tS(XL, eb),
+             TL = CV({
+               events: XL,
+               picks: zb,
+               onPicksChange: Pb,
+               keepMissingPick: !1,
+               addLabel: Fb("Add line"),
+               canAdd: bb => CS(GL, bb),
+               pE: bb => {
+                 Kb(qS(GL, bb))
+               }
+             }),
+             kL = (0, Yb.useMemo)((() => GL.map((bb => {
+               var Lb, Qb, Yb;
+ ... (1 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19944-L19950` → after: `L8436-L8441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8436-L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8436-L8441) · [Before (L19944-L19950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19944-L19950)

```diff
-                 key: Cs,
-                 header: (0, vs.jsx)("div", {
-                   className: "LobbyLeaderboardHeaderText",
-                   children: (0, vs.jsx)(Es.c, {
-                     text: null !== (ts = ss[Cs].displayName) && void 0 !== ts ? ts : ""
-                   })
-                 })
+                 label: hS(bb, Fb),
+                 colour: BS(bb.colourIndex, QL.dropoff),
+                 curve: null === Vb ? null : (0, VL.Q)(Vb.eventCounts, Vb.maxBucketMinute),
+                 uZ: () => {
+                   Kb(uS(GL, bb))
+                 }
```

#### 344. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19952-L19969` → after: `L8443-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8443-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8443-L8547) · [Before (L19952-L19969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19952-L19969)

```diff
-             }));
-             return (0, vs.jsx)("div", {
-               ref: zs,
-               className: "LobbyLeaderboard",
-               children: (0, vs.jsx)(Ss.d, {
-                 columns: us,
-                 rows: ks,
-                 getRowKey: ss => ss,
-                 renderRow: ts => {
-                   const ks = ts !== Cs.localId;
-                   return (0, vs.jsx)(Vs, {
-                     playerId: ts,
-                     playerName: Cs.byId[ts].name,
-                     isOtherPlayer: ks,
-                     opensProfileCard: (0, Ds.o)(ks, Cs.byId[ts].name, Os),
-                     lobbyLeaderboardInfo: ss,
- ... (2 more removed lines; see GitHub link above)
+             }))), [XL, GL, Fb]);
+           return (0, pb.jsx)("div", {
+             className: "StudioMetricsTab AnimFadeIn",
+             children: (0, pb.jsxs)("div", {
+               className: "StudioMetricsTabBody",
+               children: [(0, pb.jsx)(QY, {
+                 gameAnalyticsId: Sb.gameAnalyticsId
+               }), ib && (0, pb.jsxs)(pb.Fragment, {
+                 children: [(0, pb.jsxs)(tQ, {
+                   title: Fb("Event Count"),
+                   id: NQ.eventCount,
+                   children: [(0, pb.jsx)("p", {
+                     className: "StudioMetricsSectionNote",
+                     children: Fb("Events are refreshed every few hours.")
+                   }), (0, pb.jsx)("div", {
+                     className: "StudioMetricsCharts",
+ ... (89 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L19971-L20001` → after: `L8549-L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8549-L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8549-L8561) · [Before (L19971-L20001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L19971-L20001)

```diff
-                 }
-               })
-             })
-           }()
-         })
-       })
-     }));
- 
-     function Vs(ss) {
-       let {
-         playerId: Cs,
-         playerName: ts,
-         isOtherPlayer: os,
-         opensProfileCard: Es,
-         lobbyLeaderboardInfo: Ps,
-         getPlayerValue: zs,
- ... (15 more removed lines; see GitHub link above)
+                 }), (0, pb.jsx)(tQ, {
+                   title: Fb("Heatmaps"),
+                   id: NQ.heatmaps,
+                   children: (0, pb.jsx)("div", {
+                     className: "StudioMetricsCharts",
+                     children: (0, pb.jsx)(Vf, {
+                       game: Sb,
+                       statRequest: rb,
+                       onStatRequestApplied: mb
+                     })
+                   })
+                 })]
+               })]
```

#### 346. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20023-L20104` → after: `L8564-L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8564-L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8564-L8610) · [Before (L20023-L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20023-L20104)

```diff
-         } : void 0,
-         onContextMenu: Es ? ss => {
-           (0, qs.d)(Xs, ss, Ss(), Ms.c.get("isTouchScreen"))
-         } : void 0,
-         onPointerDown: Es ? ss => {
-           (0, fs.e)(ss, (() => (0, Ds.l)(Cs, ts).playerSocialPreview))
-         } : void 0,
-         children: [Object.keys(Ps).map((ss => !0 === Ps[ss].hidden ? null : (0, vs.jsxs)("td", {
-           className: hs()("LobbyLeaderboardValue SmallTextBold", {
-             LobbyLeaderboardValueHighlighted: !os
-           }),
-           children: [(0, vs.jsx)("div", {
-             className: "LobbyLeaderboardValueText",
-             children: zs(Cs, ss)
-           }), (0, vs.jsx)("div", {
-             className: "LobbyLeaderboardValueBg",
- ... (66 more removed lines; see GitHub link above)
+         }
+         var Xf = Qb(1497);
+         const Gf = [{
+             key: "goingWell",
+             heading: "Going well",
+             gentleHeading: "Going well",
+             icon: "star",
+             matches: /(?:^[\s\S]{0,3}|(?!\bnot |n't )[\s\S]{4})\b(going|doing|went|working) ?well\b|\bgood news\b|\bstrengths?\b|\bwhat.?s working\b|^wins?$/
+           }, {
+             key: "fixFirst",
+             heading: "Fix first",
+             gentleHeading: "Make it even better",
+             icon: "wrench",
+             matches: /\bfix|problem|issue|blocker|needs? work|uh.?oh|improve first|even better/
+           }, {
+             key: "tryNext",
+ ... (31 more added lines; see GitHub link above)
```

#### 347. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20106-L20118` → after: `L8612-L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8612-L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8612-L8619) · [Before (L20106-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20106-L20118)

```diff
-             kind: "act",
-             icon: "user-unlock",
-             text: "lobbyManageEntry:unban",
-             destructive: !1,
-             confirm: null,
-             analyticsClick: {
-               id: "lobby_manage.unban",
-               value: "profile_card"
-             },
-             run: zs({
-               type: "unban",
-               name: ss
-             }, (() => null))
+             summary: Hb,
+             sections: bb.sections.map((bb => {
+               const Lb = Qb.indexOf(bb);
+               return -1 === Lb ? bb : {
+                 ...bb,
+                 markdown: Sb[Lb]
+               }
+             }))
```

#### 348. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20161-L20243` → after: `L8622-L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8622-L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8622-L8626) · [Before (L20161-L20243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20161-L20243)

```diff
-       }), ts
-     }
- 
-     function xs(ss) {
-       var Cs;
-       return ps(null !== (Cs = ks.e.get("lobbyManage")) && void 0 !== Cs ? Cs : null, ss)
-     }
-   },
-   39644: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ps,
-       g: () => zs
-     });
-     var ks = ts(1803),
-       os = ts(2380),
-       Es = ts(2347);
- ... (67 more removed lines; see GitHub link above)
+         const Nf = 3;
+ 
+         function sf(bb) {
+           const Lb = bb.trimEnd(),
+             Qb = /^ {0,3}(#{1,6})(?:\s+(.*))?$/.exec(Lb);
```

#### 349. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20245` → after: `L8628-L8638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8628-L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8628-L8638) · [Before (L20245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20245)

```diff
-           ss = Math.min(null !== (Cs = ss) && void 0 !== Cs ? Cs : 1 / 0, ts.until)
+           if (null !== Qb) return {
+             text: xf(null !== (Yb = Qb[2]) && void 0 !== Yb ? Yb : ""),
+             isBold: !1,
+             style: Qb[1]
+           };
+           const Vb = /^\s*(\*\*|__)(.+?)\1(?:\s*:)?$/.exec(Lb);
+           return null !== Vb && (Vb[2].trim().split(/\s+/).length <= Nf || Jf.has(gf(Vb[2]))) ? {
+             text: Vb[2],
+             isBold: !0,
+             style: "bold"
+           } : null
```

#### 350. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20247-L20253` → after: `L8640-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8640-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8640-L8644) · [Before (L20247-L20253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20247-L20253)

```diff
-         return ss
-       }
-       statusOf(ss, Cs) {
-         const ts = this.statuses.get(ss);
-         return !ts || ts.until <= Cs ? null : {
-           ok: ts.ok,
-           text: ts.text
+ 
+         function xf(bb) {
+           let Lb = bb.length;
+           for (; Lb > 0 && "#" === bb[Lb - 1];) Lb--;
+           return Lb === bb.length || Lb > 0 && !/\s/.test(bb[Lb - 1]) ? bb : bb.slice(0, Lb).trimEnd()
```

#### 351. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20255-L20303` → after: `L8646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8646) · [Before (L20255-L20303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20255-L20303)

```diff
-       }
-       isPending(ss) {
-         return this.pending.has(ss)
-       }
-     }
-   },
-   39653: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Os,
-       e: () => xs,
-       i: () => ps,
-       m: () => hs,
-       q: () => Ps,
-       u: () => ks,
-       w: () => Es
-     });
- ... (33 more removed lines; see GitHub link above)
+         const zf = /^(\s*)```/;
```

#### 352. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20305-L20676` → after: `L8648-L8668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8648-L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8648-L8668) · [Before (L20305-L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20305-L20676)

```diff
-     function Os(ss, Cs) {
-       const ts = ss.here.find((ss => ss.name === Cs));
-       if (ts) return {
-         section: "here",
-         player: ts
-       };
-       const ks = ss.banned.find((ss => ss.name === Cs));
-       if (ks) return {
-         section: "banned",
-         bannedAt: ks.at
-       };
-       const os = ss.away.find((ss => ss.name === Cs));
-       return os ? {
-         section: "away",
-         player: os
-       } : {
- ... (356 more removed lines; see GitHub link above)
+         function Pf(bb, Lb, Qb) {
+           for (let Yb = Lb + 1; Yb < Qb; Yb++)
+             if (zf.test(bb[Yb])) return /^\s*```\s*$/.test(bb[Yb]);
+           return !1
+         }
+ 
+         function gf(bb) {
+           return bb.toLowerCase().replace(/[*_`:]/g, "").replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim()
+         }
+         const Jf = new Set(Gf.flatMap((bb => [bb.heading.toLowerCase(), bb.gentleHeading.toLowerCase()])));
+ 
+         function ef(bb) {
+           var Lb, Qb;
+           const Yb = gf(bb);
+           return null !== (Lb = null === (Qb = Gf.find((bb => bb.matches.test(Yb)))) || void 0 === Qb ? void 0 : Qb.key) && void 0 !== Lb ? Lb : null
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20678-L20799` → after: `L8670-L8696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8670-L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8670-L8696) · [Before (L20678-L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20678-L20799)

```diff
-             const ss = null !== (ts = ks.team) && void 0 !== ts ? ts : "";
-             let os = Cs.get(ss);
-             void 0 === os && (os = {
-               team: ss,
-               colour: ks.colour,
-               won: !1,
-               rows: []
-             }, Cs.set(ss, os)), os.won ||= ks.won, os.rows.push(ks)
-           }
-           return [...Cs.values()]
-         }(Ps) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: Ps
-         }];
- ... (106 more removed lines; see GitHub link above)
+             if (Lb !== Kf) return [Lb];
+             const Vb = null !== (Yb = bb[Qb - 1]) && void 0 !== Yb ? Yb : "",
+               Hb = bb.slice(Qb + 1).find((bb => bb !== Kf && "" !== bb.trim()));
+             return void 0 === Hb || pf.test(Hb) || "" === Vb.trim() || Vb === Kf ? [] : [""]
+           })).join("\n")
+         }
+         const of = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/, jf = /(<=|>=|<|>)\s*$/, If = /^\s*(<=|>=|<|>)(?![<>=])/, Ef = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/, Of = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[= … [truncated]
+ 
+         function tf(bb) {
+           return of.test(bb.split(".").pop())
+         }
+ 
+         function Cf(bb, Lb, Qb) {
+           let Yb = 0,
+             Vb = Lb;
+           for (; Vb >= 0 && Vb < bb.length; Vb += Qb) {
+ ... (11 more added lines; see GitHub link above)
```

#### 354. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20857-L20866` → after: `L8699-L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8699-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8699-L8704) · [Before (L20857-L20866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20857-L20866)

```diff
-         }), [Ms, qs]), (0, Os.jsxs)("div", {
-           className: "QTETimedClick",
-           ref: ts,
-           style: {
-             ...null !== fs && {
-               "--scale": fs
-             },
-             ...null !== Hs && {
-               "--rotation": `${Hs}deg`
-             }
+           const Hb = (1 === Qb ? bb.slice(Lb, Vb) : bb.slice(Vb + 1, Lb + 1)).trim();
+           return "" === Hb || Hb.includes("\u2026") || 0 !== Yb ? null : Hb
+         }
+         const qf = {
+             bigger: "bigger = lasts longer",
+             smaller: "smaller = ends sooner"
```

#### 355. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L20868-L21006` → after: `L8706-L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8706-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8706-L8708) · [Before (L20868-L21006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L20868-L21006)

```diff
-           children: [(0, Os.jsxs)("div", {
-             className: "QTETimedClickCircleContainer",
-             children: [(0, Os.jsxs)("svg", {
-               className: "QTETimedClickCircularProgress",
-               viewBox: "0 0 200 200",
-               children: [(0, Os.jsx)("circle", {
-                 className: "QTETimedClickProgressTrack",
-                 cx: "100",
-                 cy: "100",
-                 r: 90,
-                 fill: "none",
-                 strokeWidth: "12"
-               }), (0, Os.jsx)("circle", {
-                 className: "QTETimedClickProgressArc",
-                 cx: "100",
-                 cy: "100",
- ... (123 more removed lines; see GitHub link above)
+           uf = {
+             bigger: "bigger = waits longer",
+             smaller: "smaller = waits less"
```

#### 356. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21008-L21019` → after: `L8710-L8755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8710-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8710-L8755) · [Before (L21008-L21019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21008-L21019)

```diff
-           children: [hs && (0, Os.jsx)(Es.c, {
-             text: [{
-               icon: hs
-             }],
-             className: "QTEPrecisionBarIcon"
-           }), (0, Os.jsxs)("div", {
-             className: "QTEPrecisionBarTrack",
-             children: [(0, Os.jsx)("div", {
-               className: "QTEPrecisionBarSuccessZone",
-               style: {
-                 left: `${Ds}%`,
-                 width: `${qs}%`
+           yf = {
+             bigger: "bigger = happens more often",
+             smaller: "smaller = happens less often"
+           },
+           Wf = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+         function Df(bb) {
+           return bb.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+         }
+ 
+         function Uf(bb) {
+           const Lb = Df(bb);
+           return /^(?:cost|price)$/.test(Lb.at(-1)) ? {
+             bigger: "bigger = costs more",
+             smaller: "smaller = costs less"
+           } : /^(?:need|needed|required)$/.test(Lb[0]) || /^(?:needed|required)$/.test(Lb.at(-1)) ? {
+ ... (30 more added lines; see GitHub link above)
```

#### 357. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21021-L21070` → after: `L8757-L8766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8757-L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8757-L8766) · [Before (L21021-L21070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21021-L21070)

```diff
-             }), (0, Os.jsx)("div", {
-               className: "QTEPrecisionBarMarker",
-               ref: ts
-             })]
-           }), (0, Os.jsx)("div", {
-             className: "QTEPrecisionBarLabel",
-             children: (0, Os.jsx)(Es.c, {
-               text: os
-             })
-           })]
-         })
-       })),
-       Ts = (0, ks.memo)((function(ss) {
-         let {
-           initialParameters: Cs
-         } = ss;
- ... (34 more removed lines; see GitHub link above)
+             }(bb, Vb, Hb, Qb !== Sb);
+           var mb;
+           return null === fb ? Qb && null !== Vb && Wf.test(Vb) ? {
+             hint: rb,
+             ...yf
+           } : {
+             hint: rb,
+             ...null !== (mb = Uf(bb)) && void 0 !== mb ? mb : {
+               bigger: null,
+               smaller: null
```

#### 358. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21072-L21086` → after: `L8768-L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8768-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8768-L8771) · [Before (L21072-L21086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21072-L21086)

```diff
-             Cs.successes === qs.current && Cs.misses === Hs.current || (qs.current = Cs.successes, Hs.current = Cs.misses, zs((ss => {
-               const ts = [...ss];
-               for (let ks = 0; ks < Cs.Yt; ks++) ts[ks] = ks < Cs.successes ? "success" : "pending";
-               return ts
-             })), ps((ss => {
-               if (0 === ss.length) return ss;
-               const ts = [...ss];
-               for (let ks = 0; ks < ts.length; ks++) ts[ks] = ks < Cs.misses ? "miss" : "pending";
-               return ts
-             })))
-           }));
-           return () => {
-             ss();
-             for (const ss of Ts.current) clearTimeout(ss);
-             Ts.current = []
+           } : {
+             hint: `${rb}: ${fb.bigger}${fb.example}`,
+             bigger: fb.bigger,
+             smaller: fb.smaller
```

#### 359. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21088-L21283` → after: `L8773-L8866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8773-L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8773-L8866) · [Before (L21088-L21283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21088-L21283)

```diff
-         }), [Ms]), (0, Os.jsxs)("div", {
-           className: "QTERhythmClickWrapper",
-           children: [(0, Os.jsx)("div", {
-             className: "QTERhythmClickProgress",
-             children: os.map(((ss, Cs) => (0, Os.jsx)("div", {
-               className: "QTERhythmClickDot" + ("success" === ss ? " QTERhythmClickDot--success" : " QTERhythmClickDot--pendingSuccess")
-             }, Cs)))
-           }), (0, Os.jsxs)("div", {
-             className: "QTERhythmClickCircleContainer",
-             children: [(0, Os.jsxs)("svg", {
-               className: "QTERhythmClickSvg",
-               viewBox: "0 0 200 200",
-               children: [(0, Os.jsx)("circle", {
-                 className: "QTERhythmClickInnerCircle",
-                 cx: "100",
-                 cy: "100",
- ... (180 more removed lines; see GitHub link above)
+         }
+ 
+         function df(bb, Lb) {
+           const Qb = uH(bb);
+           if (function(bb, Lb) {
+               const Qb = new RegExp(`^\\s*${uH(bb)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+               return [...Lb.matchAll(/\bsetTimeout\s*\(/g)].some((bb => {
+                 const Yb = function(bb, Lb) {
+                   let Qb = 0,
+                     Yb = null,
+                     Vb = -1;
+                   for (let Hb = Lb; Hb < bb.length; Hb++) {
+                     const Lb = bb[Hb];
+                     if (null !== Yb) "\\" === Lb ? Hb++ : Lb === Yb && (Yb = null);
+                     else if ('"' === Lb || "'" === Lb || "`" === Lb) Yb = Lb;
+                     else if ("([{".includes(Lb)) Qb++;
+ ... (78 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21285-L21286` → after: `L8868-L8887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8868-L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8868-L8887) · [Before (L21285-L21286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21285-L21286)

```diff
-           onClose: () => {
-             xs(null), os()
+           fm = new Set(["giveItem", "applyEffect"]);
+ 
+         function mm(bb) {
+           return bb.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
+         }
+ 
+         function Am(bb, Lb) {
+           const Qb = [];
+           let Yb = 0,
+             Vb = null,
+             Hb = Lb;
+           for (let Sb = Lb; Sb < bb.length; Sb++) {
+             const Lb = bb[Sb];
+             if (null !== Vb) "\\" === Lb ? Sb++ : Lb === Vb && (Vb = null);
+             else if ('"' === Lb || "'" === Lb || "`" === Lb) Vb = Lb;
+             else if ("([{".includes(Lb)) Yb++;
+ ... (4 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21288-L21337` → after: `L8889-L8890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8889-L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8889-L8890) · [Before (L21288-L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21288-L21337)

```diff
-         })]
-       })
-     }
- 
-     function Ds(ss) {
-       let {
-         ownedSchematics: Cs,
-         currentWorldSchematicId: ts,
-         onClose: ks
-       } = ss;
-       os.NotificationProvider.showCustomPopup({
-         body: ss => (0, hs.jsx)(xs, {
-           ownedSchematics: Cs,
-           currentWorldSchematicId: ts,
-           onClose: ss
-         }),
- ... (34 more removed lines; see GitHub link above)
+           return null
+         }
```

#### 362. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21339-L21342` → after: `L8892-L8897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8892-L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8892-L8897) · [Before (L21339-L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21339-L21342)

```diff
-       function Rs() {
-         const ss = null !== fs && void 0 !== fs ? fs : "Rested Speed";
-         hs.gameBridge.send("wakeUp", Gs ? ss : null), Ks.current = null, ts(!1), Ss(null), vs(1), Vs(!1), as(!1)
-       }
+         function Fm(bb, Lb) {
+           var Qb, Yb, Vb, Hb;
+           const Sb = null !== (Qb = null !== (Yb = null === (Vb = /^\[\s*(.*?)\s*\]$/.exec(null !== bb && void 0 !== bb ? bb : "")) || void 0 === Vb ? void 0 : Vb[1]) && void 0 !== Yb ? Yb : bb) && void 0 !== Qb ? Qb : "",
+             rb = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(Sb);
+           return null !== rb ? rb[2] : null !== (Hb = Lb.get(Sb)) && void 0 !== Hb ? Hb : null
+         }
```

#### 363. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21344-L21352` → after: `L8899-L8968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8899-L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8899-L8968) · [Before (L21344-L21352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21344-L21352)

```diff
-       function Ls() {
-         return !ls && (Rs(), !0)
-       }
-       return (0, os.e)("PlayerPhysicsTypeUpdate", (ss => {
-         ss !== Ks.current && (Ks.current = ss, ss === Ps.q.SLEEPING ? (bs.current || (Fs.current = hs.gameBridge.lookup("cameraZoom", null), bs.current = !0), Bs.current = !0, hs.gameBridge.send("setCameraZoom", 3), ts(!0), vs(function() {
-           for (const ss of hs.gameBridge.lookup("blocksStandingOn", null)) {
-             if (qs.d.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
-             if (qs.d.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
-             if (qs.d.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
+         function wm(bb) {
+           const Lb = /\bapi\.\w+\s*\(/.exec(bb);
+           return null === Lb ? null : Am(bb, Lb.index + Lb[0].length)
+         }
+ 
+         function Xm(bb, Lb, Qb, Yb) {
+           var Vb, Hb;
+           const Sb = null === (Vb = wm(Lb)) || void 0 === Vb ? void 0 : Vb[0];
+           if (void 0 === bb || void 0 === Sb) return !1;
+           if (bb.replace(/\s+/g, "") === Sb.replace(/\s+/g, "")) return !0;
+           const rb = null === (Hb = Yb.callbacks.find((bb => {
+               let {
+                 name: Lb
+               } = bb;
+               return Lb === Qb
+             }))) || void 0 === Hb ? void 0 : Hb.params,
+ ... (54 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21354-L21582` → after: `L8970-L8993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8970-L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8970-L8993) · [Before (L21354-L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21354-L21582)

```diff
-           return 1
-         }())) : (bs.current = !1, ts(!1), Ss(null), vs(1)))
-       })), (0, Es.useEffect)((() => () => {
-         (0, zs.p)(As)
-       }), []), (0, Es.useEffect)((() => {
-         Cs ? (0, zs.t)(As) : ((0, zs.p)(As), Bs.current && (hs.gameBridge.send("setCameraZoom", Fs.current), Bs.current = !1))
-       }), [Cs]), (0, ws.n)("overlay", cs, Ls, Cs), (0, Xs.jsx)(ks.d, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
-         in: Cs,
-         timeout: 300,
-         nodeRef: cs,
-         unmountOnExit: !0,
-         children: (0, Xs.jsx)("div", {
-           ref: cs,
-           onClick: ss => {
- ... (213 more removed lines; see GitHub link above)
+           return null
+         }
+         const Tm = /^\s*api\.\w+\s*\(/,
+           km = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+         function im(bb) {
+           const Lb = Tm.exec(bb);
+           if (null === Lb) return !1;
+           const Qb = am(bb, Lb[0].length);
+           return null !== Qb && /^\s*;?\s*(?:\/\/.*)?$/.test(bb.slice(Qb + 1))
+         }
+ 
+         function am(bb, Lb) {
+           let Qb = 0,
+             Yb = null;
+           for (let Vb = Lb; Vb < bb.length; Vb++) {
+ ... (8 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21584-L21588` → after: `L8995-L9026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8995-L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L8995-L9026) · [Before (L21584-L21588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21584-L21588)

```diff
-         }), []), (0, ks.useEffect)((() => {
-           const ss = (0, Es.g)("turnSoundCues", ls),
-             Cs = (0, Os.e)(ns);
-           return () => {
-             Cs(), ss(), Hs.forEach(us), qs.clear()
+           return null
+         }
+ 
+         function lm(bb) {
+           const Lb = bb.replace(/\/\/.*$/, "").trim();
+           return km.test(Lb) && !/[{;]$/.test(Lb)
+         }
+ 
+         function Nm(bb, Lb, Qb) {
+           var Yb, Vb;
+           if (!fm.has(null !== (Yb = Em(bb)) && void 0 !== Yb ? Yb : "") || null === Lb.line) return !0;
+           const Hb = wm(bb),
+             Sb = tm(null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb.constants) && void 0 !== Vb ? Vb : []);
+           return null !== Hb && sm(Hb, Lb.line, Sb)
+         }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21590-L21610` → after: `L9028-L9044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9028-L9044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L9028-L9044) · [Before (L21590-L21610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21590-L21610)

```diff
-         }), []), (0, xs.jsx)("div", {
-           ref: ss,
-           className: "SoundDirections",
-           children: Hs.map(((ss, Cs) => (0, xs.jsx)("div", {
-             ref: Cs => {
-               ss.N_ = Cs
-             },
-             className: "SoundCue SoundCueIdle"
-           }, Cs)))
-         })
-       })),
-       Gs = (0, ks.memo)((function() {
-         const {
-           clientEscMenuOptions: ss
-         } = (0, os.j)(["clientEscMenuOptions"]);
-         return ss.showSoundDirections ? (0, xs.jsxs)(xs.Fragment, {
- ... (5 more removed lines; see GitHub link above)
+           return !0
+         }
+         const xm = {
+             giveItem: [void 0, void 0, "1"]
+           },
+           zm = {
+             giveItem: 1,
+             applyEffect: 1
+           },
+           Pm = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+           gm = /`([^`\n]+)`/g,
+           Jm = 1e3;
+         const em = 4,
+           Km = 2,
+           pm = 50;
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 367. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21612-L21729` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L9046) · [Before (L21612-L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21612-L21729)

```diff
-           return null === (ss = hs.gameBridge.latest("localPlayerAlive")) || void 0 === ss || ss
-         }));
-         return (0, ps.c)("localPlayerAliveSet", Cs), (0, zs.g)(!ss), null
-       }))
-   },
-   39687: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Hs,
-       d: () => fs,
-       e: () => Xs,
-       g: () => Ms,
-       i: () => ws,
-       k: () => Ts,
-       m: () => qs
-     });
-     var ks = ts(49),
- ... (102 more removed lines; see GitHub link above)
+           return bb.length <= 1 ? null !== (Lb = bb[0]) && void 0 !== Lb ? Lb : "" : `${bb.slice(0,-1).join(", ")} and ${bb[bb.length-1]}`
```

#### 368. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21731-L21914` → after: `L9048-L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9048-L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L9048-L9122) · [Before (L21731-L21914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21731-L21914)

```diff
-       }
-     }
- 
-     function Xs(ss, Cs) {
-       return ss.filter((ss => null !== ss)).slice(0, Cs.length).map(((ss, ts) => {
-         const os = Cs[ts];
-         return (0, Ds.jsx)(ks.Fragment, {
-           children: ss.render(os)
-         }, `${ss.id}:${os}`)
-       }))
-     }
-   },
-   6768: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Os
-     });
- ... (168 more removed lines; see GitHub link above)
+         const om = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+         function jm(bb) {
+           return new Set(bb.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((bb => "" === bb || om.has(bb) ? [] : /^(?:minutes?|mins?)$/.test(bb) ? ["min"] : /^(?:seconds?|secs?)$/.test(bb) ? ["sec"] : [bb.length > 3 &&  … [truncated]
+         }
+ 
+         function Im(bb, Lb) {
+           let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+           const Yb = jm(bb),
+             Vb = jm(Lb);
+           return Yb.size >= 2 && Yb.size >= Qb * Vb.size && [...Yb].every((bb => Vb.has(bb)))
+         }
+ 
+         function Em(bb) {
+           var Lb, Qb;
+           return void 0 === bb ? null : null !== (Lb = null === (Qb = /\bapi\.(\w+)/.exec(bb)) || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Lb ? Lb : null
+ ... (59 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21916-L21922` → after: `L9124-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9124-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L9124-L9134) · [Before (L21916-L21922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21916-L21922)

```diff
-         }), (0, qs.jsx)("div", {
-           className: "TutorialSpotlightBackdrop",
-           style: {
-             top: ks,
-             left: Ps,
-             right: 0,
-             height: os - ks
+         }
+ 
+         function ym(bb) {
+           const Lb = new Map;
+           for (const {
+               name: Hb
+             }
+             of bb) {
+             var Qb, Yb, Vb;
+             const bb = null !== (Qb = null === (Yb = cm(Hb)) || void 0 === Yb ? void 0 : Yb.key) && void 0 !== Qb ? Qb : Hb;
+             Lb.set(bb, (null !== (Vb = Lb.get(bb)) && void 0 !== Vb ? Vb : 0) + 1)
```

#### 370. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21924-L21966` → after: `L9136-L9175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9136-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L9136-L9175) · [Before (L21924-L21966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21924-L21966)

```diff
-         })]
-       })
-     }
- 
-     function us(ss) {
-       let {
-         target: Cs,
-         placement: ts,
-         boxRef: ks,
-         className: zs,
-         spotlight: ps = !0,
-         spotlightMargin: xs = As,
-         children: Ds
-       } = ss;
-       const {
-         getArrowProps: fs,
- ... (27 more removed lines; see GitHub link above)
+           return Lb
+         }
+ 
+         function Wm(bb, Lb) {
+           var Qb;
+           const Yb = null === (Qb = cm(bb)) || void 0 === Qb ? void 0 : Qb.key;
+           return void 0 !== Yb && 1 === Lb.get(Yb) ? Yb : null
+         }
+ 
+         function Dm(bb) {
+           const Lb = bb.trim();
+           return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Lb) ? Number(Lb.replace(/_/g, "")) : null
+         }
+ 
+         function Um(bb) {
+           const {
+ ... (24 more added lines; see GitHub link above)
```

#### 371. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21968-L22065` → after: `L9177-L9231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9177-L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L9177-L9231) · [Before (L21968-L22065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L21968-L22065)

```diff
-         }), [ss, Cs]), ts
-       }(Cs, ps);
-       (0, Es.useEffect)((() => {
-         null === ws || void 0 === ws || ws()
-       }), [Xs, ws]), (0, Es.useEffect)((() => {
-         if (ps || !Cs || !ws) return;
-         const ss = new ResizeObserver((() => {
-           ws()
-         }));
-         return ss.observe(Cs), Cs.parentElement && ss.observe(Cs.parentElement), () => {
-           ss.disconnect()
-         }
-       }), [Cs, ps, ws]), (0, Es.useEffect)((() => {
-         ps && (null === Cs || void 0 === Cs || Cs.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
- ... (82 more removed lines; see GitHub link above)
+         }
+         const bA = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
+           LA = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
+           QA = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
+           YA = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
+           VA = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
+ 
+         function HA(bb, Lb) {
+           return bb === Lb || Lb.startsWith(`${bb}.`)
+         }
+         const SA = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
+           rA = /[\u0000-\u001f\u007f-\u009f]/g;
+ 
+         function fA(bb, Lb) {
+           const Qb = bb.replace(SA, "").replace(rA, " ").replace(/\s+/g, " ").trim();
+           return Qb.length > Lb ? `${mA(Qb,Lb-1).trimEnd()}\u2026` : Qb
+ ... (39 more added lines; see GitHub link above)
```

#### 372. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22067-L22095` → after: `L9233-L26559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR9233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L9233-L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L9233-L26559) · [Before (L22067-L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L22067-L22095)

```diff
-           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
-         };
-         return os.add(ss), Ps(), () => {
-           os.delete(ss) && Ps()
-         }
-       }(Cs) : void 0), [ss, Cs]), (0, ks.useEffect)((() => {
-         ss && Ps()
-       }), [ss, ts])
-     }
- 
-     function zs() {
-       const ss = [];
-       for (const {
-           element: ts
-         }
-         of os) {
- ... (13 more removed lines; see GitHub link above)
+             sources: .08,
+             events: .38,
+             codeOnlyEvents: .08,
+             callbacks: .15,
+             playerText: .17,
+             constants: .1,
+             notes: .04
+           },
+           NA = .15,
+           sA = 100,
+           xA = "Messages my game sends";
+ 
+         function zA(bb) {
+           return bb.map((bb => {
+                   let {
+                     text: Lb,
+ ... (17311 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22097-L22135` → after: `L26561-L26653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26561-L26653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26561-L26653) · [Before (L22097-L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L22097-L22135)

```diff
-     function hs(ss) {
-       return Es.add(ss), () => {
-         Es.delete(ss)
-       }
-     }
-   },
-   39789: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Es
-     });
-     var ks = ts(2418),
-       os = ts(1762);
- 
-     function Es(ss) {
-       (0, ks.c)("shotDamageToShow", ss), (0, os.e)("yourAttackHit", ss), (0, os.e)("localGunHitmarker", ss), (0, os.e)("damagedByOtherPlayer", ss)
-     }
- ... (23 more removed lines; see GitHub link above)
+                             function Yy(bb) {
+                               let {
+                                 text: Lb,
+                                 context: Qb
+                               } = bb;
+                               const {
+                                 t: Vb,
+                                 worldCode: Hb
+                               } = Qb, Sb = function(bb, Lb) {
+                                 if (null === Lb || void 0 === Lb || bb.length > Jm || !bb.includes("api.")) return null;
+                                 const Qb = new Set([...bb.matchAll(Qm)].map((bb => {
+                                   let [Lb] = bb;
+                                   return Lb
+                                 })));
+                                 if (Qb.size > 1 || 0 === Qb.size && !Pm.test(bb)) return null;
+                                 const Yb = 1 === Qb.size ? [...Qb][0] : "onPlayerJoin",
+ ... (77 more added lines; see GitHub link above)
```

#### 374. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22137-L23694` → after: `L26655-L26671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26655-L26671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26655-L26671) · [Before (L22137-L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L22137-L23694)

```diff
-     function Ps(ss) {
-       let {
-         pressesOnPointerDown: Cs = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const ts = (0, ks.useRef)(ss);
-       ts.current = ss;
-       const Es = (0, ks.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: Cs,
-         release: () => {
-           ts.current()
-         }
-       });
-       (0, ks.useEffect)((() => {
-         const ss = Es.current;
- ... (1542 more removed lines; see GitHub link above)
+                             function Sy(bb) {
+                               let {
+                                 command: Lb,
+                                 t: Qb
+                               } = bb;
+                               return (0, pb.jsxs)("span", {
+                                 className: "StudioAiMissingCommand",
+                                 title: Qb(Vy),
+                                 children: [(0, pb.jsx)(Nb.b, {
+                                   name: "triangle-exclamation",
+                                   "aria-hidden": !0
+                                 }), " ", (0, pb.jsx)(Hy, {
+                                   command: Lb,
+                                   t: Qb
+                                 })]
+                               })
+ ... (1 more added lines; see GitHub link above)
```

#### 375. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L23696-L23698` → after: `L26673-L26689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26673-L26689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26673-L26689) · [Before (L23696-L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L23696-L23698)

```diff
-     function Ds() {
-       return (0, os.d)() ? null : xs
-     }
+                             function ry(bb) {
+                               var Lb;
+                               let {
+                                 given: Qb,
+                                 t: Yb
+                               } = bb;
+                               return (0, pb.jsxs)("span", {
+                                 className: "StudioAiAlreadyGiven",
+                                 title: null !== (Lb = Qb.line) && void 0 !== Lb ? Lb : `"${Qb.text}"`,
+                                 children: [(0, pb.jsx)(Nb.b, {
+                                   name: "layer-group",
+                                   "aria-hidden": !0
+                                 }), " ", Yb("Your code already gives this in"), " ", (0, pb.jsx)("code", {
+                                   children: Qb.where
+                                 })]
+                               })
+ ... (1 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L23700-L23837` → after: `L26691-L26717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26691-L26717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26691-L26717) · [Before (L23700-L23837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L23700-L23837)

```diff
-     function qs(ss) {
-       return xs = ss, ks.j.vx(ps), () => {
-         xs === ss && (xs = null, ks.j.vx(ps))
-       }
-     }
-   },
-   40040: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ot,
-       f: () => Pt
-     });
-     var ks = ts(3402),
-       os = ts(707),
-       Es = ts(2869),
-       Ps = ts(2915),
-       Os = ts.n(Ps);
- ... (122 more removed lines; see GitHub link above)
+                             function fy(bb) {
+                               let {
+                                 names: Lb,
+                                 isOlder: Qb,
+                                 t: Yb
+                               } = bb;
+                               const Vb = oy(Lb.map((bb => {
+                                   let {
+                                     name: Lb
+                                   } = bb;
+                                   return `"${Lb}"`
+                                 })), Yb),
+                                 Hb = Lb.every((bb => {
+                                   let {
+                                     isPlace: Lb
+                                   } = bb;
+ ... (11 more added lines; see GitHub link above)
```

#### 377. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L23839-L24519` → after: `L26719-L26733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR26719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L26719-L26733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/112.js#L26719-L26733) · [Before (L23839-L24519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/112.js#L23839-L24519)

```diff
-     function is(ss, Cs) {
-       return {
-         type: "record",
-         name: ss,
-         fields: [{
-           name: "x",
-           type: Cs
-         }]
-       }
-     }
-     const rs = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "OtherEntityDeltaEntry",
-           fields: [{
- ... (665 more removed lines; see GitHub link above)
+                             function my(bb) {
+                               let {
+                                 awarded: Lb,
+                                 isOlder: Qb,
+                                 t: Yb
+                               } = bb;
+                               const Vb = Qb ? "badge" === Lb.kind ? `${Yb("Your game already has the")} "${Lb.name}" ${Yb("badge")}` : `${Yb("Your game already sends")} "${Lb.name}"` : "badge" === Lb.kind ? Yb("You already have this badge.") : Yb("You already have this message.") … [truncated]
+                               return (0, pb.jsxs)("span", {
+                                 className: "StudioAiAlreadyGiven",
+                                 children: [(0, pb.jsx)(Nb.b, {
+                                   name: "layer-group",
+                                   "aria-hidden": !0
+                                 }), " ", Vb]
+                               })
+                             }
```
