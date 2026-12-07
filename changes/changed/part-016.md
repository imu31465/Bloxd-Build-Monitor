# Changed — Bundle Modifications Report (Part 016 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `16 / 82` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L71-L82` → after: `L579-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L579-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L579-L600) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L71-L82)

```diff
-         ss.inputsmgr = Cs
-       }
-       parse(ss) {
-         const Cs = ss.inputsmgr;
-         if (Cs) {
-           this.clear();
-           for (const ss in Cs) {
-             const ts = Ps[ss];
-             if (ts) {
-               const ks = Cs[ss],
-                 Es = os.c.Parse((() => new ts), ks, null);
-               this.add(Es)
+       }(xb, sb, gb), pb = (bb, Lb) => {
+         var Qb, Yb;
+         const Hb = bb.toLowerCase(),
+           Sb = Nb.get(Hb),
+           mb = Vb.here.find((bb => bb.name.toLowerCase() === Hb)),
+           Xb = Vb.refused.find((bb => bb.name.toLowerCase() === Hb)),
+           Gb = null !== (Qb = null === Ab || void 0 === Ab ? void 0 : Ab(bb)) && void 0 !== Qb ? Qb : null;
+         let Tb = null;
+         Gb ? Tb = (0, ob.jsx)(jb, {
+           status: Gb
+         }) : Xb ? Tb = Kb(Fb, wb.code, "lobbyManage:triedToJoinAgo", Xb.at, Date.now()) : Sb && mb ? Tb = Fb("lobbyManage:friendHere") : Sb ? Tb = "online" === Sb.place ? Fb("lobbyManage:friendOnline") : Fb("lobbyManage:friend") : mb && (Tb = Fb("lobbyManage:hereStatus"));
+         let kb = null !== (Yb = null === Sb || void 0 === Sb ? void 0 : Sb.friend) && void 0 !== Yb ? Yb : (0, Pb.j)(bb, null);
+         return !Sb && null !== mb && void 0 !== mb && mb.id && (kb = (0, zb.i)(mb.id, mb.name).playerSocialPreview), (0, ob.jsx)(Ub.e, {
+           playerSocialPreview: kb,
+           isFriend: void 0 !== Sb,
+           hideFriendBadge: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L85-L91` → after: `L603-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L603-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L603-L616) · [Before (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L85-L91)

```diff
-         } else
-           for (const ts in this.attached) {
-             const Cs = Ps[this.attached[ts].getClassName()];
-             if (Cs) {
-               const ks = os.c.Parse((() => new Cs), ss, null);
-               this.remove(this.attached[ts]), this.add(ks)
-             }
+         }, Hb)
+       }, Mb = [...eb.added, ...eb.refused];
+       return (0, ob.jsxs)("div", {
+         className: "LobbyManageBox",
+         children: [(0, ob.jsx)(kb.e, {
+           label: Fb("worldSocial:whitelist"),
+           meta: Sb.length
+         }), (0, ob.jsx)(Zb.b, {
+           label: Fb("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: Fb("socialBar:enterPlayerName"),
+           onSubmit: async bb => {
+             const Lb = await mb(bb);
+             return Lb.ok && Jb((Lb => [bb, ...Lb])), Lb
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L93` → after: `L618-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L618-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L618-L638) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L93)

```diff
-       }
+         }), Mb.length > 0 && (0, ob.jsx)("div", {
+           className: "PlayerRows",
+           children: Mb.map(((bb, Lb) => pb(bb, Mb.length - Lb)))
+         }), (0, ob.jsx)(Ib, {
+           names: eb.listed,
+           cap: 8,
+           filterFrom: 8,
+           moreLabel: Fb("lobbyManage:allOnWhitelist", {
+             count: eb.listed.length
+           }),
+           renderRow: pb
+         }), (0, ob.jsx)(Ib, {
+           names: eb.suggested,
+           cap: 8,
+           filterFrom: null,
+           moreLabel: Fb("lobbyManage:allCount", {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L95-L140` → after: `L640-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L640-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L640-L802) · [Before (L95-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L95-L140)

```diff
-   },
-   43803: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks.e
-     });
-     var ks = ts(43808);
-     (0, ks.h)()
-   },
-   43808: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ps,
-       h: () => Ds
-     });
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(40170),
- ... (30 more removed lines; see GitHub link above)
+ 
+     function Rb(bb) {
+       let {
+         manage: Lb,
+         listing: Qb
+       } = bb;
+       const {
+         t: Yb
+       } = (0, Xb.F)(), Hb = (bb, Qb) => ((0, Vb.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: bb
+       }), Lb.send({
+         type: "setListing",
+         field: bb,
+         value: Qb
+       }, `listing:${bb}`)), Sb = bb => {
+ ... (147 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L142-L144` → after: `L804-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L804-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L804-L1060) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L142-L144)

```diff
-           transferToNodeMaterialEffect(ss, Cs) {
-             const ts = Es.r.Normalize(this.direction);
-             return ss.setFloat3(Cs, ts.x, ts.y, ts.z), this
+         }), Qb
+       }, zb = (bb, Lb) => {
+         null !== Lb && "error" in Lb && Qb.showStatus(bb, {
+           ok: !1,
+           text: [rb(Lb.error)]
+         })
+       }, Pb = async bb => {
+         if (null === fb || bb === fb.visibility) return;
+         (0, Vb.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: bb
+         });
+         const Lb = "whitelist" === bb ? (0, Wb.d)((0, Wb.h)(Gb.friends, Hb, ib.here.map((bb => bb.name))), (0, Db.d)(Hb), fb.whitelist) : [],
+           Qb = await xb({
+             setVisibility: bb
+           }, (Lb => ({
+ ... (241 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L146-L147` → after: `L1062-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1062-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1062-L1168) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L146-L147)

```diff
-           computeWorldMatrix() {
-             return this._worldMatrix || (this._worldMatrix = Es.b.Identity()), this._worldMatrix
+         }), "action" === Qb.kind && (0, ob.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [kb.length > 3 && (0, ob.jsx)(gb.e, {
+             options: kb,
+             value: {
+               value: "",
+               label: null !== Tb && void 0 !== Tb ? Tb : wb
+             },
+             disabled: Hb,
+             revealOnOpen: !0,
+             onChange: bb => {
+               Fb(bb.value)
+             }
+           }), kb.length > 0 && kb.length <= 3 && kb.map((bb => (0, ob.jsx)(Nb.f, {
+             className: "SmallTextLight",
+             disabled: Hb,
+ ... (91 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L149-L150` → after: `L1170-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1170-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1170-L1230) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L149-L150)

```diff
-           getTypeID() {
-             return Os.c.LIGHTTYPEID_HEMISPHERICLIGHT
+         }));
+         return {
+           group: Yb,
+           title: Vb,
+           items: Hb
+         }
+       }))
+     }
+ 
+     function FL(bb) {
+       return bb.flatMap((bb => {
+         let {
+           items: Lb
+         } = bb;
+         return Lb.flatMap((bb => {
+           let {
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L152-L153` → after: `L1232-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1232-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1232-L1357) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L152-L153)

```diff
-           prepareLightSpecificDefines(ss, Cs) {
-             ss["HEMILIGHT" + Cs] = !0
+         }, `rule:${bb.key}`, void 0 === Yb ? Hb("lobbyManage:setJustNow") : void 0)
+       }), [Lb, Hb]), sb = bb => {
+         const Qb = `rule:${bb.key}`;
+         return (0, ob.jsx)(rL, {
+           rule: bb,
+           value: mb(bb),
+           status: Lb.statusOf(Qb),
+           pending: Lb.isPending(Qb),
+           hiddenNames: Sb,
+           Uy: ab,
+           onAction: Nb
+         }, bb.key)
+       };
+       return (0, ob.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: Fb.map((bb => {
+ ... (110 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L155-L186` → after: `L1359-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1359-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1359-L1384) · [Before (L155-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L155-L186)

```diff
-         }, (() => {
-           const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(zs[Symbol.metadata] ?? null) : void 0;
-           Cs = [(0, os.f)()], ts = [(0, os.A)()], (0, ks.h)(null, null, Cs, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: ss => "groundColor" in ss,
-               get: ss => ss.groundColor,
-               set: (ss, Cs) => {
-                 ss.groundColor = Cs
-               }
-             },
-             metadata: Es
-           }, hs, ps), (0, ks.h)(null, null, ts, {
- ... (16 more removed lines; see GitHub link above)
+         }), [Qb, Hb]), Hb ? 1 / 0 : Qb
+       }(1, eb.length), pb = eb.slice(0, Kb), Mb = new Set(pb), jb = Kb < eb.length, Ib = jb ? pb.filter((bb => "rules" === bb)).length * GL : 1 / 0, Eb = (0, Yb.useRef)(bb.focusRequest);
+       Eb.current = bb.focusRequest;
+       const Ob = bb => {
+           lb.current = bb, Tb(bb)
+         },
+         Bb = () => {
+           var bb, Lb;
+           fb.current.style.scrollPaddingTop = `${null!==(bb=null===(Lb=Ab.current)||void 0===Lb?void 0:Lb.offsetHeight)&&void 0!==bb?bb:0}px`
+         },
+         hb = bb => {
+           const Lb = fb.current,
+             Qb = Fb.current.get(bb);
+           if (void 0 === Qb) return;
+           const Yb = document.activeElement,
+             Vb = Eb.current,
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L189-L191` → after: `L1459-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1459-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1459-L1493) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L189-L191)

```diff
-         })(), ss
-       })(),
-       xs = !1;
+         }), (0, ob.jsx)("div", {
+           ref: mb,
+           className: wb()("LobbyManageInner", {
+             Staging: jb
+           }),
+           children: Hb.filter((bb => Mb.has(bb))).map((Lb => {
+             const Qb = Lb === Gb;
+             return (0, ob.jsxs)("section", {
+               ref: bb => {
+                 bb ? Fb.current.set(Lb, bb) : Fb.current.delete(Lb)
+               },
+               className: "LobbyManageSection",
+               "data-pad-initial-area": Qb || void 0,
+               children: [Hb.length > 1 && (0, ob.jsx)("div", {
+                 className: "LobbyManageSectionHeading",
+                 "data-pad-focusable": Qb || void 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L193-L194` → after: `L1495-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1495-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1495-L1556) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L193-L194)

```diff
-     function Ds() {
-       xs || (xs = !0, zs.e.AddNodeConstructor("Light_Type_3", ((ss, Cs) => () => new ps(ss, Es.r.Zero(), Cs))), (0, hs.g)("BABYLON.HemisphericLight", ps))
+     function aL(bb) {
+       return void 0 === (null === bb || void 0 === bb ? void 0 : bb.page) ? null : {
+         page: bb.page,
+         seq: bb.seq
+       }
+     }
+ 
+     function lL(bb) {
+       let {
+         leaderboard: Lb
+       } = bb;
+       const Qb = function() {
+           const bb = (0, fb.j)("lobbyManage"),
+             [Lb, Qb] = (0, Yb.useReducer)((bb => bb + 1), 0),
+             [Vb] = (0, Yb.useState)((() => new mb.d(Qb)));
+           return (0, Yb.useEffect)((() => {
+ ... (46 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L197-L205` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1559) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L197-L205)

```diff
-   40275: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       Color3: () => ks.c,
-       d: () => ks.f
-     });
-     var ks = ts(40282);
-     (0, ks.g)()
-   },
-   40833: (ss, Cs, ts) => {
+   40020: (bb, Lb, Qb) => {
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L207` → after: `L1561-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1561-L1562) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L207)

```diff
-       e: () => os
+       d: () => Ab,
+       f: () => fb
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L209` → after: `L1564-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1564-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1564-L1597) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L209)

```diff
-     var ks = ts(40841);
+     var Yb = Qb(1852),
+       Vb = Qb(2454),
+       Hb = Qb(2415);
+     const Sb = 1e4;
+     let rb = 0;
+ 
+     function fb(bb) {
+       const Lb = ++rb;
+       return new Promise((Qb => {
+         const rb = Lb => {
+             fb(), clearTimeout(mb), !1 === (null === Lb || void 0 === Lb ? void 0 : Lb.ok) && (0, Yb.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: bb.type
+             }), Qb(Lb)
+           },
+           fb = Vb.b.subscribe("lobbyManage", (bb => {
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L211-L234` → after: `L1599-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1599-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1599-L1601) · [Before (L211-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L211-L234)

```diff
-       static GetPlanes(ss) {
-         const Cs = [];
-         for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
-         return os.GetPlanesToRef(ss, Cs), Cs
-       }
-       static GetNearPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
-       }
-       static GetFarPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
-       }
-       static GetLeftPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[0], Cs.normal.y = ts[7] + ts[4], Cs.normal.z = ts[11] + ts[8], Cs.d = ts[15] + ts[12], Cs.normalize()
- ... (8 more removed lines; see GitHub link above)
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fb;
+         this.onChange = bb, this.sendAction = Lb, this.pending = new Map, this.statuses = new Map
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L236-L238` → after: `L1603-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1603-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1603-L1637) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L236-L238)

```diff
-       static GetBottomPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[1], Cs.normal.y = ts[7] + ts[5], Cs.normal.z = ts[11] + ts[9], Cs.d = ts[15] + ts[13], Cs.normalize()
+       send(bb, Lb, Qb) {
+         var Yb;
+         return this.statuses.delete(Lb), this.pending.set(Lb, (null !== (Yb = this.pending.get(Lb)) && void 0 !== Yb ? Yb : 0) + 1), this.sendAction(bb).then((bb => {
+           var Yb;
+           const Vb = null !== bb && void 0 !== bb ? bb : {
+               requestId: -1,
+               ok: !1,
+               message: mb
+             },
+             Hb = (null !== (Yb = this.pending.get(Lb)) && void 0 !== Yb ? Yb : 1) - 1;
+           Hb > 0 ? this.pending.set(Lb, Hb) : this.pending.delete(Lb);
+           const Sb = !Vb.ok || Vb.message.length > 0 ? Vb.message : null === Qb ? null : [Qb];
+           return null !== Sb && this.statuses.set(Lb, {
+             ok: Vb.ok,
+             text: Sb,
+             until: Date.now() + 4e3
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L240-L241` → after: `L1639-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1639-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1639-L1644) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L240-L241)

```diff
-       static GetPlanesToRef(ss, Cs) {
-         os.GetNearPlaneToRef(ss, Cs[0]), os.GetFarPlaneToRef(ss, Cs[1]), os.GetLeftPlaneToRef(ss, Cs[2]), os.GetRightPlaneToRef(ss, Cs[3]), os.GetTopPlaneToRef(ss, Cs[4]), os.GetBottomPlaneToRef(ss, Cs[5])
+       statusOf(bb, Lb) {
+         const Qb = this.statuses.get(bb);
+         return !Qb || Qb.until <= Lb ? null : {
+           ok: Qb.ok,
+           text: Qb.text
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L243-L246` → after: `L1646-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1646-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1646-L1647) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L243-L246)

```diff
-       static IsPointInFrustum(ss, Cs) {
-         for (let ts = 0; ts < 6; ts++)
-           if (Cs[ts].dotCoordinate(ss) < 0) return !1;
-         return !0
+       isPending(bb) {
+         return this.pending.has(bb)
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L250` → after: `L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1651) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L250)

```diff
-   40841: (ss, Cs, ts) => {
+   40028: (bb, Lb, Qb) => {
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L252` → after: `L1653-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1653-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1653-L1659) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L252)

```diff
-       c: () => os
+       d: () => rb,
+       g: () => Fb,
+       h: () => Ab,
+       j: () => mb,
+       n: () => Sb,
+       o: () => Yb,
+       r: () => Hb
```

#### 27. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L254-L319` → after: `L1661-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1661-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1661-L1676) · [Before (L254-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L254-L319)

```diff
-     var ks = ts(40170);
-     class os {
-       constructor(ss, Cs, ts, os) {
-         this.normal = new ks.r(ss, Cs, ts), this.d = os
-       }
-       xOs() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let ss = this.normal.getHashCode();
- ... (50 more removed lines; see GitHub link above)
+     const Yb = 2;
+ 
+     function Vb(bb, Lb, Qb) {
+       const Yb = bb.filter((bb => bb.name !== Lb)),
+         Vb = Yb.filter((bb => "none" === bb.role)).sort(((bb, Lb) => Lb.at - bb.at)),
+         Hb = Yb.filter((bb => "none" !== bb.role)).sort(((bb, Lb) => Qb.indexOf(bb.role) - Qb.indexOf(Lb.role) || Lb.at - bb.at));
+       return [...bb.some((bb => bb.name === Lb)) && null !== Lb ? [Lb] : [], ...[...Vb, ...Hb].map((bb => bb.name))]
+     }
+ 
+     function Hb(bb, Lb) {
+       const Qb = bb.banned.map((bb => bb.name)),
+         Yb = new Set(Qb);
+       return {
+         here: Vb(bb.here, Lb, bb.roles.map((bb => bb.role))),
+         away: bb.away.filter((bb => !Yb.has(bb.name))).map((bb => bb.name)),
+         banned: Qb
```

#### 28. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L321-L323` → after: `L1678-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1678-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1678-L1691) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L321-L323)

```diff
-       static FromPositionAndNormal(ss, Cs) {
-         const ts = new os(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(ss, Cs, ts)
+     }
+ 
+     function Sb(bb, Lb, Qb) {
+       const Yb = new Set([...bb.here, ...bb.away, ...bb.banned]),
+         Vb = Hb(Lb, Qb),
+         Sb = Lb => {
+           const Qb = Vb[Lb].filter((bb => !Yb.has(bb)));
+           for (const bb of Qb) Yb.add(bb);
+           return [...bb[Lb], ...Qb]
+         };
+       return {
+         here: Sb("here"),
+         away: Sb("away"),
+         banned: Sb("banned")
```

#### 29. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L325-L326` → after: `L1693-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1693-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1693-L1711) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L325-L326)

```diff
-       static FromPositionAndNormalToRef(ss, Cs, ts) {
-         return ts.normal.UW(Cs), ts.normal.normalize(), ts.d = -ss.dot(ts.normal), ts
+     }
+ 
+     function rb(bb, Lb) {
+       const Qb = bb.here.find((bb => bb.name === Lb));
+       if (Qb) return {
+         section: "here",
+         player: Qb
+       };
+       const Yb = bb.banned.find((bb => bb.name === Lb));
+       if (Yb) return {
+         section: "banned",
+         bannedAt: Yb.at
+       };
+       const Vb = bb.away.find((bb => bb.name === Lb));
+       return Vb ? {
+         section: "away",
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L328-L330` → after: `L1713-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1713-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1713-L1743) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L328-L330)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(ss, Cs, ts) {
-         const os = -(Cs.x * ss.x + Cs.y * ss.y + Cs.z * ss.z);
-         return ks.r.Dot(ts, Cs) + os
+     }
+     const fb = {
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
+ 
+     function mb(bb) {
+       const Lb = bb.can.roles.filter((Lb => "none" !== Lb || "none" !== bb.role));
+       return Lb.some((Lb => Lb !== bb.role)) ? Lb : []
+     }
+ 
+     function Ab(bb, Lb) {
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L333-L346` → after: `L1746-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1746-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1746-L1749) · [Before (L333-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L333-L346)

```diff
-     os._TmpMatrix = ks.b.Identity()
-   },
-   40163: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       Matrix: () => ks.b,
-       Quaternion: () => ks.d,
-       RegisterMathVector: () => ks.g,
-       TmpVectors: () => ks.j,
-       Vector2: () => ks.n,
-       pH: () => ks.r,
-       Vector4: () => ks.u
-     });
-     var ks = ts(40170);
-     (0, ks.g)()
+ 
+     function Fb(bb, Lb) {
+       return bb.here.filter((bb => bb.name !== Lb && "none" === bb.role && bb.can.kick)).length
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L348` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1751) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L348)

```diff
-   41185: (ss, Cs, ts) => {
+   40285: (bb, Lb, Qb) => {
```

#### 33. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L350` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1753) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L350)

```diff
-       c: () => ks
+       b: () => Fb
```

#### 34. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L352-L364` → after: `L1755-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1755-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1755-L1822) · [Before (L352-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L352-L364)

```diff
-     class ks {
-       constructor(ss, Cs, ts, ks) {
-         this.x = ss, this.y = Cs, this.width = ts, this.height = ks
-       }
-       toGlobal(ss, Cs) {
-         return new ks(this.x * ss, this.y * Cs, this.width * ss, this.height * Cs)
-       }
-       toGlobalToRef(ss, Cs, ts) {
-         return ts.x = this.x * ss, ts.y = this.y * Cs, ts.width = this.width * ss, ts.height = this.height * Cs, this
-       }
-       clone() {
-         return new ks(this.x, this.y, this.width, this.height)
-       }
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(2100),
+       rb = Qb(1811),
+       fb = Qb(1821),
+       mb = Qb(1729),
+       Ab = Qb(1569);
+ 
+     function Fb(bb) {
+       let {
+         label: Lb,
+         icon: Qb,
+         placeholder: Vb,
+         onSubmit: Fb
+       } = bb;
+ ... (52 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L367` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1825) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L367)

```diff
-   43947: (ss, Cs, ts) => {
+   40275: (bb, Lb, Qb) => {
```

#### 36. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L371-L375` → after: `L1829-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1829-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1829-L1841) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L371-L375)

```diff
-     var ks = ts(40170),
-       os = ts(40282),
-       Es = ts(43954),
-       Ps = ts(43967),
-       Os = ts(43986);
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(1477),
+       rb = Qb(1729),
+       fb = Qb(1569);
+     const mb = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+       },
+       Ab = ["unlisted", "public", "whitelist", "private"];
```

#### 37. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L378-L427` → after: `L1844-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1844-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1844-L1894) · [Before (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L378-L427)

```diff
-       let Cs = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const ts = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         Es = [],
-         zs = ss.width || ss.size || 1,
-         hs = ss.height || ss.size || 1,
-         ps = ss.depth || ss.size || 1,
-         xs = ss.wrap || !1;
-       let Ds = void 0 === ss.topBaseAt ? 1 : ss.topBaseAt,
-         qs = void 0 === ss.bottomBaseAt ? 0 : ss.bottomBaseAt;
-       Ds = (Ds + 4) % 4, qs = (qs + 4) % 4;
-       let fs = [2, 0, 3, 1][Ds],
-         Hs = [2, 0, 1, 3][qs],
-         Ts = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (xs) {
-         Cs = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Ts = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let ss = [
- ... (34 more removed lines; see GitHub link above)
+       let {
+         visibility: Lb,
+         onPick: Qb
+       } = bb;
+       const {
+         t: Vb
+       } = (0, Sb.F)(), Fb = (0, Yb.useRef)([]);
+       return (0, fb.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": Vb("worldSocial:whoCanJoin"),
+         children: Ab.map(((bb, Yb) => {
+           const Sb = bb === Lb;
+           return (0, fb.jsxs)("button", {
+             ref: bb => {
+               Fb.current[Yb] = bb
+ ... (35 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L431-L435` → after: `L1907-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1907-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1907-L1943) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L431-L435)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const ks = new Es.b(ss, ts);
-       Cs.sideOrientation = Es.b._GetDefaultSideOrientation(Cs.sideOrientation), ks._originalBuilderSideOrientation = Cs.sideOrientation;
-       return zs(Cs).applyToMesh(ks, Cs.updatable), ks
+       let {
+         pF: Lb,
+         children: Qb,
+         ...rb
+       } = bb;
+       const {
+         t: fb
+       } = (0, Yb.F)();
+       return (0, Sb.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           Lb.onChange(!Lb.on)
+         },
+         children: (0, Sb.jsx)(Vb.h, {
+           ...rb,
+           opensProfileCard: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L446` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1946) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L446)

```diff
-   44009: (ss, Cs, ts) => {
+   40269: (bb, Lb, Qb) => {
```

#### 40. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L448` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1948) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L448)

```diff
-       c: () => xs
+       d: () => Tb
```

#### 41. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L450-L455` → after: `L1950-L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1950-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1950-L1961) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L450-L455)

```diff
-     var ks = ts(40170),
-       os = ts(43954),
-       Es = ts(43967),
-       Ps = ts(44016),
-       Os = ts(43716),
-       zs = ts(41872);
+     var Yb = Qb(73),
+       Vb = Qb(1477),
+       Hb = Qb(2033),
+       Sb = Qb(111),
+       rb = Qb(23),
+       fb = Qb(1852),
+       mb = Qb(4687),
+       Ab = Qb(5786),
+       Fb = Qb(36664),
+       wb = Qb(1811),
+       Xb = Qb(1729),
+       Gb = Qb(1569);
```

#### 42. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L458-L480` → after: `L1964-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1964-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1964-L1996) · [Before (L458-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L458-L480)

```diff
-       const Cs = [],
-         ts = [],
-         ks = ss.lines,
-         os = ss.colors,
-         Ps = [];
-       let Os = 0;
-       for (let Es = 0; Es < ks.length; Es++) {
-         const ss = ks[Es];
-         for (let ks = 0; ks < ss.length; ks++) {
-           const {
-             x: zs,
-             y: hs,
-             z: ps
-           } = ss[ks];
-           if (ts.push(zs, hs, ps), os) {
-             const ss = os[Es],
- ... (7 more removed lines; see GitHub link above)
+       let {
+         worldCode: Lb,
+         message: Qb,
+         discordInvite: Tb
+       } = bb;
+       const {
+         t: kb
+       } = (0, Vb.F)(), {
+         isTouchScreen: ib
+       } = (0, rb.m)(["isTouchScreen"]), ab = Sb.featureFlags.canUseInviteLinks, lb = (0, Fb.h)(ab && null === Qb), [Nb, sb] = (0, mb.k)(), xb = (0, Yb.useRef)(null);
+       if (null !== Qb) return (0, Gb.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, Gb.jsx)(Xb.b, {
+           name: "lock"
+         }), (0, Gb.jsx)("span", {
+           children: Qb
+ ... (17 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L482-L507` → after: `L1998-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L1998-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L1998-L2028) · [Before (L482-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L482-L507)

```diff
-           ks > 0 && (Cs.push(Os - 1), Cs.push(Os)), Os++
-         }
-       }
-       const zs = new Es.e;
-       return zs.indices = Cs, zs.positions = ts, os && (zs.colors = Ps), zs
-     }
- 
-     function ps(ss) {
-       const Cs = ss.dashSize || 3,
-         ts = ss.gapSize || 1,
-         os = ss.dashNb || 200,
-         Ps = ss.points,
-         Os = [],
-         zs = [],
-         hs = ks.r.Zero();
-       let ps, xs, Ds, qs = 0,
- ... (10 more removed lines; see GitHub link above)
+         }), (0, Gb.jsxs)(wb.e, {
+           className: "WorldSocialCopy",
+           disabled: null === zb,
+           onClick: () => {
+             null !== zb && (0, mb.g)(zb, {
+               useShareSheet: Pb,
+               onOutcome: bb => {
+                 if ((0, fb.reportAnalyticsClick)({
+                     id: "world_social.copy_link",
+                     value: "copied" !== bb || ab ? bb : "code"
+                   }), "copied" === bb) sb();
+                 else if ("failed" === bb) {
+                   var Lb;
+                   null === (Lb = xb.current) || void 0 === Lb || Lb.focus(), Hb.h.showMessage({
+                     translationKey: "partyBar:copyFailed"
+                   })
+ ... (15 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L511-L523` → after: `L2047-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2047-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2047-L2055) · [Before (L511-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L511-L523)

```diff
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const ks = Cs.instance,
-         os = Cs.lines,
-         Es = Cs.colors;
-       if (ks) {
-         const ss = ks.getVerticesData(Os.m.PositionKind);
-         let Cs, ts;
-         Es && (Cs = ks.getVerticesData(Os.m.ColorKind));
-         let Ps = 0,
-           zs = 0;
-         for (let ks = 0; ks < os.length; ks++) {
-           const Os = os[ks];
-           for (let os = 0; os < Os.length; os++) ss[Ps] = Os[os].x, ss[Ps + 1] = Os[os].y, ss[Ps + 2] = Os[os].z, Es && Cs && (ts = Es[ks], Cs[zs] = ts[os].r, Cs[zs + 1] = ts[os].g, Cs[zs + 2] = ts[os].b, Cs[zs + 3] = ts[os].a, zs += 4), Ps += 3
+       var Qb;
+       return {
+         isError: !1,
+         name: bb,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== Lb && void 0 !== Lb ? Lb : {},
+         nameColour: null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.nameColour) && void 0 !== Qb ? Qb : Yb.d,
+         location: {
+           status: "offline"
```

#### 45. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L532-L542` → after: `L2060-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2060-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2060-L2103) · [Before (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L532-L542)

```diff
-     function Ds(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const ks = Cs.colors ? [Cs.colors] : null;
-       return xs(ss, {
-         lines: [Cs.points],
-         updatable: Cs.updatable,
-         instance: Cs.instance,
-         colors: ks,
-         useVertexAlpha: Cs.useVertexAlpha,
-         material: Cs.material
-       }, ts)
+     function wb(bb) {
+       let {
+         player: Lb,
+         isFriend: Qb = !1,
+         status: Yb,
+         showLocation: fb = void 0 === Yb,
+         pF: Fb,
+         onSendFriendRequest: wb,
+         actions: Xb,
+         zIndex: Gb
+       } = bb;
+       const {
+         t: Tb
+       } = (0, Vb.F)();
+       let kb = Yb;
+       null !== Fb && void 0 !== Fb && Fb.on && (kb = (0, Ab.jsxs)(Ab.Fragment, {
+ ... (28 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L545-L586` → after: `L2106-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2106-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2106-L2133) · [Before (L545-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L545-L586)

```diff
-     function qs(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Es = Cs.points,
-         Os = Cs.instance,
-         hs = Cs.gapSize || 1,
-         xs = Cs.dashSize || 3;
-       if (Os) {
-         const ss = ss => {
-           const Cs = ks.r.Zero(),
-             ts = ss.length / 6;
-           let os, Ps, zs, hs, ps = 0,
-             xs = 0;
-           for (zs = 0; zs < Es.length - 1; zs++) Es[zs + 1].subtractToRef(Es[zs], Cs), ps += Cs.length();
-           const Ds = ps / ts,
-             qs = Os._creationDataStorage.dashSize,
-             fs = qs * Ds / (qs + Os._creationDataStorage.gapSize);
- ... (26 more removed lines; see GitHub link above)
+     function Xb(bb) {
+       let {
+         row: Lb,
+         pF: Qb,
+         canInvite: Yb,
+         invited: Hb,
+         onInvite: Sb,
+         zIndex: rb
+       } = bb;
+       const {
+         t: mb
+       } = (0, Vb.F)(), Fb = "online" === Lb.place ? fb.e : fb.f;
+       return (0, Ab.jsx)(wb, {
+         player: Lb.friend,
+         isFriend: !0,
+         status: "here" === Lb.place ? mb("worldSocial:inThisWorld") : void 0,
+ ... (12 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L588` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2135) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L588)

```diff
-   44016: (ss, Cs, ts) => {
+   40257: (bb, Lb, Qb) => {
```

#### 48. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L590-L591` → after: `L2137-L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2137-L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2137-L2139) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L590-L591)

```diff
-       c: () => Ds,
-       e: () => Hs
+       e: () => fb,
+       g: () => Sb,
+       i: () => mb
```

#### 49. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L593-L691` → after: `L2141-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2141-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2141-L2153) · [Before (L593-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L593-L691)

```diff
-     var ks, os, Es = ts(40282),
-       Ps = ts(43716),
-       Os = ts(43954),
-       zs = ts(44024),
-       hs = ts(43845),
-       ps = ts(44028),
-       xs = ts(43468);
-     class Ds extends Os.b {
-       _isShaderMaterial(ss) {
-         return !!ss && "ShaderMaterial" === ss.getClassName()
-       }
-       constructor(ss) {
-         let Cs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           ks = arguments.length > 5 ? arguments[5] : void 0,
-           os = arguments.length > 6 ? arguments[6] : void 0,
-           Os = arguments.length > 7 ? arguments[7] : void 0;
- ... (83 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(6168),
+       Hb = Qb(2033);
+ 
+     function Sb(bb) {
+       const Lb = {
+         lobbyName: bb,
+         answer: null,
+         response: Vb.d.getSocialSettings(bb)
+       };
+       return Lb.response.then((bb => {
+         Lb.answer = bb
+       })), Lb
```

#### 50. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L693-L700` → after: `L2155-L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2155-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2155-L2158) · [Before (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L693-L700)

```diff
-     Ds.ForceGLSL = !1;
-     class qs extends zs.b {
-       constructor(ss, Cs) {
-         super(ss, Cs), this.intersectionThreshold = Cs.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+     const rb = new Map;
+ 
+     function fb(bb) {
+       rb.set(bb.lobbyName, bb)
```

#### 51. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L704-L706` → after: `L2161-L2223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2161-L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2161-L2223) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L704-L706)

```diff
-     function Hs() {
-       fs || (fs = !0, Os.b._LinesMeshParser = (ss, Cs) => Ds.Parse(ss, Cs))
-     }(ks = Ds.prototype).enableEdgesRendering ?? (ks.enableEdgesRendering = (0, xs.i)("LinesMesh", "enableEdgesRendering")), (os = qs.prototype).enableEdgesRendering ?? (os.enableEdgesRendering = (0, xs.i)("InstancedLinesMesh", "enableEdgesRendering"))
+     function mb(bb) {
+       const [Lb] = (0, Yb.useState)((() => function(bb) {
+         var Lb;
+         const Qb = null !== (Lb = rb.get(bb)) && void 0 !== Lb ? Lb : null;
+         return null !== Qb && void 0 !== Qb && Qb.answer && "error" in Qb.answer ? null : Qb
+       }(bb))), [Qb, Sb] = (0, Yb.useState)((() => null !== Lb && void 0 !== Lb && Lb.answer && "settings" in Lb.answer ? Lb.answer.settings : null)), [fb, mb] = (0, Yb.useState)(!0), [Ab, Fb] = (0, Yb.useState)(null !== Qb), wb = (0, Yb.useRef)(Qb);
+       wb.current = Qb;
+       const Xb = (0, Yb.useRef)(0),
+         Gb = (0, Yb.useRef)(0),
+         Tb = (0, Yb.useRef)(!1),
+         kb = (0, Yb.useRef)(!0),
+         ib = (0, Yb.useCallback)((async Lb => {
+           const Qb = ++Xb.current,
+             Yb = await (null !== Lb && void 0 !== Lb ? Lb : Vb.d.getSocialSettings(bb));
+           kb.current && Qb === Xb.current && (Fb(!0), mb(!1), "error" in Yb || Sb(Yb.settings))
+         }), [bb]),
+ ... (47 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L708` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2225) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L708)

```diff
-   41868: (ss, Cs, ts) => {
+   40294: (bb, Lb, Qb) => {
```

#### 53. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L710` → after: `L2227-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2227-L2228) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L710)

```diff
-       c: () => Es
+       d: () => Sb,
+       f: () => Hb
```

#### 54. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L712-L746` → after: `L2230-L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2230-L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2230-L2296) · [Before (L712-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L712-L746)

```diff
-     var ks = ts(41872);
-     const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
-       ...ss
-     } : null : ss.clone(Cs) : null;
-     class Es {
-       static DeepCopy(ss, Cs, ts, Es) {
-         let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Os = function(ss) {
-           const Cs = [];
-           do {
-             const ts = Object.getOwnPropertyNames(ss);
-             for (const ss of ts) - 1 === Cs.indexOf(ss) && Cs.push(ss)
-           } while (ss = Object.getPrototypeOf(ss));
-           return Cs
-         }(ss);
-         for (const hs of Os) {
- ... (19 more removed lines; see GitHub link above)
+     var Yb = Qb(725);
+     const Vb = new Map;
+ 
+     function Hb(bb, Lb) {
+       var Qb;
+       const Yb = null !== (Qb = Vb.get(bb)) && void 0 !== Qb ? Qb : new Map;
+       Yb.set(Lb, Date.now()), Vb.set(bb, Yb)
+     }
+ 
+     function Sb(bb) {
+       const Lb = Vb.get(bb);
+       if (!Lb) return [];
+       const Qb = Date.now();
+       for (const [Vb, Hb] of Lb) Qb - Hb >= Yb.u && Lb.delete(Vb);
+       return [...Lb.keys()]
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L750-L756` → after: `L2304-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2304-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2304-L2308) · [Before (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L750-L756)

```diff
-   },
-   40984: (ss, Cs, ts) => {
-     function ks() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const Cs = 16 * Math.random() | 0;
-         return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
-       }))
+ 
+     function mb(bb, Lb) {
+       const Qb = [];
+       for (let Yb = 0; Yb < bb.length; Yb += Lb) Qb.push(bb.slice(Yb, Yb + Lb));
+       return Qb
```

#### 56. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L759` → after: `L2311-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2311-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2311-L2317) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L759)

```diff
-       d: () => ks
+       b: () => rb,
+       d: () => Hb,
+       h: () => Vb,
+       i: () => Yb,
+       m: () => mb,
+       p: () => Sb,
+       r: () => fb
```

#### 57. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L762` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2320) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L762)

```diff
-   41872: (ss, Cs, ts) => {
+   40528: (bb, Lb, Qb) => {
```

#### 58. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L764` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2322) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L764)

```diff
-       e: () => ks
+       b: () => Hb
```

#### 59. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L766-L817` → after: `L2324-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L2324-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/288.js#L2324-L2340) · [Before (L766-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/288.js#L766-L817)

```diff
-     class ks {
-       static _CheckLimit(ss, Cs) {
-         let ts = ks._LogLimitOutputs[ss];
-         return ts ? ts.current++ : (ts = {
-           limit: Cs,
-           current: 1
-         }, ks._LogLimitOutputs[ss] = ts), ts.current <= ts.limit
-       }
-       static _GenerateLimitMessage(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const ts = ks._LogLimitOutputs[ss];
-         if (!ts || !ks.MessageLimitReached) return;
-         const os = this._Levels[Cs];
-         ts.current === ts.limit && ks[os.name](ks.MessageLimitReached.replace(/%LIMIT%/g, "" + ts.limit).replace(/%TYPE%/g, os.name ?? ""))
-       }
-       static _AddLogEntry(ss) {
- ... (36 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(3813);
+ 
+     function Hb() {
+       const bb = (0, Vb.j)("lobbyLeaderboardInfo");
+       return (0, Yb.useMemo)((() => function(bb) {
+         if (null === bb) return null;
+         const Lb = Object.entries(bb),
+           Qb = Lb.filter((bb => {
+             let [, Lb] = bb;
+             return void 0 !== Lb
+           }));
+         if (Qb.length === Lb.length) return bb;
+         const Yb = Object.fromEntries(Qb),
+           Vb = Object.keys(bb).filter((bb => !Object.hasOwn(Yb, bb)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Vb.join(", ")}`), Yb
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [289, 294];
+ export const ids = [289];
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L4-L6)

```diff
-   56722: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Ps
+   43986: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Ub
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L10` → after: `L8-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L8-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L8-L448) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L8-L10)

```diff
-     var ks = ts(56654),
-       os = ts(43579);
-     let Es = !1;
+     Qb(8447);
+     var Yb = Qb(73),
+       Vb = Qb(43994),
+       Hb = Qb(44275),
+       Sb = Qb(44397),
+       rb = Qb(44442),
+       fb = Qb(44453),
+       mb = Qb(40741),
+       Ab = Qb(40620),
+       Fb = Qb(44596),
+       wb = Qb(44650),
+       Xb = (Qb(44679), Qb(424)),
+       Gb = Qb(901),
+       Tb = Qb(1477),
+       kb = Qb(23),
+       ib = Qb(4805),
+ ... (425 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L12-L21` → after: `L450-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L450-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L450-L490) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L12-L21)

```diff
-     function Ps() {
-       Es || (Es = !0, os.c.prototype._sphericalPolynomialTargetSize = 0, os.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(os.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = ks.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = ss, this._texture._sphericalPolynomialComputed = !0
-             }))), null
+     function Zb(bb) {
+       let {
+         heading: Lb,
+         pitch: Qb,
+         onViewFrom: Vb,
+         onTurn: Hb,
+         onFlip: Sb
+       } = bb;
+       const {
+         t: rb
+       } = (0, Tb.F)(), fb = (0, Yb.useRef)(null), mb = bL({
+         heading: Lb,
+         pitch: Qb
+       }), Ab = LL(Lb), Fb = mL(mb, Ab), wb = ub + cb + 2, Xb = qb.flatMap((bb => [1, -1].map((Lb => {
+         const Qb = rL(bb.direction, Lb);
+         return {
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L25-L26` → after: `L493-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L493-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L493-L502) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L25-L26)

```diff
-         set: function(ss) {
-           this._texture && (this._texture._sphericalPolynomial = ss)
+         onPointerMove: bb => {
+           const Lb = fb.current;
+           if (null === Lb || Lb.pointerId !== bb.pointerId) return;
+           const Qb = bb.clientX - Lb.x,
+             Yb = bb.clientY - Lb.y;
+           Lb.x = bb.clientX, Lb.y = bb.clientY, Lb.travel += Math.abs(Qb) + Math.abs(Yb), Lb.travel >= Db && Hb(Qb, Yb)
+         },
+         onPointerUp: bb => {
+           const Lb = fb.current;
+           fb.current = null, null === Lb || Lb.pointerId !== bb.pointerId || Lb.travel >= Db || (null !== Lb.side ? Vb(Lb.side) : Lb.isOnMiddle && Sb())
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L28-L30` → after: `L504-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L504-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L504-L556) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L28-L30)

```diff
-         enumerable: !0,
-         configurable: !0
-       }))
+         onPointerCancel: () => {
+           fb.current = null
+         },
+         children: [Xb.map(((bb, Lb) => {
+           const Qb = bb.sign > 0;
+           return (0, Pb.jsxs)("g", {
+             children: [(0, Pb.jsx)("line", {
+               x1: wb,
+               y1: wb,
+               x2: bb.endX,
+               y2: bb.endY,
+               stroke: bb.colour,
+               strokeOpacity: Qb ? 1 : .5,
+               strokeWidth: 2,
+               strokeLinecap: "round"
+             }), (0, Pb.jsx)("circle", {
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L32-L47` → after: `L558-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L558-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L558-L572) · [Before (L32-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L32-L47)

```diff
-   },
-   40275: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       Color3: () => ks.c,
-       d: () => ks.f
-     });
-     var ks = ts(40282);
-     (0, ks.g)()
-   },
-   40833: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os
-     });
-     var ks = ts(40841);
-     class os {
-       static GetPlanes(ss) {
+ 
+     function nb(bb) {
+       var Lb, Qb, Yb;
+       const {
+         chunkGridOrigin: Vb,
+         camera: Hb
+       } = bb;
+       if (null === Vb) return;
+       const Sb = [Hb.position.x, Hb.position.y, Hb.position.z],
+         rb = [0, 2].map((bb => Math.floor((Sb[bb] + Vb[bb]) / Gb.f.aF))),
+         fb = bb.chunkGridCentre;
+       if (null !== fb && fb.every(((bb, Lb) => bb === rb[Lb]))) return;
+       const Fb = null === (Lb = null === (Qb = bb.chunkGrid) || void 0 === Qb ? void 0 : Qb.isVisible) || void 0 === Lb || Lb;
+       null === (Yb = bb.chunkGrid) || void 0 === Yb || Yb.dispose();
+       const [Xb, Tb] = [0, 2].map(((bb, Lb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L49-L83` → after: `L574-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L574-L582) · [Before (L49-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L49-L83)

```diff
-         for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
-         return os.GetPlanesToRef(ss, Cs), Cs
-       }
-       static GetNearPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
-       }
-       static GetFarPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
-       }
-       static GetLeftPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[0], Cs.normal.y = ts[7] + ts[4], Cs.normal.z = ts[11] + ts[8], Cs.d = ts[15] + ts[12], Cs.normalize()
-       }
-       static GetRightPlaneToRef(ss, Cs) {
- ... (19 more removed lines; see GitHub link above)
+         for (let Yb = rb[Lb] - Ib; Yb <= rb[Lb] + Ib + 1; Yb++) Qb.push(Yb * Gb.f.aF - Vb[bb]);
+         return Qb
+       })), kb = -Vb[1], ib = [];
+       for (const mb of Tb) ib.push([new Ab.jG(Xb[0], kb, mb), new Ab.jG(Xb[Xb.length - 1], kb, mb)]);
+       for (const mb of Xb) ib.push([new Ab.jG(mb, kb, Tb[0]), new Ab.jG(mb, kb, Tb[Tb.length - 1])]);
+       const ab = (0, wb.d)("Heatmap3DChunkGrid", {
+         lines: ib
+       }, bb.hT);
+       ab.color = new mb.Color3(.45, .6, .78), ab.CT = !1, ab.isVisible = Fb, bb.chunkGrid = ab, bb.chunkGridCentre = rb, bb.needsRender = !0
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L85-L167` → after: `L584-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L584-L593) · [Before (L85-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L85-L167)

```diff
-   },
-   40841: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => os
-     });
-     var ks = ts(40170);
-     class os {
-       constructor(ss, Cs, ts, os) {
-         this.normal = new ks.r(ss, Cs, ts), this.d = os
-       }
-       xOs() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
- ... (67 more removed lines; see GitHub link above)
+ 
+     function vb(bb, Lb, Qb, Yb) {
+       bb.yYb("matrix", function(bb, Lb) {
+         const Qb = new Float32Array(16 * Lb);
+         for (let Yb = 0; Yb < Lb; Yb++) {
+           const Lb = 16 * Yb;
+           Qb[Lb] = 1, Qb[Lb + 5] = 1, Qb[Lb + 10] = 1, Qb[Lb + 12] = bb[3 * Yb], Qb[Lb + 13] = bb[3 * Yb + 1], Qb[Lb + 14] = bb[3 * Yb + 2], Qb[Lb + 15] = 1
+         }
+         return Qb
+       }(Lb, Yb), 16, !0), bb.yYb("color", Qb, 4, !0), bb.isVisible = Yb > 0
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L169-L200` → after: `L595-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L595-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L595-L616) · [Before (L169-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L169-L200)

```diff
-     os._TmpMatrix = ks.b.Identity()
-   },
-   40163: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       Matrix: () => ks.b,
-       Quaternion: () => ks.d,
-       RegisterMathVector: () => ks.g,
-       TmpVectors: () => ks.j,
-       Vector2: () => ks.n,
-       pH: () => ks.r,
-       Vector4: () => ks.u
-     });
-     var ks = ts(40170);
-     (0, ks.g)()
-   },
-   41185: (ss, Cs, ts) => {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function Rb(bb) {
+       const {
+         camera: Lb,
+         translucent: Qb
+       } = bb, Yb = [Lb.position.x, Lb.position.y, Lb.position.z], Vb = bb.translucentSortedFrom;
+       if (null !== Vb && Math.hypot(Yb[0] - Vb[0], Yb[1] - Vb[1], Yb[2] - Vb[2]) < jb) return;
+       bb.translucentSortedFrom = Yb;
+       const Hb = new Float64Array(Qb.count),
+         Sb = new Uint32Array(Qb.count);
+       for (let mb = 0; mb < Qb.count; mb++) {
+         const bb = Qb.Yk[3 * mb] - Yb[0],
+           Lb = Qb.Yk[3 * mb + 1] - Yb[1],
+           Vb = Qb.Yk[3 * mb + 2] - Yb[2];
+         Hb[mb] = bb * bb + Lb * Lb + Vb * Vb, Sb[mb] = mb
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L202-L215` → after: `L618-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L618-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L618-L624) · [Before (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L202-L215)

```diff
-   },
-   56654: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => hs
-     });
-     var ks = ts(40170),
-       os = ts(40206),
-       Es = ts(43572),
-       Ps = ts(40179),
-       Os = ts(40282);
-     class zs {
-       constructor(ss, Cs, ts, ks) {
-         this.name = ss, this.worldAxisForNormal = Cs, this.worldAxisForFileX = ts, this.worldAxisForFileY = ks
-       }
+ 
+     function db(bb, Lb) {
+       const Qb = (Qb, Yb, Vb) => new Ab.jG(0 === Qb ? bb[0] : Lb[0], 0 === Yb ? bb[1] : Lb[1], 0 === Vb ? bb[2] : Lb[2]),
+         Yb = [];
+       for (const Vb of [0, 1])
+         for (const bb of [0, 1]) Yb.push([Qb(0, Vb, bb), Qb(1, Vb, bb)], [Qb(Vb, 0, bb), Qb(Vb, 1, bb)], [Qb(Vb, bb, 0), Qb(Vb, bb, 1)]);
+       return Yb
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L217-L283` → after: `L626-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L626-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L626-L652) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L217-L283)

```diff
-     class hs {
-       static _NearestPow2Floor(ss) {
-         return ss <= 1 ? 1 : 1 << Math.floor(Math.log2(ss))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(ss) {
-         if (!ss.isCube) return null;
-         ss.JY()?.zH().flushFramebuffer();
-         const Cs = ss.getSize().width,
-           ts = ss._sphericalPolynomialTargetSize,
-           ks = ts > 0 ? this._NearestPow2Floor(ts) : 0,
-           os = !ss.noMipmap && !0 === ss._texture?.generateMipMaps,
-           Es = ks > 0 && ks < Cs && os,
-           Ps = Es ? Math.max(0, Math.round(Math.log2(Cs / ks))) : 0,
-           Os = Es ? Math.max(1, Math.floor(Cs / Math.pow(2, Ps))) : Cs,
-           zs = ss.readPixels(0, Ps, void 0, !1),
-           hs = ss.readPixels(1, Ps, void 0, !1);
- ... (51 more removed lines; see GitHub link above)
+ 
+     function bL(bb) {
+       return [Math.sin(bb.heading) * Math.cos(bb.pitch), -Math.sin(bb.pitch), Math.cos(bb.heading) * Math.cos(bb.pitch)]
+     }
+ 
+     function LL(bb) {
+       return [Math.cos(bb), 0, -Math.sin(bb)]
+     }
+ 
+     function QL(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: hb,
+         pitch: tb
+       };
+       const Vb = [bb.max[0] - bb.min[0], bb.max[1] - bb.min[1], bb.max[2] - bb.min[2]],
+         Hb = bL(Yb),
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L285-L289` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L654-L657) · [Before (L285-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L285-L289)

```diff
-         }
-         if (ss instanceof Float32Array) return Ps;
-         const hs = new(0, ss.constructor)(Es);
-         for (let ps = 0; ps < Es; ps++) hs[ps] = Ps[ps] + .5 | 0;
-         return hs
+       return {
+         position: SL([bb.min[0] + Vb[0] / 2, bb.min[1] + Vb[1] / 2, bb.min[2] + Vb[2] / 2], rL(Hb, -Ab * Cb)),
+         heading: Yb.heading,
+         pitch: Yb.pitch
```

#### 14. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L291-L341` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L659-L669) · [Before (L291-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L291-L341)

```diff
-       static ConvertCubeMapToSphericalPolynomial(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const ts = Cs > 0 ? this._NearestPow2Floor(Cs) : 0;
-         if (ts > 0 && ss.size > ts) {
-           const Cs = 5 === ss.format ? 4 : 3,
-             ks = ["right", "left", "up", "down", "front", "back"],
-             os = {};
-           for (const Es of ks) os[Es] = this._DownsampleFace(ss[Es], ss.size, ts, Cs);
-           ss = {
-             ...ss,
-             ...os,
-             size: ts
-           }
-         }
-         const ks = new Es.d;
-         let zs = 0;
- ... (35 more removed lines; see GitHub link above)
+     }
+ 
+     function YL(bb, Lb, Qb) {
+       const Yb = HL(bb),
+         Vb = HL(Qb),
+         Hb = SL(bb.position, rL(Lb, -1)),
+         Sb = [0, 1, 2].reduce(((bb, Lb) => SL(bb, rL(Vb[Lb], fL(Hb, Yb[Lb])))), [0, 0, 0]);
+       return {
+         position: SL(Lb, Sb),
+         heading: Qb.heading,
+         pitch: Qb.pitch
```

#### 15. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L344-L359` → after: `L672-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L672-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L672-L674) · [Before (L344-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L344-L359)

```diff
-     hs._FileFaces = [new zs("right", new ks.r(1, 0, 0), new ks.r(0, 0, -1), new ks.r(0, -1, 0)), new zs("left", new ks.r(-1, 0, 0), new ks.r(0, 0, 1), new ks.r(0, -1, 0)), new zs("up", new ks.r(0, 1, 0), new ks.r(1, 0, 0), new ks.r(0, 0, 1)), new zs("down", new ks.r(0, -1, 0), ne … [truncated]
-   },
-   56536: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => ks.j,
-       c: () => ks.q
-     });
-     var ks = ts(43632);
-     (0, ks.u)()
-   },
-   40984: (ss, Cs, ts) => {
-     function ks() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const Cs = 16 * Math.random() | 0;
-         return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
-       }))
+ 
+     function VL(bb) {
+       return rL(SL(bb.min, bb.max), .5)
```

#### 16. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L361-L407` → after: `L676-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L676-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L676-L696) · [Before (L361-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L361-L407)

```diff
-     ts.d(Cs, {
-       d: () => ks
-     })
-   },
-   56687: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Es
-     });
-     var ks = ts(56679),
-       os = ts(56694);
-     class Es {
-       static ExpandRGBDTexture(ss) {
-         const Cs = ss._texture;
-         if (!Cs || !ss.isRGBD) return;
-         const os = Cs.zH(),
-           Es = os.getCaps(),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function HL(bb) {
+       const Lb = bL(bb),
+         Qb = LL(bb.heading);
+       return [Lb, Qb, mL(Lb, Qb)]
+     }
+ 
+     function SL(bb, Lb) {
+       return [bb[0] + Lb[0], bb[1] + Lb[1], bb[2] + Lb[2]]
+     }
+ 
+     function rL(bb, Lb) {
+       return [bb[0] * Lb, bb[1] * Lb, bb[2] * Lb]
+     }
+ 
+     function fL(bb, Lb) {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L410-L420` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L699) · [Before (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L410-L420)

```diff
-   67141: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       AsyncLoop: () => ks.e,
-       RegisterTools: () => ks.g,
-       Tools: () => ks.h,
-       className: () => ks.i
-     });
-     var ks = ts(43686);
-     (0, ks.g)()
-   },
-   56737: (ss, Cs, ts) => {
+   40235: (bb, Lb, Qb) => {
```

#### 18. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L422` → after: `L701-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L701-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L701-L712) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L422)

```diff
-       b: () => os
+       b: () => Yb,
+       d: () => Vb,
+       h: () => Gb,
+       i: () => Xb,
+       l: () => rb,
+       n: () => kb,
+       o: () => wb,
+       q: () => mb,
+       r: () => ib,
+       s: () => Ab,
+       w: () => fb,
+       x: () => Fb
```

#### 19. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L424-L452` → after: `L714-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L714-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L714-L720) · [Before (L424-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L424-L452)

```diff
-     class ks {
-       constructor(ss) {
-         this._pendingActions = new Array, this._workerInfos = ss.map((ss => ({
-           workerPromise: Promise.resolve(ss),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const ss of this._workerInfos) ss.workerPromise.then((ss => {
-           ss.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(ss) {
-         this._executeOnIdleWorker(ss) || this._pendingActions.push(ss)
-       }
- ... (13 more removed lines; see GitHub link above)
+     const Yb = Math.PI / 2 - .001,
+       Vb = .0066 * Math.PI / 180,
+       Hb = 2 * Math.PI,
+       Sb = 1e-9;
+ 
+     function rb(bb, Lb) {
+       Lb.heading = bb.heading, Lb.pitch = bb.pitch
```

#### 20. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L454-L480` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L722-L725) · [Before (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L454-L480)

```diff
-     class os extends ks {
-       constructor(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : os.DefaultOptions;
-         super([]), this._maxWorkers = ss, this._createWorkerAsync = Cs, this._options = ts
-       }
-       push(ss) {
-         if (!this._executeOnIdleWorker(ss))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const Cs = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(Cs), this._execute(Cs, ss)
-           } else this._pendingActions.push(ss)
-       }
-       _execute(ss, Cs) {
- ... (11 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb) {
+       const Qb = Lb - bb;
+       return Qb - Hb * Math.floor((Qb + Math.PI) / Hb)
```

#### 21. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L482-L483` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L727-L729) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L482-L483)

```diff
-     os.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
+ 
+     function mb(bb, Lb, Qb) {
+       return bb + fb(bb, Lb) * Qb
```

#### 22. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L485-L680` → after: `L731-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L731-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L731-L735) · [Before (L485-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L485-L680)

```diff
-   },
-   67174: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       AbstractThreeMfSerializer: () => mO,
-       BVHExporter: () => bP,
-       ContentTypeFileName: () => XO,
-       DefaultXmlSerializerFormatOptions: () => YP,
-       DefaultXmlSerializerNumberOptions: () => IP,
-       EXT_lights_area: () => Ao,
-       EXT_mesh_gpu_instancing: () => rk,
-       EXT_texture_avif: () => pP,
-       EXT_texture_webp: () => PP,
-       GLTF2Export: () => yk,
-       GLTFData: () => hs,
-       GetXmlFieldMeta: () => iP,
-       GetXmlName: () => rP,
- ... (180 more removed lines; see GitHub link above)
+ 
+     function Ab(bb) {
+       if (!Number.isFinite(bb)) return bb;
+       const Lb = bb - Hb * Math.floor(bb / Hb);
+       return Lb < Hb ? Lb : 0
```

#### 23. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L682-L699` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L737-L739) · [Before (L682-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L682-L699)

```diff
-     var Os = 0,
-       zs = ts(56536);
-     class hs {
-       constructor() {
-         this.files = {}
-       }
-       get glTFFiles() {
-         return this.files
-       }
-       downloadFiles() {
-         for (const ss in this.files) {
-           const Cs = this.files[ss],
-             ts = new Blob([Cs], {
-               type: (0, zs.b)(ss)
-             });
-           os.Tools.Download(ts, ss)
- ... (2 more removed lines; see GitHub link above)
+ 
+     function Fb(bb, Lb) {
+       return bb + fb(bb, Lb)
```

#### 24. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L701-L14363` → after: `L741-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L741-L743) · [Before (L701-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L701-L14363)

```diff
-     var ps = ts(44690),
-       xs = ts(44637),
-       Ds = ts(56526),
-       qs = ts(44649),
-       fs = ts(43406),
-       Hs = ts(40194),
-       Ts = ts(40275),
-       Ms = ts(40206);
-     const ws = Ms.HighestCommonFactor,
-       Xs = {
-         ...Ms,
-         TwoPi: 2 * Math.PI,
-         Sign: Math.sign,
-         Log2: Math.log2,
-         HCF: ws
-       };
- ... (13647 more removed lines; see GitHub link above)
+ 
+     function wb(bb) {
+       return bb < .5 ? 4 * bb * bb * bb : 1 - (-2 * bb + 2) ** 3 / 2
```

#### 25. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L14367` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L747) · [Before (L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L14367)

```diff
-       return "number" === typeof ss || "boolean" === typeof ss || "bigint" === typeof ss || mP(ss)
+       return Math.max(-Yb, Math.min(Yb, bb))
```

#### 26. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L14369-L16059` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L749-L752) · [Before (L14369-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L14369-L16059)

```diff
-     class tO {
-       constructor(ss, Cs) {
-         this._ns = new Map, this._prefixCount = 0, this._builder = ss, this._format = eP(Cs), this._nFmt = new NP(this._format)
-       }
-       withNamespace() {
-         for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-         for (const ks of Cs) this._assignNamespace(ks);
-         return this
-       }
-       serialize(ss, Cs) {
-         if (!(Cs = Cs ?? rP(ss))) throw new Error("can not find name for given object");
-         const ts = QP(Cs);
-         ts.ns && this._assignNamespace(ts.ns, "xmlns"), this._gatherNamespaces(ss, new WeakSet);
-         const ks = this._builder.ele(null, ts.name);
-         for (const [os, Es] of Array.from(this._ns.entries())) ks.att("xmlns", Es, os);
-         this._writeObjectContent(ks, ss, (new WeakSet).add(ss)), this._builder.end()
- ... (1675 more removed lines; see GitHub link above)
+ 
+     function Gb(bb, Lb, Qb) {
+       const Yb = Math.cos(Lb);
+       return Qb[0] = Yb * Math.sin(bb), Qb[1] = -Math.sin(Lb), Qb[2] = Yb * Math.cos(bb), Qb
```

#### 27. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L16061-L16073` → after: `L754-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L754-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L754-L757) · [Before (L16061-L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L16061-L16073)

```diff
-     class jO {
-       static async SerializeToMemoryAsync(ss) {
-         const Cs = new Array;
-         let ts = 0;
-         for (var ks = arguments.length, os = new Array(ks > 1 ? ks - 1 : 0), Es = 1; Es < ks; Es++) os[Es - 1] = arguments[Es];
-         if (await ss.serializeAsync((function(ss, ks, os) {
-             Cs.push(ks), ts += ks.length
-           }), ...os), !ts) return;
-         const Ps = new Uint8Array(ts);
-         let Os = 0;
-         for (const zs of Cs) Ps.set(zs, Os), Os += zs.length;
-         return Ps
-       }
+ 
+     function Tb(bb, Lb, Qb, Yb) {
+       const Vb = Math.sqrt(bb * bb + Qb * Qb);
+       return Vb < Sb && Math.abs(Lb) < Sb || (Vb >= Sb && (Yb.heading = Math.atan2(bb, Qb)), Yb.pitch = Xb(Math.atan2(-Lb, Vb) + 0)), Yb
```

#### 28. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L16075-L16091` → after: `L759-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L759-L761) · [Before (L16075-L16091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L16075-L16091)

```diff
-     class sz {}
-     sz.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class Cz {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Number.MIN_SAFE_INTEGER,
-           ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         this._from = ss, this._to = Cs, this._step = ts, this._i = ss
-       }
-       next() {
-         if (this._i < this._to) throw new Error("ST_ResourceID out of bound");
-         const ss = this._i;
-         return this._i += this._step, ss
-       }
-       reset() {
-         return this._i = this._from, this
- ... (1 more removed lines; see GitHub link above)
+ 
+     function kb(bb, Lb) {
+       return Tb(bb[0], bb[1], bb[2], Lb)
```

#### 29. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L16093-L16192` → after: `L763-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L763-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/289.js#L763-L765) · [Before (L16093-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/289.js#L16093-L16192)

```diff
-     class tz extends mO {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         super({
-           ...tz.DefaultOptions,
-           ...ss
-         })
-       }
-       toModel(ss) {
-         for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
-         ts = ts.filter((ss => ss instanceof qk.b || ss instanceof qs.d));
-         const os = new Cz,
-           Es = ss,
-           Ps = new Map,
-           Os = this.options.exportInstances ? [] : null;
-         for (let zs = 0; zs < ts.length; zs++) {
- ... (84 more removed lines; see GitHub link above)
+ 
+     function ib(bb, Lb, Qb) {
+       return Tb(Lb[0] - bb[0], Lb[1] - bb[1], Lb[2] - bb[2], Qb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   40194: (ss, Cs, ts) => {
+   45091: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L6)

```diff
-       e: () => os
+       e: () => fb,
+       h: () => rb
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L8-L15` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L9-L38) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L8-L15)

```diff
-     var ks = ts(40199);
-     class os {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
+     var Yb = Qb(39650),
+       Vb = Qb(1477),
+       Hb = Qb(39669),
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       return `AchievementDifficulty-${bb}`
+     }
+ 
+     function fb(bb) {
+       let {
+         difficulty: Lb,
+         labelShown: Qb = !0
+       } = bb;
+       const {
+         t: fb
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L19` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L41) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L19)

```diff
-   40187: (ss, Cs, ts) => {
+   45109: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L23-L33` → after: `L45-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L45-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L45-L84) · [Before (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L23-L33)

```diff
-     class ks {
-       static SetMatrixPrecision(ss) {
-         if (ks.MatrixTrackPrecisionChange = !1, ss && !ks.MatrixUse64Bits && ks.MatrixTrackedMatrices)
-           for (let Cs = 0; Cs < ks.MatrixTrackedMatrices.length; ++Cs) {
-             const ss = ks.MatrixTrackedMatrices[Cs],
-               ts = ss._m;
-             ss._m = new Array(16);
-             for (let Cs = 0; Cs < 16; ++Cs) ss._m[Cs] = ts[Cs]
-           }
-         ks.MatrixUse64Bits = ss, ks.MatrixCurrentType = ks.MatrixUse64Bits ? Array : Float32Array, ks.MatrixTrackedMatrices = null
-       }
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1569);
+ 
+     function rb(bb) {
+       let {
+         value: Lb,
+         target: Qb,
+         compact: Yb = !1
+       } = bb;
+       const {
+         t: rb,
+         selectedLanguage: fb
+       } = (0, Hb.F)(), mb = rb("achievements:progress", {
+         value: Lb.toLocaleString(fb.code),
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L37` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L87) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L37)

```diff
-   40213: (ss, Cs, ts) => {
+   45114: (bb, Lb, Qb) => {
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L39` → after: `L89-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L89-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L89-L117) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L39)

```diff
-       c: () => Os,
+       c: () => mb
+     });
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1477),
+       Sb = Qb(1729),
+       rb = Qb(39669),
+       fb = Qb(1569);
+ 
+     function mb(bb) {
+       let {
+         rarity: Lb,
+         className: Qb
+       } = bb;
+       const {
+         t: Yb,
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L42` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L122) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L42)

```diff
-       l: () => ks,
+       k: () => ib,
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L44` → after: `L124-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L124-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L124-L127) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L44)

```diff
-       q: () => Ps
+       n: () => Tb,
+       r: () => mb,
+       s: () => Gb,
+       t: () => Ab
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L46` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L129-L131) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L46)

```diff
-     class ks {}
+     var Yb = Qb(39650),
+       Vb = Qb(45034),
+       Hb = Qb(45078);
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L49` → after: `L134-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L134-L145) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L49)

```diff
-       ss.updateFlag = ks._UpdateFlagSeed++
+       var Lb, Qb;
+       const Yb = bb.filter((bb => null !== bb.unlockedAt)),
+         Vb = null !== (Lb = Yb.at(-1)) && void 0 !== Lb ? Lb : bb[0],
+         Hb = null !== (Qb = bb.slice(null === Vb.unlockedAt ? 0 : bb.indexOf(Vb) + 1).find((bb => null === bb.unlockedAt))) && void 0 !== Qb ? Qb : null,
+         Sb = Yb.filter((bb => bb.toClaim));
+       return {
+         key: bb[0].key,
+         tiers: bb,
+         face: Vb,
+         next: Hb,
+         toClaim: Sb
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L52-L88` → after: `L148-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L148-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L148-L159) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L52-L88)

```diff
-     function Es(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const os = ss.xOs(),
-         Es = Cs.xOs(),
-         Ps = os[0],
-         Os = os[1],
-         zs = os[2],
-         hs = os[3],
-         ps = os[4],
-         xs = os[5],
-         Ds = os[6],
-         qs = os[7],
-         fs = os[8],
-         Hs = os[9],
-         Ts = os[10],
-         Ms = os[11],
- ... (21 more removed lines; see GitHub link above)
+     function rb(bb) {
+       if (0 === bb.toClaim.length) return null;
+       const Lb = bb.toClaim.filter((bb => bb.claimableHere)),
+         Qb = Lb.length > 0 ? Lb : bb.toClaim;
+       let Yb = 0;
+       for (const Vb of Qb) Yb += Vb.xp;
+       return {
+         keys: Lb.map((bb => bb.key)),
+         xp: Yb,
+         rewards: (0, Vb.g)(Qb.map((bb => bb.reward))),
+         here: Lb.length > 0
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L91-L93` → after: `L162-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L162-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L162-L212) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L91-L93)

```diff
-     function Ps(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       Es(ss, Cs, ts.xOs(), ks), os(ts)
+     function fb(bb) {
+       let Lb = null;
+       for (const Qb of bb.toClaim) Qb.claimableHere && (null === Lb || Qb.unlockedAt > Lb) && (Lb = Qb.unlockedAt);
+       return Lb
+     }
+ 
+     function mb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Fb((0, Hb.m)(bb, Lb, Qb).filter((bb => !(0, Yb.hb)(bb.definition, Qb) || (0, Hb.o)(bb.definition, Lb, Qb))), (0, Yb.W)(Lb))
+     }
+ 
+     function Ab(bb, Lb) {
+       return (0, Yb.ab)(bb, Lb).length > 0
+     }
+ 
+     function Fb(bb, Lb) {
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L97-L99` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L216) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L97-L99)

```diff
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const ks = ss.xOs();
-       Cs[ts] = ks[0], Cs[ts + 1] = ks[1], Cs[ts + 2] = ks[2], Cs[ts + 3] = ks[3], Cs[ts + 4] = ks[4], Cs[ts + 5] = ks[5], Cs[ts + 6] = ks[6], Cs[ts + 7] = ks[7], Cs[ts + 8] = ks[8], Cs[ts + 9] = ks[9], Cs[ts + 10] = ks[10], Cs[ts + 11] = ks[11], Cs[ts + 12] = ks[12], Cs[ts + 13]  … [truncated]
+       return bb.tiers.filter((bb => bb !== Lb))
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L103-L104` → after: `L220-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L220-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L220-L236) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L103-L104)

```diff
-       const ts = hs(ss, Cs.xOs());
-       return ts && os(Cs), ts
+       var Qb;
+       return null !== (Qb = bb.find((bb => Xb(bb, Lb)))) && void 0 !== Qb ? Qb : null
+     }
+ 
+     function ib(bb) {
+       var Lb, Qb;
+       let Yb = null;
+       for (const Sb of bb) {
+         var Vb;
+         const {
+           next: bb
+         } = Sb;
+         if (!bb || !(0, Hb.q)(bb)) continue;
+         const Lb = null === (Vb = Yb) || void 0 === Vb ? void 0 : Vb.next;
+         (!Lb || (0, Hb.f)(bb, Lb) < 0) && (Yb = Sb)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L108-L162` → after: `L240-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L240-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L240-L269) · [Before (L108-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L108-L162)

```diff
-       const ts = ss.xOs(),
-         ks = ts[0],
-         os = ts[1],
-         Es = ts[2],
-         Ps = ts[3],
-         Os = ts[4],
-         zs = ts[5],
-         hs = ts[6],
-         ps = ts[7],
-         xs = ts[8],
-         Ds = ts[9],
-         qs = ts[10],
-         fs = ts[11],
-         Hs = ts[12],
-         Ts = ts[13],
-         Ms = ts[14],
- ... (39 more removed lines; see GitHub link above)
+       var Qb, Yb, Vb, Sb, rb;
+       let mb = null;
+       for (const Hb of Lb) {
+         const bb = fb(Hb);
+         null !== bb && (null === mb || bb > mb.at) && (mb = {
+           key: Hb.key,
+           at: bb
+         })
+       }
+       if (mb) return mb.key;
+       const Ab = null === (Qb = Lb[0]) || void 0 === Qb ? void 0 : Qb.face.scope,
+         Fb = void 0 !== Ab && bb.scopes.includes(Ab) ? ib(Lb) : null;
+       if (null !== Fb) return Fb;
+       const wb = null !== (Yb = null !== (Vb = null !== (Sb = Lb.find((bb => {
+         let {
+           next: Lb
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L166` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L272) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L166)

```diff
-   40170: (ss, Cs, ts) => {
+   45064: (bb, Lb, Qb) => {
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L170-L174` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L276) · [Before (L170-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L170-L174)

```diff
-       g: () => As,
-       j: () => Ms,
-       n: () => xs,
-       r: () => Ds,
-       u: () => qs
+       e: () => Xb
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L176-L487` → after: `L278-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L278-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L278-L294) · [Before (L176-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L176-L487)

```diff
-     var ks = ts(40179),
-       os = ts(40182),
-       Es = ts(40187),
-       Ps = ts(40194),
-       Os = ts(40206),
-       zs = ts(40213),
-       hs = ts(40220);
-     const ps = ss => parseInt(ss.toString().replace(/\W/g, ""));
-     class xs {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = ss, this.y = Cs
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
- ... (296 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(45032);
+ 
+     function Hb(bb) {
+       let {
+         achRarities: Lb
+       } = bb;
+       return new Map(Object.entries(Lb).map((bb => {
+         let [Lb, {
+           achPercent: Qb,
+           achTier: Yb
+         }] = bb;
+         return [Lb, {
+           percent: Qb,
+           tier: Yb
+         }]
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L489-L579` → after: `L296-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L296-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L296-L309) · [Before (L489-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L489-L579)

```diff
-     xs._V8PerformanceHack = new xs(.5, .5), xs._ZeroReadOnly = xs.Zero();
-     class Ds {
-       get x() {
-         return this._x
-       }
-       set x(ss) {
-         this._x = ss, this._isDirty = !0
-       }
-       get y() {
-         return this._y
-       }
-       set y(ss) {
-         this._y = ss, this._isDirty = !0
-       }
-       get z() {
-         return this._z
- ... (75 more removed lines; see GitHub link above)
+     var Sb = Qb(1868),
+       rb = Qb(1403),
+       fb = Qb(23);
+ 
+     function mb() {
+       const [bb, Lb] = (0, Yb.useState)((() => Vb.achievementClientState.getSnapshot()));
+       return (0, Yb.useEffect)((() => (Lb(Vb.achievementClientState.getSnapshot()), Vb.achievementClientState.subscribe((() => {
+         Lb(Vb.achievementClientState.getSnapshot())
+       })))), []), bb
+     }
+     const Ab = new class {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = bb, this.now = Lb, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L581-L582` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L311-L312) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L581-L582)

```diff
-       scaleToRef(ss, Cs) {
-         return Cs._x = this._x * ss, Cs._y = this._y * ss, Cs._z = this._z * ss, Cs._isDirty = !0, Cs
+       get() {
+         return this.rarities
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L584-L592` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L314-L317) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L584-L592)

```diff
-       getNormalToRef(ss) {
-         const Cs = this.length();
-         let ts = Math.acos(this._y / Cs);
-         const ks = Math.atan2(this._z, this._x);
-         ts > Math.PI / 2 ? ts -= Math.PI / 2 : ts += Math.PI / 2;
-         const os = Cs * Math.sin(ts) * Math.cos(ks),
-           Es = Cs * Math.cos(ts),
-           Ps = Cs * Math.sin(ts) * Math.sin(ks);
-         return ss.set(os, Es, Ps), ss
+       subscribe(bb) {
+         return this.listeners.add(bb), () => {
+           this.listeners.delete(bb)
+         }
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L594-L605` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L319-L327) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L594-L605)

```diff
-       applyRotationQuaternionToRef(ss, Cs) {
-         const ts = this._x,
-           ks = this._y,
-           os = this._z,
-           Es = ss._x,
-           Ps = ss._y,
-           Os = ss._z,
-           zs = ss._w,
-           hs = 2 * (Ps * os - Os * ks),
-           ps = 2 * (Os * ts - Es * os),
-           xs = 2 * (Es * ks - Ps * ts);
-         return Cs._x = ts + zs * hs + Ps * xs - Os * ps, Cs._y = ks + zs * ps + Os * hs - Es * xs, Cs._z = os + zs * xs + Es * ps - Ps * hs, Cs._isDirty = !0, Cs
+       load() {
+         const bb = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && bb - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = bb, this.fetchRarities().then((bb => {
+           this.mocked || this.set(Hb(bb))
+         }), (bb => {
+           console.error("Failed to load achievement rarities", bb)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L608` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L329-L330) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L607-L608)

```diff
-       applyRotationQuaternionInPlace(ss) {
-         return this.applyRotationQuaternionToRef(ss, this)
+       setMock(bb) {
+         this.mocked = !0, this.set(Hb(bb))
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L610-L611` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L332-L334) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L610-L611)

```diff
-       applyRotationQuaternion(ss) {
-         return this.applyRotationQuaternionToRef(ss, new Ds)
+       set(bb) {
+         this.rarities = bb;
+         for (const Lb of this.listeners) Lb()
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L613-L614` → after: `L336-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L336-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L336-L386) · [Before (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L613-L614)

```diff
-       scaleAndAddToRef(ss, Cs) {
-         return Cs._x += this._x * ss, Cs._y += this._y * ss, Cs._z += this._z * ss, Cs._isDirty = !0, Cs
+     }((async () => Sb.c.makeSocialApiRequest("/social/get-achievement-rarity", await rb.userContextManager.getCurrentUserContext())));
+ 
+     function Fb() {
+       const [bb, Lb] = (0, Yb.useState)((() => Ab.get()));
+       return (0, Yb.useEffect)((() => (Ab.load(), Lb(Ab.get()), Ab.subscribe((() => {
+         Lb(Ab.get())
+       })))), []), bb
+     }
+     const wb = (0, Yb.createContext)(null);
+ 
+     function Xb() {
+       const bb = (0, Yb.useContext)(wb),
+         {
+           gameState: Lb
+         } = (0, fb.m)(["gameState"]),
+         {
+ ... (35 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L616-L617` → after: `L388-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L388-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L388-L409) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L616-L617)

```diff
-       projectOnPlane(ss, Cs) {
-         return this.projectOnPlaneToRef(ss, Cs, new Ds)
+     }
+ 
+     function wb(bb) {
+       let {
+         retiresAt: Lb
+       } = bb;
+       return void 0 === Lb ? null : Date.parse(Lb)
+     }
+ 
+     function Xb(bb) {
+       return bb.retiresUnannounced ? null : wb(bb)
+     }
+ 
+     function Gb(bb, Lb) {
+       return (0, Vb.hb)(bb, Lb) ? null : Xb(bb)
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L619-L629` → after: `L411-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L411-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L411-L477) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L619-L629)

```diff
-       projectOnPlaneToRef(ss, Cs, ts) {
-         const ks = ss.normal,
-           os = ss.d,
-           Es = Ts.pH[0];
-         this.subtractToRef(Cs, Es), Es.normalize();
-         const Ps = Ds.Dot(Es, ks);
-         if (Math.abs(Ps) < 1e-10) ts.tks(1 / 0);
-         else {
-           const ss = -(Ds.Dot(Cs, ks) + os) / Ps,
-             Os = Es.scaleInPlace(ss);
-           Cs.addToRef(Os, ts)
+       return Qb
+     }
+ 
+     function kb(bb) {
+       const Lb = Object.values(bb.achievements).map((bb => {
+         var Lb;
+         return null !== (Lb = Xb(bb)) && void 0 !== Lb ? Lb : Number.NaN
+       }));
+       return Lb.length > 0 && !Number.isNaN(Lb[0]) && Lb.every((bb => bb === Lb[0])) ? Lb[0] : null
+     }
+ 
+     function ib(bb) {
+       if (void 0 === bb.retiresAt || bb.retiresUnannounced) return null;
+       const Lb = void 0 === bb.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(bb.addedAt);
+       return Math.max(Lb, Date.parse(bb.retiresAt) - Ab)
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L631-L647` → after: `L479-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L479-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L479-L566) · [Before (L631-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L631-L647)

```diff
-         return ts
-       }
-       equals(ss) {
-         return ss && this._x === ss._x && this._y === ss._y && this._z === ss._z
-       }
-       equalsWithEpsilon(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.d;
-         return ss && (0, Os.WithinEpsilon)(this._x, ss._x, Cs) && (0, Os.WithinEpsilon)(this._y, ss._y, Cs) && (0, Os.WithinEpsilon)(this._z, ss._z, Cs)
-       }
-       oxs(ss, Cs, ts) {
-         return this._x === ss && this._y === Cs && this._z === ts
-       }
-       multiplyInPlace(ss) {
-         return this._x *= ss._x, this._y *= ss._y, this._z *= ss._z, this._isDirty = !0, this
-       }
-       multiply(ss) {
- ... (1 more removed lines; see GitHub link above)
+       return (0, Yb.useEffect)((() => {
+         if (Hb === Number.POSITIVE_INFINITY) return;
+         const bb = setTimeout((() => {
+           Qb(Date.now())
+         }), Math.min(fb, Hb - Lb));
+         return () => {
+           clearTimeout(bb)
+         }
+       }), [Lb, Hb]), Lb
+     }
+   },
+   45078: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Xb,
+       f: () => xb,
+       g: () => kb,
+ ... (72 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L649-L650` → after: `L568-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L568-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L568-L593) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L649-L650)

```diff
-       multiplyToRef(ss, Cs) {
-         return Cs._x = this._x * ss._x, Cs._y = this._y * ss._y, Cs._z = this._z * ss._z, Cs._isDirty = !0, Cs
+     }
+ 
+     function Xb(bb, Lb, Qb) {
+       var Vb, Hb;
+       const mb = (0, Yb.j)();
+       for (const Yb of Lb.achUnlocked) mb[Yb] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: Qb,
+         shown: (0, rb.d)(Sb.e, Qb).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: mb,
+         claims: mb,
+         counters: (0, Yb.j)(),
+         xp: null !== (Vb = bb.achXp) && void 0 !== Vb ? Vb : 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L652-L1905` → after: `L595-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L595-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L595-L609) · [Before (L652-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L652-L1905)

```diff
-       multiplyByFloats(ss, Cs, ts) {
-         return new Ds(this._x * ss, this._y * Cs, this._z * ts)
-       }
-       divide(ss) {
-         return new Ds(this._x / ss._x, this._y / ss._y, this._z / ss._z)
-       }
-       divideToRef(ss, Cs) {
-         return Cs._x = this._x / ss._x, Cs._y = this._y / ss._y, Cs._z = this._z / ss._z, Cs._isDirty = !0, Cs
-       }
-       divideInPlace(ss) {
-         return this._x = this._x / ss._x, this._y = this._y / ss._y, this._z = this._z / ss._z, this._isDirty = !0, this
-       }
-       minimizeInPlace(ss) {
-         return this.minimizeInPlaceFromFloats(ss._x, ss._y, ss._z)
-       }
-       maximizeInPlace(ss) {
- ... (1238 more removed lines; see GitHub link above)
+     }
+ 
+     function Gb(bb, Lb) {
+       var Qb, Vb, Hb;
+       return null !== (Qb = (0, Yb.b)(null !== (Vb = null === (Hb = bb.otherPlayer) || void 0 === Hb ? void 0 : Hb.secrets) && void 0 !== Vb ? Vb : {}, Lb)) && void 0 !== Qb ? Qb : 0
+     }
+ 
+     function Tb(bb) {
+       const Lb = new Map;
+       for (const {
+           definition: Yb
+         }
+         of bb) {
+         var Qb;
+         if (Yb.hint) Lb.set(Yb.hint, (null !== (Qb = Lb.get(Yb.hint)) && void 0 !== Qb ? Qb : 0) + 1)
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1908-L2733` → after: `L613-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L613-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L613-L654) · [Before (L1908-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L1908-L2733)

```diff
-     fs._V8PerformanceHack = new fs(.5, .5, .5, .5);
-     class Hs {
-       static get Use64Bits() {
-         return Es.c.MatrixUse64Bits
-       }
-       get m() {
-         return this._m
-       }
-       markAsUpdated() {
-         this.updateFlag = zs.l._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
-       }
-       _updateIdentityStatus(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._isIdentity = ss, this._isIdentity3x2 = ss || ts, this._isIdentityDirty = !this._isIdentity && Cs, this._isIdentity3x2Dirty = !this._isIdentity3x2 && ks
- ... (810 more removed lines; see GitHub link above)
+ 
+     function kb(bb, Lb) {
+       const Qb = (0, Hb.n)(Lb),
+         Yb = Qb && bb.shown.getAchievementSet(Qb.scope);
+       return Yb && Object.hasOwn(Yb.achievements, Qb.name) ? wb(bb, Yb, Qb.name) : null
+     }
+ 
+     function ib(bb, Lb, Qb) {
+       return !0 === bb.retiresUnannounced && (0, Vb.ab)(Lb, Qb).length > 0
+     }
+ 
+     function ab(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(Lb.achievements).map((Qb => wb(bb, Lb, Qb))).filter((bb => !(0, Vb.hb)(bb.definition, Qb) || null !== bb.unlockedAt))
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2744-L2780` → after: `L658-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L658-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L658-L682) · [Before (L2744-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L2744-L2780)

```diff
-     function As() {
-       Xs || (Xs = !0, Object.defineProperties(xs.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(Ds.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(qs.prototype, {
- ... (21 more removed lines; see GitHub link above)
+     function Nb(bb) {
+       return null === bb.progress ? 0 : bb.progress.value / bb.progress.target
+     }
+ 
+     function sb(bb) {
+       return null === bb.unlockedAt && !bb.hidden && !(0, Vb.hb)(bb.definition) && null !== bb.progress && bb.progress.value > 0
+     }
+ 
+     function xb(bb, Lb) {
+       return Nb(Lb) - Nb(bb) || bb.xp - Lb.xp
+     }
+     const zb = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2783` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L685) · [Before (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L2783)

```diff
-   40199: (ss, Cs, ts) => {
+   40351: (bb, Lb, Qb) => {
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2785` → after: `L687-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L687-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L687-L689) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L2785)

```diff
-       e: () => Ps
+       d: () => Vb,
+       h: () => Yb,
+       l: () => rb
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2787-L2810` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L691-L696) · [Before (L2787-L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L2787-L2810)

```diff
-     const ks = "undefined" !== typeof WeakRef;
-     class os {
-       constructor(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           ts = arguments.length > 2 ? arguments[2] : void 0,
-           ks = arguments.length > 3 ? arguments[3] : void 0;
-         this.initialize(ss, Cs, ts, ks)
-       }
-       initialize(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           ts = arguments.length > 2 ? arguments[2] : void 0,
-           ks = arguments.length > 3 ? arguments[3] : void 0;
-         return this.mask = ss, this.skipNextObservers = Cs, this.target = ts, this.currentTarget = ks, this
-       }
-     }
-     class Es {
- ... (8 more removed lines; see GitHub link above)
+     const Yb = "Plugin|Achievements",
+       Vb = 8,
+       Hb = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function Sb(bb) {
+       return "object" === typeof bb && null !== bb && !Array.isArray(bb)
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2812-L2916` → after: `L698-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L698-L700) · [Before (L2812-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L2812-L2916)

```diff
-     class Ps {
-       static FromPromise(ss, Cs) {
-         const ts = new Ps;
-         return ss.then((ss => {
-           ts.notifyObservers(ss)
-         })).catch((ss => {
-           if (!Cs) throw ss;
-           Cs.notifyObservers(ss)
-         })), ts
-       }
-       get observers() {
-         return this._observers
-       }
-       constructor(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = Cs, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new os(0), ss && (this._onObserverAdded = ss)
- ... (89 more removed lines; see GitHub link above)
+ 
+     function rb(bb) {
+       return Sb(bb) && Hb.includes(bb.achKind) ? bb : (console.warn("Ignored a malformed achievements message"), null)
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L2918` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/290.js#L702-L703) · [Before (L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/290.js#L2918)

```diff
-   }
+   },
+   45118: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   40282: (ss, Cs, ts) => {
+   40455: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L7-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L7) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L7-L9)

```diff
-       f: () => Ds,
-       g: () => Hs,
-       h: () => qs
+       d: () => Nb
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L11-L14` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L9-L26) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L11-L14)

```diff
-     var ks = ts(40182),
-       os = ts(40179),
-       Es = ts(40206),
-       Ps = ts(40220);
+     var Yb = Qb(3572),
+       Vb = Qb(1804),
+       Hb = Qb(73),
+       Sb = Qb(8465),
+       rb = Qb(3533),
+       fb = Qb(1577),
+       mb = Qb(2415),
+       Ab = Qb(2367),
+       Fb = Qb(1811),
+       wb = Qb(1477),
+       Xb = Qb(40458),
+       Gb = Qb(1385),
+       Tb = Qb.n(Gb),
+       kb = Qb(1664),
+       ib = Qb(1729),
+       ab = Qb(1551),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L16-L22` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L28-L31) · [Before (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L16-L22)

```diff
-     function Os(ss) {
-       return Math.pow(ss, os.h)
-     }
- 
-     function zs(ss) {
-       return ss <= .04045 ? .0773993808 * ss : Math.pow(.947867299 * (ss + .055), 2.4)
-     }
+     function sb() {
+       const {
+         t: bb
+       } = (0, wb.F)(), [Lb, Qb] = (0, Hb.useState)(!1), [Gb, sb] = (0, Hb.useState)(null), [zb, Pb] = (0, Hb.useState)(1), [gb, Jb] = (0, Hb.useState)(!1), [eb, Kb] = (0, Hb.useState)(!1), pb = (0, Hb.useRef)(0), Mb = (0, Hb.useRef)(!1), ob = (0, Hb.useRef)(!1), jb = (0, Hb.useRe … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L24-L26` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L33-L36) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L24-L26)

```diff
-     function hs(ss) {
-       return Math.pow(ss, os.g)
-     }
+       function Eb() {
+         const bb = null !== Gb && void 0 !== Gb ? Gb : "Rested Speed";
+         mb.gameBridge.send("wakeUp", eb ? bb : null), Ib.current = null, Qb(!1), sb(null), Pb(1), Jb(!1), Kb(!1)
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L28-L30` → after: `L38-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L38-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L38-L187) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L28-L30)

```diff
-     function ps(ss) {
-       return ss <= .0031308 ? 12.92 * ss : 1.055 * Math.pow(ss, .41666) - .055
-     }
+       function Ob() {
+         return !gb && (Eb(), !0)
+       }
+       return (0, Vb.d)("PlayerPhysicsTypeUpdate", (bb => {
+         bb !== Ib.current && (Ib.current = bb, bb === Sb.p.SLEEPING ? (ob.current || (pb.current = mb.gameBridge.lookup("cameraZoom", null), ob.current = !0), Mb.current = !0, mb.gameBridge.send("setCameraZoom", 3), Qb(!0), Pb(function() {
+           for (const bb of mb.gameBridge.lookup("blocksStandingOn", null)) {
+             if (Xb.c.leafBeds.includes(bb)) return console.log(`Found leaf bed: ${bb}`), 1;
+             if (Xb.c.woolBeds.includes(bb)) return console.log(`Found woold bed: ${bb}`), 2;
+             if (Xb.c.strongBeds.includes(bb)) return console.log(`Found strong bed ${bb}`), 3
+           }
+           return 1
+         }())) : (ob.current = !1, Qb(!1), sb(null), Pb(1)))
+       })), (0, Hb.useEffect)((() => () => {
+         (0, fb.y)(Nb)
+       }), []), (0, Hb.useEffect)((() => {
+         Lb ? (0, fb.A)(Nb) : ((0, fb.y)(Nb), Mb.current && (mb.gameBridge.send("setCameraZoom", pb.current), Mb.current = !1))
+ ... (134 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L33-L197` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L190) · [Before (L33-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L33-L197)

```diff
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = ss, this.g = Cs, this.b = ts
-       }
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
-       }
-       getClassName() {
-         return "Color3"
-       }
-       getHashCode() {
-         let ss = 255 * this.r | 0;
-         return ss = 397 * ss ^ 255 * this.g, ss = 397 * ss ^ 255 * this.b, ss
-       }
-       toArray(ss) {
- ... (149 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L199-L200` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L192-L193) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L199-L200)

```diff
-       fromHexString(ss) {
-         return "#" !== ss.substring(0, 1) || 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255), this
+       update(bb, Lb) {
+         return bb ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Lb, Lb - this.lostAtMs >= 250)
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L202-L324` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L195-L196) · [Before (L202-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L202-L324)

```diff
-       toHSV() {
-         return this.toHSVToRef(new xs)
-       }
-       toHSVToRef(ss) {
-         const Cs = this.r,
-           ts = this.g,
-           ks = this.b,
-           os = Math.max(Cs, ts, ks),
-           Es = Math.min(Cs, ts, ks);
-         let Ps = 0,
-           Os = 0;
-         const zs = os,
-           hs = os - Es;
-         return 0 !== os && (Os = hs / os), os != Es && (os == Cs ? (Ps = (ts - ks) / hs, ts < ks && (Ps += 6)) : os == ts ? Ps = (ks - Cs) / hs + 2 : os == ks && (Ps = (Cs - ts) / hs + 4), Ps *= 60), ss.r = Ps, ss.g = Os, ss.b = zs, ss
-       }
-       toLinearSpace() {
- ... (107 more removed lines; see GitHub link above)
+       reset() {
+         this.lostAtMs = null
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L329-L560` → after: `L200-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L200-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L200-L286) · [Before (L329-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L329-L560)

```diff
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = ss, this.g = Cs, this.b = ts, this.a = ks
-       }
-       xOs() {
-         return [this.r, this.g, this.b, this.a]
-       }
-       toArray(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return ss[Cs] = this.r, ss[Cs + 1] = this.g, ss[Cs + 2] = this.b, ss[Cs + 3] = this.a, this
-       }
-       Vx(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
- ... (216 more removed lines; see GitHub link above)
+       constructor(bb, Lb) {
+         this.press = bb, this.release = Lb, this.downAtMs = null, this.token = null, this.latched = !1
+       }
+       update(bb, Lb, Qb, Yb) {
+         if (bb && null === this.downAtMs) return this.downAtMs = Qb, this.latched = Yb, void(this.token = this.press(Yb));
+         null !== this.downAtMs && (this.latched ? bb && this.end() : !Lb && Qb - this.downAtMs >= 40 && this.end())
+       }
+       isLatched() {
+         return null !== this.downAtMs && this.latched
+       }
+       unlatch() {
+         this.latched = !1
+       }
+       cancel() {
+         null !== this.downAtMs && this.end()
+       }
+ ... (71 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L564-L578` → after: `L289-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L289-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L289-L329) · [Before (L564-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L564-L578)

```diff
-         return ss
-       }
-     }
-     Ds._V8PerformanceHack = new Ds(.5, .5, .5, .5);
-     class qs {}
-     qs.Color3 = (0, ks.b)(3, xs.Black), qs.Color4 = (0, ks.b)(3, (() => new Ds(0, 0, 0, 0)));
-     let fs = !1;
- 
-     function Hs() {
-       fs || (fs = !0, Object.defineProperties(xs.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
+       };
+     var Mb = Qb(10383);
+     var ob = Qb(44751),
+       jb = Qb(10935),
+       Ib = Qb(3852),
+       Eb = Qb(10420),
+       Ob = Qb(11029);
+     var Bb = Qb(44742),
+       hb = Qb(11034),
+       tb = Qb(44763),
+       Cb = Qb(11014),
+       qb = Qb(10938),
+       ub = Qb(10941),
+       cb = Qb(10948);
+     class yb {
+       constructor(bb) {
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L580-L585` → after: `L331-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L331-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L331-L512) · [Before (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L580-L585)

```diff
-       }), Object.defineProperties(Ds.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
+       }), (bb => {
+         let {
+           bodies: Lb,
+           press: Yb
+         } = bb;
+         Qb(Lb, Yb)
+       })),
+       vb = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       Rb = bb => {
+         const Lb = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+ ... (166 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L587-L588` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L514) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L587-L588)

```diff
-       }), (0, Ps.g)("BABYLON.Color3", xs), (0, Ps.g)("BABYLON.Color4", Ds))
-     }
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L590` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L516) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L590)

```diff
-   40179: (ss, Cs, ts) => {
+   44751: (bb, Lb, Qb) => {
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L592-L594` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L518-L520) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L592-L594)

```diff
-       d: () => Es,
-       g: () => ks,
-       h: () => os
+       b: () => Gb,
+       e: () => kb,
+       g: () => Xb
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L596-L599` → after: `L522-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L522-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L522-L547) · [Before (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L596-L599)

```diff
-     const ks = 1 / 2.2,
-       os = 2.2;
-     Math.sqrt(5);
-     let Es = .001
+     var Yb = Qb(1577),
+       Vb = Qb(5713),
+       Hb = Qb(10976),
+       Sb = Qb(40455),
+       rb = Qb(2159),
+       fb = Qb(1469),
+       mb = Qb(10431),
+       Ab = Qb(10907),
+       Fb = Qb(11005);
+     const wb = {
+         emoteWheel: Hb.g,
+         quickChatWheel: Ab.d,
+         actionWheel: Fb.k
+       },
+       Xb = Object.keys(wb),
+       Gb = "dead",
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L601-L748` → after: `L549-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L549-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L549-L658) · [Before (L601-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L601-L748)

```diff
-   40206: (ss, Cs, ts) => {
-     function ks(ss) {
-       return parseInt(ss.toString().replace(/\W/g, ""))
-     }
- 
-     function os(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(ss - Cs) <= ts
-     }
- 
-     function Es(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return ss < Cs - ks || ss > ts + ks
-     }
- 
-     function Ps(ss, Cs) {
- ... (132 more removed lines; see GitHub link above)
+   44742: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb,
+       g: () => fb,
+       i: () => rb,
+       m: () => Ab,
+       n: () => Sb,
+       p: () => Hb,
+       r: () => mb,
+       v: () => Fb
+     });
+     var Yb = Qb(10385);
+     class Vb {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+ ... (94 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L750-L759` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L660) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L750-L759)

```diff
-   40182: (ss, Cs, ts) => {
-     function ks(ss, Cs) {
-       const ts = [];
-       for (let ks = 0; ks < ss; ++ks) ts.push(Cs());
-       return ts
-     }
- 
-     function os(ss, Cs) {
-       return ks(ss, Cs)
-     }
+   44763: (bb, Lb, Qb) => {
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L762-L763` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L663) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L762-L763)

```diff
-       c: () => os,
-       d: () => Ps
+       e: () => Yb
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L765-L780` → after: `L665-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L665-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L665-L702) · [Before (L765-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L765-L780)

```diff
-     const Es = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function Ps(ss, Cs) {
-       const ts = Es.map((ts => function(ss, Cs, ts) {
-         const ks = ss[Cs];
-         if ("function" !== typeof ks) return null;
-         const os = function() {
-           const ks = ss.length,
-             Es = os.previous.apply(ss, arguments);
-           return ts(Cs, ks), Es
-         };
-         return ks.next = os, os.previous = ks, ss[Cs] = os, () => {
-           const ts = os.previous;
-           if (!ts) return;
-           const ks = os.next;
-           ks ? (ts.next = ks, ks.previous = ts) : (ts.next = void 0, ss[Cs] = ts), os.next = void 0, os.previous = void 0
+     const Yb = bb => {
+       let {
+         mode: Lb,
+         sneakHeld: Qb,
+         sneakPressed: Yb,
+         sneakTogglePressed: Vb,
+         descending: Hb,
+         canCrouch: Sb,
+         toggled: rb
+       } = bb;
+       return Sb ? Hb ? {
+         crouchHeld: Qb,
+         toggled: !1
+       } : "hold" === Lb ? {
+         crouchHeld: Qb,
+         toggled: Vb ? !rb : rb
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L788` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L707-L710) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L788)

```diff
-   40220: (ss, Cs, ts) => {
+   44738: (bb, Lb, Qb) => {
+     Qb(11034)
+   },
+   44740: (bb, Lb, Qb) => {
```

#### 22. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L790-L791` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L712) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L790-L791)

```diff
-       e: () => Es,
-       g: () => os
+       e: () => lb
```

#### 23. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L793-L801` → after: `L714-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/291.js#L714-L801) · [Before (L793-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/291.js#L793-L801)

```diff
-     const ks = {};
- 
-     function os(ss, Cs) {
-       ks[ss] = Cs
-     }
- 
-     function Es(ss) {
-       return ks[ss]
-     }
+     var Yb = Qb(30),
+       Vb = Qb(10976),
+       Hb = Qb(10987),
+       Sb = Qb(10394),
+       rb = Qb(10423),
+       fb = Qb(10404),
+       mb = Qb(44742),
+       Ab = Qb(44751),
+       Fb = Qb(10431),
+       wb = Qb(10385),
+       Xb = Qb(10907),
+       Gb = Qb(11005);
+     const Tb = [{
+         isOpen: Vb.k,
+         openButton: () => (0, Sb.h)("emoteWheel"),
+         aim: bb => {
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/292.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   40194: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => os
+   43966: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       getBlockFaces: () => wb,
+       getIngameIconUrl: () => Tb,
+       getItemIconUrl: () => Gb,
+       getItemTextureUrl: () => Xb,
+       getParticleTextureUrl: () => kb
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L11` → after: `L12-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/292.js#L12-L30) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/292.js#L8-L11)

```diff
-     var ks = ts(40199);
-     class os {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+     var Yb = Qb(6028),
+       Vb = Qb(40555),
+       Hb = Qb(11503),
+       Sb = Qb(5234);
+     const rb = new Set,
+       fb = new Set;
+     let mb = null;
+ 
+     function Ab(bb) {
+       rb.has(bb) || (rb.add(bb), fb.add(bb), mb ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${fb.size} names`, [...fb]), fb.clear(), mb = null
+       }), 1e3))
+     }
+ 
+     function Fb(bb, Lb) {
+       try {
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L13-L14` → after: `L32-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L32-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/292.js#L32-L71) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/292.js#L13-L14)

```diff
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
+     }
+ 
+     function wb(bb) {
+       var Lb, Qb;
+       const Hb = Vb.n[bb];
+       if (!Hb || Hb.itemTexture || !Hb.textureInfo) return null;
+       const {
+         textureInfo: rb,
+         texturePerSide: fb
+       } = Hb, mb = bb => {
+         return "string" === typeof(Lb = fb && Array.isArray(rb) ? rb[fb[bb]] : rb) ? Fb(Lb, Sb.h.BLOCK) : Lb && "object" === typeof Lb && "animTextures" in Lb ? Fb((0, Yb.k)(Lb), Sb.h.BLOCK) : null;
+         var Lb
+       }, Ab = mb(2);
+       return Ab ? {
+         top: Ab,
+         left: null !== (Lb = mb(4)) && void 0 !== Lb ? Lb : Ab,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L19` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/292.js#L75) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/292.js#L19)

```diff
-   41868: (ss, Cs, ts) => {
+   40584: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L23-L57` → after: `L79-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L79-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/292.js#L79-L178) · [Before (L23-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/292.js#L23-L57)

```diff
-     var ks = ts(41872);
-     const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
-       ...ss
-     } : null : ss.clone(Cs) : null;
-     class Es {
-       static DeepCopy(ss, Cs, ts, Es) {
-         let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Os = function(ss) {
-           const Cs = [];
-           do {
-             const ts = Object.getOwnPropertyNames(ss);
-             for (const ss of ts) - 1 === Cs.indexOf(ss) && Cs.push(ss)
-           } while (ss = Object.getPrototypeOf(ss));
-           return Cs
-         }(ss);
-         for (const hs of Os) {
- ... (19 more removed lines; see GitHub link above)
+     const Yb = {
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   40233: (ss, Cs, ts) => {
+   40630: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/293.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/293.js#L6)

```diff
-       c: () => Os,
+       b: () => Hb,
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L8-L372` → after: `L8-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L8-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/293.js#L8-L186) · [Before (L8-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/293.js#L8-L372)

```diff
-       j: () => os
-     });
-     const ks = 1024,
-       os = 16,
-       Es = 36e4;
-     class Ps {
-       constructor(ss) {
-         this.boneCount = ss, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ss), this.position = new Float64Array(3 * ss), this.scale = new Float64Array(3 * ss).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let ss = 0; ss < this.boneCount; ss++)
-           if (0 !== this.touched[ss])
-             for (let Cs = 3 * ss; Cs < 3 * ss + 3; Cs++) {
-               const ss = this.rotation[Cs],
-                 ts = this.position[Cs],
-                 Ps = this.scale[Cs];
- ... (349 more removed lines; see GitHub link above)
+       i: () => Vb
+     });
+     const Yb = 1 / 2.2,
+       Vb = 2.2;
+     Math.sqrt(5);
+     let Hb = .001
+   },
+   40659: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return parseInt(bb.toString().replace(/\W/g, ""))
+     }
+ 
+     function Vb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(bb - Lb) <= Qb
+     }
+ ... (163 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L376-L390` → after: `L190-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L190-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/293.js#L190-L228) · [Before (L376-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/293.js#L376-L390)

```diff
-       f: () => ks,
-       i: () => os
-     });
-     let ks = function(ss) {
-         return ss[ss.Linear = 0] = "Linear", ss[ss.CatmullRomSpline = 1] = "CatmullRomSpline", ss
-       }({}),
-       os = function(ss) {
-         return ss[ss.NoLoop = 0] = "NoLoop", ss[ss.LoopOnLastFrame = 1] = "LoopOnLastFrame", ss[ss.HoldOnLastFrame = 2] = "HoldOnLastFrame", ss
-       }({}),
-       Es = function(ss) {
-         return ss[ss.Movement = 0] = "Movement", ss[ss.Action = 1] = "Action", ss[ss.Emote = 2] = "Emote", ss[ss.Custom = 3] = "Custom", ss
-       }({}),
-       Ps = function(ss) {
-         return ss[ss.Start = 0] = "Start", ss[ss.Stop = 1] = "Stop", ss
-       }({})
+       e: () => Sb
+     });
+     const Hb = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function Sb(bb, Lb) {
+       const Qb = Hb.map((Qb => function(bb, Lb, Qb) {
+         const Yb = bb[Lb];
+         if ("function" !== typeof Yb) return null;
+         const Vb = function() {
+           const Yb = bb.length,
+             Hb = Vb.previous.apply(bb, arguments);
+           return Qb(Lb, Yb), Hb
+         };
+         return Yb.next = Vb, Vb.previous = Yb, bb[Lb] = Vb, () => {
+           const Qb = Vb.previous;
+           if (!Qb) return;
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/294.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/294.js#L2)

```diff
- export const ids = [294];
+ export const ids = [294, 301];
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L5-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L5-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/294.js#L5-L1607) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   40275: (ss, Cs, ts) => {
+   41869: bb => {
+     bb.exports = function(bb) {
+       return null != bb && null != bb.constructor && "function" === typeof bb.constructor.isBuffer && bb.constructor.isBuffer(bb)
+     }
+   },
+   41848: (bb, Lb, Qb) => {
+     var Yb = Qb(41856),
+       Vb = Qb(41865),
+       Hb = Qb(41869);
+     Qb.g.__TYPEDARRAY_POOL || (Qb.g.__TYPEDARRAY_POOL = {
+       UINT8: Vb([32, 0]),
+       UINT16: Vb([32, 0]),
+       UINT32: Vb([32, 0]),
+       INT8: Vb([32, 0]),
+       INT16: Vb([32, 0]),
+       INT32: Vb([32, 0]),
+ ... (1587 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L7` → after: `L1610-L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1610-L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/294.js#L1610-L1753) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/294.js#L7)

```diff
-       d: () => ks.f
+       c: () => Yb.e
+     });
+     var Yb = Qb(40749);
+     (0, Yb.h)()
+   },
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     var Yb = Qb(41349);
+     class Vb {
+       static GetPlanes(bb) {
+         const Lb = [];
+         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         return Vb.GetPlanesToRef(bb, Lb), Lb
+       }
+ ... (128 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L9` → after: `L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/294.js#L1755) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/294.js#L9)

```diff
-     var ks = ts(40282);
+     var Yb = Qb(40628);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [295];
+ export const ids = [295, 301, 305];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L4-L7)

```diff
-   67169: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       DEVTOOLS_SHADERS: () => Es,
-       registerDevtoolsShader: () => Ps
+   44437: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Sb,
+       e: () => rb
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L15` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L9-L24) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L9-L15)

```diff
-     var ks = ts(43442),
-       os = ts(40294);
-     const Es = {
-       devtoolsNormal: function(ss) {
-         return {
-           vertex: `\n\t\t\t${(0,os.h)(ss,"position","vec3")}\n\t\t\t${(0,os.h)(ss,"normal","vec3")}\n\t\t\t${(0,os.Ab)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,os.Ab)(ss,"world","mat4")}\n\t\t\t${(0,os.Hb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,os.Lb)(ss,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,os.Hb)(ss,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,os.R)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,os.D)(ss,"vec3","normalColor",`abs(${(0,os.T)(ss,"vNormal")})`)}\n\t\t\t\t${(0,os.K)(ss)} = ${(0,os.q)(ss,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+     var Yb = Qb(42366),
+       Vb = Qb(44202),
+       Hb = Qb(44413),
+       Sb = {};
+     class rb {
+       constructor(bb) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = bb, this.checkInputs = () => {}
+       }
+       add(bb) {
+         const Lb = bb.getSimpleName();
+         this.attached[Lb] ? Yb.d.Warn("camera input of type " + Lb + " already exists on camera") : (this.attached[Lb] = bb, bb.camera = this.camera, bb.checkInputs && (this.checkInputs = this._addCheckInputs(bb.checkInputs.bind(bb))), this.attachedToElement && bb.attachControl(t … [truncated]
+       }
+       remove(bb) {
+         for (const Lb in this.attached) {
+           const Qb = this.attached[Lb];
+           if (Qb === bb) return Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], void this.rebuildInputCheck()
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L17-L21` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L26-L30) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L17-L21)

```diff
-       },
-       devtoolsWhite: function(ss) {
-         return {
-           vertex: `\n\t\t\t${(0,os.h)(ss,"position","vec3")}\n\t\t\t${(0,os.Ab)(ss,"worldViewProjection","mat4")}\n\n\t\t\t${(0,os.Lb)(ss,`\n\t\t\t\t${(0,os.o)(ss)} = ${(0,os.Db)(ss,"worldViewProjection")} * ${(0,os.q)(ss,"vec4",(0,os.Nb)(ss,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,os.R)(ss,`\n\t\t\t\t${(0,os.K)(ss)} = ${(0,os.q)(ss,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+       }
+       removeByType(bb) {
+         for (const Lb in this.attached) {
+           const Qb = this.attached[Lb];
+           Qb.getClassName() === bb && (Qb.detachControl(), Qb.camera = null, delete this.attached[Lb], this.rebuildInputCheck())
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L23-L27` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L32-L36) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(ss) {
-         return {
-           vertex: `\n\t\t\t${(0,os.h)(ss,"position","vec3")}\n\t\t\t${(0,os.Ab)(ss,"worldViewProjection","mat4")}\n\t\t\t${(0,os.Ab)(ss,"world","mat4")}\n\t\t\t${(0,os.Ab)(ss,"cameraPosition","vec3")}\n\t\t\t${(0,os.Hb)(ss,"vDepth","float","mediump")}\n\n\t\t\t${(0,os.Lb)(ss,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,os.Hb)(ss,"vDepth","float","mediump")}\n\t\t\t${(0,os.Ab)(ss,"maxDepth","float")}\n\t\t\t${(0,os.Ab)(ss,"minDepth","float")}\n\n\t\t\t${(0,os.R)(ss,`\n\t\t\t\t\n\t\t\t\t${(0,os.D)(ss,"float","normalizedDepth",`clamp((${(0,os.T)(ss,"vDepth")} - ${ … [truncated]
+       }
+       _addCheckInputs(bb) {
+         const Lb = this.checkInputs;
+         return () => {
+           Lb(), bb()
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L30-L37` → after: `L39-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L39-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L39-L93) · [Before (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L30-L37)

```diff
-     };
- 
-     function Ps(ss, Cs) {
-       const {
-         vertex: ts,
-         fragment: os
-       } = Es[ss](Cs), Ps = ks.e.GetShadersStore(Cs);
-       Ps[`${ss}VertexShader`] = ts, Ps[`${ss}FragmentShader`] = os
+       attachInput(bb) {
+         this.attachedToElement && bb.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           bb = !Hb.d.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
+           for (const Lb in this.attached) this.attached[Lb].attachControl(bb)
+         }
+       }
+       detachElement() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const Lb in this.attached) this.attached[Lb].detachControl(), bb && (this.attached[Lb].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L40` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L96) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L40)

```diff
-   40294: (ss, Cs, ts) => {
+   44442: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L42-L78` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L98) · [Before (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L42-L78)

```diff
-       $: () => os,
-       Ab: () => Ms,
-       C: () => xs,
-       D: () => ps,
-       Db: () => Fs,
-       F: () => vs,
-       G: () => bs,
-       Hb: () => Ts,
-       J: () => Es,
-       K: () => Rs,
-       Lb: () => Xs,
-       N: () => Ks,
-       Nb: () => Vs,
-       Pb: () => Gs,
-       R: () => As,
-       T: () => as,
- ... (21 more removed lines; see GitHub link above)
+       e: () => Yb.b
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L80-L128` → after: `L100-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L100-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L100-L194) · [Before (L80-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L80-L128)

```diff
-     const ks = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function os(ss) {
-       return ss === ks.WGSL
-     }
- 
-     function Es(ss, Cs, ts) {
-       return os(ss) ? ts : Cs
-     }
-     const Ps = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
- ... (33 more removed lines; see GitHub link above)
+     var Yb = Qb(44444);
+     (0, Yb.e)()
+   },
+   44444: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Ab,
+       e: () => wb
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40628),
+       Sb = Qb(40749),
+       rb = Qb(44450),
+       fb = Qb(44415),
+       mb = Qb(40674);
+     let Ab = (() => {
+ ... (79 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L130-L133` → after: `L196-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L196-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L196-L214) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L130-L133)

```diff
- 
-     function qs(ss, Cs, ts, ks, Es) {
-       if (os(ss)) {
-         return `fn ${ts}(${ks.map((Cs=>`${Cs.name}: ${Os(ss,Cs.type)}`)).join(", ")}) -> ${Os(ss,Cs)} {${Es}}`
+   },
+   40741: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       Color3: () => Yb.c,
+       c: () => Yb.e
+     });
+     var Yb = Qb(40749);
+     (0, Yb.h)()
+   },
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     var Yb = Qb(41349);
+     class Vb {
+       static GetPlanes(bb) {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L135-L168` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L216-L218) · [Before (L135-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L135-L168)

```diff
-       return `${Cs} ${ts}(${ks.map((ss=>`${ss.type} ${ss.name}`)).join(", ")}) {${Es}}`
-     }
- 
-     function fs(ss, Cs) {
-       return !Cs || os(ss) ? "" : `${Cs} `
-     }
- 
-     function Hs(ss, Cs, ts, ks) {
-       return os(ss) ? `attribute ${Cs}: ${Os(ss,ts)};` : `attribute ${fs(ss,ks)}${ts} ${Cs};`
-     }
- 
-     function Ts(ss, Cs, ts, ks) {
-       return os(ss) ? `varying ${Cs}: ${Os(ss,ts)};` : `varying ${fs(ss,ks)}${ts} ${Cs};`
-     }
- 
-     function Ms(ss, Cs, ts) {
- ... (18 more removed lines; see GitHub link above)
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L170-L179` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L220-L222) · [Before (L170-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L170-L179)

```diff
-       return `uniform highp ${"2dArray"===ts?"sampler2DArray":"sampler2D"} ${Cs};`
-     }
- 
-     function us(ss, Cs, ts) {
-       return os(ss) ? `textureSample(${Cs}, ${Cs}Sampler, ${ts})` : `texture2D(${Cs}, ${ts})`
-     }
- 
-     function ns(ss, Cs, ts, ks, Es) {
-       if (os(ss)) {
-         return `${Es?"textureSampleLevel":"textureSample"}(${Cs}, ${Cs}Sampler, ${ts}, ${hs(ss,`round(${ks})`)}${Es?`, ${Es}`:""})`
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L181-L193` → after: `L224-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L224-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L224-L246) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L181-L193)

```diff
-       const Ps = zs(ss, "vec3", ts, ks);
-       return Es ? `textureLod(${Cs}, ${Ps}, ${Es})` : `texture(${Cs}, ${Ps})`
-     }
- 
-     function vs(ss) {
-       return os(ss) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
-     }
- 
-     function ls(ss) {
-       return os(ss) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       static GetLeftPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
+       }
+       static GetRightPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
+       }
+       static GetTopPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
+       }
+       static GetBottomPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L196-L210` → after: `L249-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L249-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L249-L331) · [Before (L196-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L196-L210)

```diff
- 
-     function Vs(ss, Cs) {
-       return os(ss) ? `vertexInputs.${Cs}` : Cs
-     }
- 
-     function Gs(ss, Cs) {
-       return os(ss) ? `vertexOutputs.${Cs}` : Cs
-     }
- 
-     function as(ss, Cs) {
-       return os(ss) ? `fragmentInputs.${Cs}` : Cs
-     }
- 
-     function Fs(ss, Cs) {
-       return os(ss) ? `uniforms.${Cs}` : Cs
+   },
+   41349: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb
+     });
+     var Yb = Qb(40628);
+     class Vb {
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+       }
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+ ... (67 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L212-L214` → after: `L333-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L333-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L333-L364) · [Before (L212-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L212-L214)

```diff
- 
-     function Bs(ss, Cs, ts) {
-       return os(ss) ? `frame.${Cs}` : ts
+     Vb._TmpMatrix = Yb.c.Identity()
+   },
+   40620: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       Matrix: () => Yb.c,
+       Quaternion: () => Yb.d,
+       RegisterMathVector: () => Yb.g,
+       TmpVectors: () => Yb.h,
+       Vector2: () => Yb.i,
+       jG: () => Yb.l,
+       Vector4: () => Yb.m
+     });
+     var Yb = Qb(40628);
+     (0, Yb.g)()
+   },
+   41678: (bb, Lb, Qb) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L218` → after: `L378-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L378-L427) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L218)

```diff
-       return os(ss) ? "scene.vEyePosition" : "vEyePosition"
+       let Lb = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const Qb = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         Hb = [],
+         fb = bb.width || bb.size || 1,
+         mb = bb.height || bb.size || 1,
+         Ab = bb.depth || bb.size || 1,
+         Fb = bb.wrap || !1;
+       let wb = void 0 === bb.topBaseAt ? 1 : bb.topBaseAt,
+         Xb = void 0 === bb.bottomBaseAt ? 0 : bb.bottomBaseAt;
+       wb = (wb + 4) % 4, Xb = (Xb + 4) % 4;
+       let Gb = [2, 0, 3, 1][wb],
+         Tb = [2, 0, 1, 3][Xb],
+         kb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
+       if (Fb) {
+         Lb = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], kb = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+         let bb = [
+ ... (34 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L222-L223` → after: `L431-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L431-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L431-L455) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L222-L223)

```diff
-       return os(ss) ? "mesh.visibility" : "visibility"
-     }
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Yb = new Hb.b(bb, Qb);
+       Lb.sideOrientation = Hb.b._GetDefaultSideOrientation(Lb.sideOrientation), Yb._originalBuilderSideOrientation = Lb.sideOrientation;
+       return fb(Lb).applyToMesh(Yb, Lb.updatable), Yb
+     }
+     let Ab = !1;
+     Ab || (Ab = !0, Sb.c.CreateBox = fb, Hb.b.CreateBox = function(bb, Lb) {
+       return mb(bb, {
+         size: Lb,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     })
+   },
+   44650: (bb, Lb, Qb) => {
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L226` → after: `L458-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L458-L486) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L226)

```diff
-       return os(ss) ? "fragmentInputs.position" : "gl_FragCoord"
+       const Lb = [],
+         Qb = [],
+         Yb = bb.lines,
+         Vb = bb.colors,
+         Sb = [];
+       let rb = 0;
+       for (let Hb = 0; Hb < Yb.length; Hb++) {
+         const bb = Yb[Hb];
+         for (let Yb = 0; Yb < bb.length; Yb++) {
+           const {
+             x: fb,
+             y: mb,
+             z: Ab
+           } = bb[Yb];
+           if (Qb.push(fb, mb, Ab), Vb) {
+             const bb = Vb[Hb],
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L230` → after: `L490-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L490-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L490-L507) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L230)

```diff
-       return os(ss) ? "fragmentOutputs.color" : "gl_FragColor"
+       const Lb = bb.dashSize || 3,
+         Qb = bb.gapSize || 1,
+         Vb = bb.dashNb || 200,
+         Sb = bb.points,
+         rb = [],
+         fb = [],
+         mb = Yb.l.Zero();
+       let Ab, Fb, wb, Xb = 0,
+         Gb = 0;
+       for (wb = 0; wb < Sb.length - 1; wb++) Sb[wb + 1].subtractToRef(Sb[wb], mb), Xb += mb.length();
+       const Tb = Xb / Vb,
+         kb = Lb * Tb / (Lb + Qb);
+       for (wb = 0; wb < Sb.length - 1; wb++) {
+         Sb[wb + 1].subtractToRef(Sb[wb], mb), Ab = Math.floor(mb.length() / Tb), mb.normalize();
+         for (let bb = 0; bb < Ab; bb++) Fb = Tb * bb, rb.push(Sb[wb].x + Fb * mb.x, Sb[wb].y + Fb * mb.y, Sb[wb].z + Fb * mb.z), rb.push(Sb[wb].x + (Fb + kb) * mb.x, Sb[wb].y + (Fb + kb) * mb.y, Sb[wb].z + (Fb + kb) * mb.z), fb.push(Gb, Gb + 1), Gb += 2
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L234` → after: `L511-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L511-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L511-L529) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L234)

```diff
-       return os(ss) ? `dpdx(${Cs})` : `dFdx(${Cs})`
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Yb = Lb.instance,
+         Vb = Lb.lines,
+         Hb = Lb.colors;
+       if (Yb) {
+         const bb = Yb.getVerticesData(rb.j.PositionKind);
+         let Lb, Qb;
+         Hb && (Lb = Yb.getVerticesData(rb.j.ColorKind));
+         let Sb = 0,
+           fb = 0;
+         for (let Yb = 0; Yb < Vb.length; Yb++) {
+           const rb = Vb[Yb];
+           for (let Vb = 0; Vb < rb.length; Vb++) bb[Sb] = rb[Vb].x, bb[Sb + 1] = rb[Vb].y, bb[Sb + 2] = rb[Vb].z, Hb && Lb && (Qb = Hb[Yb], Lb[fb] = Qb[Vb].r, Lb[fb + 1] = Qb[Vb].g, Lb[fb + 2] = Qb[Vb].b, Lb[fb + 3] = Qb[Vb].a, fb += 4), Sb += 3
+         }
+         return Yb.updateVerticesData(rb.j.PositionKind, bb, !1, !1), Hb && Lb && Yb.updateVerticesData(rb.j.ColorKind, Lb, !1, !1), Yb.refreshBoundingInfo(), Yb
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L238` → after: `L533-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L533-L542) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L238)

```diff
-       return os(ss) ? `dpdy(${Cs})` : `dFdy(${Cs})`
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Yb = Lb.colors ? [Lb.colors] : null;
+       return Fb(bb, {
+         lines: [Lb.points],
+         updatable: Lb.updatable,
+         instance: Lb.instance,
+         colors: Yb,
+         useVertexAlpha: Lb.useVertexAlpha,
+         material: Lb.material
+       }, Qb)
```

#### 22. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L242-L250` → after: `L546-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L546-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L546-L691) · [Before (L242-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L242-L250)

```diff
-       return os(ss) ? `inverseSqrt(${Cs})` : `inversesqrt(${Cs})`
-     }
- 
-     function ys(ss, Cs, ts, ks) {
-       return os(ss) ? `select(${ks}, ${ts}, ${Cs})` : `((${Cs}) ? (${ts}) : (${ks}))`
-     }
- 
-     function Ws(ss, Cs, ts) {
-       return os(ss) ? `((${Cs}) - (${ts}) * floor((${Cs}) / (${ts})))` : `mod(${Cs}, ${ts})`
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Hb = Lb.points,
+         rb = Lb.instance,
+         mb = Lb.gapSize || 1,
+         Fb = Lb.dashSize || 3;
+       if (rb) {
+         const bb = bb => {
+           const Lb = Yb.l.Zero(),
+             Qb = bb.length / 6;
+           let Vb, Sb, fb, mb, Ab = 0,
+             Fb = 0;
+           for (fb = 0; fb < Hb.length - 1; fb++) Hb[fb + 1].subtractToRef(Hb[fb], Lb), Ab += Lb.length();
+           const wb = Ab / Qb,
+             Xb = rb._creationDataStorage.dashSize,
+             Gb = Xb * wb / (Xb + rb._creationDataStorage.gapSize);
+           for (fb = 0; fb < Hb.length - 1; fb++)
+ ... (130 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L252-L254` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L693-L700) · [Before (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L252-L254)

```diff
- 
-     function is(ss, Cs, ts) {
-       return os(ss) ? `${Cs} = vec4f(${ts}, ${Cs}.a);` : `${Cs}.rgb = ${ts};`
+     wb.ForceGLSL = !1;
+     class Xb extends fb.e {
+       constructor(bb, Lb) {
+         super(bb, Lb), this.intersectionThreshold = Lb.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L257-L258` → after: `L704-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L704-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L704-L748) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L257-L258)

```diff
-     function rs(ss, Cs, ts) {
-       return os(ss) ? `${Cs} = vec4f(${Cs}.rgb * (${ts}), ${Cs}.a);` : `${Cs}.rgb *= ${ts};`
+     function Tb() {
+       Gb || (Gb = !0, rb.b._LinesMeshParser = (bb, Lb) => wb.Parse(bb, Lb))
+     }(Yb = wb.prototype).enableEdgesRendering ?? (Yb.enableEdgesRendering = (0, Fb.e)("LinesMesh", "enableEdgesRendering")), (Vb = Xb.prototype).enableEdgesRendering ?? (Vb.enableEdgesRendering = (0, Fb.e)("InstancedLinesMesh", "enableEdgesRendering"))
+   },
+   42357: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(42366);
+     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
+       ...bb
+     } : null : bb.clone(Lb) : null;
+     class Hb {
+       static DeepCopy(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const rb = function(bb) {
+ ... (29 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L260-L262` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L750-L756) · [Before (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L260-L262)

```diff
- 
-     function Zs(ss, Cs, ts) {
-       return os(ss) ? `${Cs} = vec4f(${ts}, ${Cs}.w);` : `${Cs}.xyz = ${ts};`
+   },
+   41507: (bb, Lb, Qb) => {
+     function Yb() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L265` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L762) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L265)

```diff
-   43442: (ss, Cs, ts) => {
+   42366: (bb, Lb, Qb) => {
```

#### 27. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L267` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L764) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L267)

```diff
-       e: () => ks
+       d: () => Yb
```

#### 28. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L270-L271` → after: `L767-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L767-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L767-L782) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersRepository : ks.ShadersRepositoryWGSL
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+         if (!Qb || !Yb.MessageLimitReached) return;
+         const Vb = this._Levels[Lb];
+         Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
+       }
+       static _AddLogEntry(bb) {
+         Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
```

#### 29. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L273-L274` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L784-L787) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.ShadersStore : ks.ShadersStoreWGSL
+       static _FormatMessage(bb) {
+         const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
+           Qb = new Date;
+         return "[" + Lb(Qb.getHours()) + ":" + Lb(Qb.getMinutes()) + ":" + Lb(Qb.getSeconds()) + "]: " + bb
```

#### 30. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L276-L277` → after: `L789-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L789-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L789-L816) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? ks.IncludesShadersStore : ks.IncludesShadersStoreWGSL
+       static _LogDisabled(bb, Lb) {}
+       static _LogEnabled() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           Lb = arguments.length > 1 ? arguments[1] : void 0,
+           Qb = arguments.length > 2 ? arguments[2] : void 0;
+         const Vb = Array.isArray(Lb) ? Lb[0] : Lb;
+         if (void 0 !== Qb && !Yb._CheckLimit(Vb, Qb)) return;
+         const Hb = Yb._FormatMessage(Vb),
+           Sb = this._Levels[bb],
+           rb = Array.isArray(Lb) ? Lb.slice(1) : [];
+         Sb.logFunc && Sb.logFunc("BJS - " + Hb, ...rb);
+         const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
+         Yb._AddLogEntry(fb), Yb._GenerateLimitMessage(Vb, bb)
+       }
+       static get LogCache() {
+         return Yb._LogCache
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L280` → after: `L819-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L819-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/295.js#L819-L838) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/295.js#L280)

```diff
-     ks.ShadersRepository = "src/Shaders/", ks.ShadersStore = {}, ks.IncludesShadersStore = {}, ks.ShadersRepositoryWGSL = "src/ShadersWGSL/", ks.ShadersStoreWGSL = {}, ks.IncludesShadersStoreWGSL = {}
+     Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
+   },
+   44275: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [296];
+ export const ids = [296, 301];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L4)

```diff
-   44593: (ss, Cs, ts) => {
+   57452: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L6)

```diff
-       noaDevTools: () => xs
+       e: () => Sb
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L8-L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L8-L10) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L8-L12)

```diff
-     var ks = ts(40514),
-       os = ts(40500),
-       Es = ts(2808),
-       Ps = ts(2083),
-       Os = ts(44378);
+     var Yb = Qb(57397),
+       Vb = Qb(44180);
+     let Hb = !1;
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L14-L26` → after: `L12-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L12-L23) · [Before (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L14-L26)

```diff
-     function zs(ss) {
-       const {
-         CD: Cs
-       } = ss, ts = Cs.engine, ks = {
-         width: ts.getRenderWidth(),
-         height: ts.getRenderHeight()
-       };
-       return {
-         canvas: ts.getRenderingCanvas(),
-         maxTextureSize: ts.getCaps().maxTextureSize,
-         Nx: () => !ss.tD,
-         resize: (ss, Cs) => {
-           ts.setSize(ss, Cs)
+     function Sb() {
+       Hb || (Hb = !0, Vb.e.prototype._sphericalPolynomialTargetSize = 0, Vb.e.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(Vb.e.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Yb.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = bb, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L28-L29` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L25-L26) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L28-L29)

```diff
-         restoreSize: () => {
-           ts.setSize(ks.width, ks.height), Cs.resize()
+         set: function(bb) {
+           this._texture && (this._texture._sphericalPolynomial = bb)
```

#### 7. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L31-L228` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L28-L29) · [Before (L31-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L31-L228)

```diff
-         onFrameDrawn: ts => {
-           const ks = () => {
-             Cs.YB && ts()
-           };
-           return ss.on("afterRender", ks), () => {
-             ss.off("afterRender", ks)
-           }
-         }
-       }
-     }
-     var hs = ts(36361);
- 
-     function ps(ss, Cs) {
-       let {
-         width: hs,
-         height: ps,
- ... (182 more removed lines; see GitHub link above)
+         enumerable: !0,
+         configurable: !0
```

#### 8. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L231-L233` → after: `L32-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L32-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L32-L50) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L231-L233)

```diff
-     const xs = new class {
-       constructor() {
-         this.tools = hs.ALL_DEV_TOOLS
+   },
+   40741: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       Color3: () => Yb.c,
+       c: () => Yb.e
+     });
+     var Yb = Qb(40749);
+     (0, Yb.h)()
+   },
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Vb
+     });
+     var Yb = Qb(41349);
+     class Vb {
+       static GetPlanes(bb) {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L235-L236` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L52-L54) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L235-L236)

```diff
-       downloadScene(ss, Cs) {
-         return ps(ss, Cs)
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
```

#### 10. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L238-L242` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L56-L70) · [Before (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L238-L242)

```diff
-       async setAmbientLightIntensity(ss) {
-         const {
-           Color3: Cs
-         } = await Promise.all([ts.e(291), ts.e(294)]).then((() => ts(40275)));
-         (0, Es.e)().CD.JY().ambientColor = Cs.FromArray([ss, ss, ss])
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
+       }
+       static GetLeftPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
+       }
+       static GetRightPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
+       }
+       static GetTopPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
```

#### 11. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L244-L247` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L72-L74) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L244-L247)

```diff
-       capturePhoto(ss, Cs, ts) {
-         return function(ss, Cs, ts, ks) {
-           return (0, Os.e)(zs(ss), Cs, ts, ks)
-         }((0, Es.e)(), ss, Cs, ts)
+       static GetBottomPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
```

#### 12. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L249-L250` → after: `L76-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L76-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L76-L82) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, Os.k)(zs((0, Es.e)()))
+       static GetPlanesToRef(bb, Lb) {
+         Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
+       }
+       static IsPointInFrustum(bb, Lb) {
+         for (let Qb = 0; Qb < 6; Qb++)
+           if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
+         return !0
```

#### 13. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L254` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L86) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L254)

```diff
-   44378: (ss, Cs, ts) => {
+   41349: (bb, Lb, Qb) => {
```

#### 14. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L256-L258` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L88) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L256-L258)

```diff
-       e: () => Os,
-       h: () => hs,
-       k: () => zs
+       e: () => Vb
```

#### 15. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L260-L334` → after: `L90-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L90-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L90-L140) · [Before (L260-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L260-L334)

```diff
-     var ks = ts(2097);
-     const os = 33177600,
-       Es = 3e4;
-     let Ps = !1;
- 
-     function Os(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: Os = 1,
-         type: zs = "image/png",
-         quality: hs
-       } = ks;
-       return ss.Nx() ? Ps ? Promise.reject(new Error("A screenshot is already being taken")) : (Ps = !0, new Promise(((ks, ps) => {
-         let xs, Ds = 2,
-           qs = null;
-         const fs = () => {
- ... (59 more removed lines; see GitHub link above)
+     var Yb = Qb(40628);
+     class Vb {
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
+       }
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let bb = this.normal.getHashCode();
+ ... (35 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L336-L349` → after: `L142-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L142-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L142-L166) · [Before (L336-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L336-L349)

```diff
-         const os = ss.onFrameDrawn((() => {
-           os(), clearTimeout(ks), createImageBitmap(ss.canvas).then(Cs, ts)
-         }));
-         ks = setTimeout((() => {
-           os(), ts(new Error("No frame was drawn to take"))
-         }), Es)
-       })) : Promise.reject(new Error("No game is drawing"))
-     }
-     async function hs(ss, Cs, ts) {
-       try {
-         const os = await Os(ss, Cs, ts);
-         (0, ks.c)(os.blob, `bloxd-screenshot-${os.width}x${os.height}-${Date.now()}.png`)
-       } catch (os) {
-         console.error("Error taking screenshot:", os)
+         return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
+       }
+       isFrontFacingTo(bb, Lb) {
+         return Yb.l.Dot(this.normal, bb) <= Lb
+       }
+       signedDistanceTo(bb) {
+         return Yb.l.Dot(bb, this.normal) + this.d
+       }
+       static FromArray(bb) {
+         return new Vb(bb[0], bb[1], bb[2], bb[3])
+       }
+       static FromPoints(bb, Lb, Qb) {
+         const Yb = new Vb(0, 0, 0, 0);
+         return Yb.copyFromPoints(bb, Lb, Qb), Yb
+       }
+       static FromPositionAndNormal(bb, Lb) {
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L353` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L184) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L353)

```diff
-   40514: (ss, Cs, ts) => {
+   41678: (bb, Lb, Qb) => {
```

#### 18. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L355-L357` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L186) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L355-L357)

```diff
-       d: () => hs,
-       e: () => Os,
-       f: () => Ps
+       e: () => Yb
```

#### 19. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L391-L392` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L189-L190) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L391-L392)

```diff
-       constructor(ss, Cs) {
-         this.Zx = ss, this.engine = Cs, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
+       constructor(bb, Lb, Qb, Yb) {
+         this.x = bb, this.y = Lb, this.width = Qb, this.height = Yb
```

#### 20. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L394-L436` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L192-L199) · [Before (L394-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L394-L436)

```diff
-       apply(ss, Cs) {
-         if (!Cs) return;
-         const ts = Cs.getProjectionMatrix().m,
-           Ps = 0 === Es && 0 === ts[15],
-           Os = Cs.globalPosition,
-           {
-             engine: hs
-           } = this,
-           ps = Ps ? (0, os.d)(ts, hs.getRenderWidth(), hs.getRenderHeight()) : 0;
-         Os.x === this.eyeX && Os.y === this.eyeY && Os.z === this.eyeZ && ps === this.focalPx && Ps === this.culling || (this.epoch++, this.eyeX = Os.x, this.eyeY = Os.y, this.eyeZ = Os.z, this.focalPx = ps, this.culling = Ps);
-         const {
-           epoch: xs,
-           range: Ds
-         } = this, qs = this.Zx / 2, fs = qs * Math.sqrt(3), Hs = ss.data, Ts = ss.length;
-         let Ms = 0;
-         for (let Es = 0; Es < Ts; Es++) {
- ... (27 more removed lines; see GitHub link above)
+       toGlobal(bb, Lb) {
+         return new Yb(this.x * bb, this.y * Lb, this.width * bb, this.height * Lb)
+       }
+       toGlobalToRef(bb, Lb, Qb) {
+         return Qb.x = this.x * bb, Qb.y = this.y * Lb, Qb.width = this.width * bb, Qb.height = this.height * Lb, this
+       }
+       clone() {
+         return new Yb(this.x, this.y, this.width, this.height)
```

#### 21. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L440` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L203) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L440)

```diff
-   40500: (ss, Cs, ts) => {
+   57397: (bb, Lb, Qb) => {
```

#### 22. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L442-L443` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L205) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L442-L443)

```diff
-       b: () => zs,
-       e: () => Os
+       b: () => mb
```

#### 23. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L445-L455` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L207-L215) · [Before (L445-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L445-L455)

```diff
-     const ks = new WeakSet;
-     let os = 0;
-     const Es = new Set;
- 
-     function Ps(ss, Cs) {
-       ss._data = Cs
-     }
- 
-     function Os(ss) {
-       var Cs, ts;
-       (null !== (Cs = null === (ts = ss.getBuffer()) || void 0 === ts ? void 0 : ts.capacity) && void 0 !== Cs ? Cs : 0) > 0 && (ks.add(ss), 0 === os ? Ps(ss, null) : Es.add(ss))
+     var Yb = Qb(40628),
+       Vb = Qb(40659),
+       Hb = Qb(44178),
+       Sb = Qb(40630),
+       rb = Qb(40749);
+     class fb {
+       constructor(bb, Lb, Qb, Yb) {
+         this.name = bb, this.worldAxisForNormal = Lb, this.worldAxisForFileX = Qb, this.worldAxisForFileY = Yb
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L457-L467` → after: `L217-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L217-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L217-L282) · [Before (L457-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L457-L467)

```diff
- 
-     function zs(ss) {
-       os++;
-       for (const ts of function(ss) {
-           const Cs = new Set;
-           for (const os of ss) {
-             const ss = os.geometry;
-             for (const os of Object.values(null !== (ts = null === ss || void 0 === ss ? void 0 : ss.getVertexBuffers()) && void 0 !== ts ? ts : {})) {
-               var ts;
-               const ss = os.getWrapperBuffer();
-               ks.has(ss) && Cs.add(ss)
+     class mb {
+       static _NearestPow2Floor(bb) {
+         return bb <= 1 ? 1 : 1 << Math.floor(Math.log2(bb))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(bb) {
+         if (!bb.isCube) return null;
+         bb.N_()?.MG().flushFramebuffer();
+         const Lb = bb.getSize().width,
+           Qb = bb._sphericalPolynomialTargetSize,
+           Yb = Qb > 0 ? this._NearestPow2Floor(Qb) : 0,
+           Vb = !bb.noMipmap && !0 === bb._texture?.generateMipMaps,
+           Hb = Yb > 0 && Yb < Lb && Vb,
+           Sb = Hb ? Math.max(0, Math.round(Math.log2(Lb / Yb))) : 0,
+           rb = Hb ? Math.max(1, Math.floor(Lb / Math.pow(2, Sb))) : Lb,
+           fb = bb.readPixels(0, Sb, void 0, !1),
+           mb = bb.readPixels(1, Sb, void 0, !1);
+ ... (50 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L480-L487` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L344) · [Before (L480-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L480-L487)

```diff
- 
-     function hs(ss) {
-       const Cs = ss.getBuffer();
-       if (!Cs || !(Cs.capacity > 0)) return;
-       const ts = ss._engine,
-         ks = new Uint8Array(Cs.capacity);
-       ts.bindArrayBuffer(Cs), ts._gl.getBufferSubData(ts._gl.ARRAY_BUFFER, 0, ks), ts._resetVertexBufferBinding(), Ps(ss, ks)
-     }
+     mb._FileFaces = [new fb("right", new Yb.l(1, 0, 0), new Yb.l(0, 0, -1), new Yb.l(0, -1, 0)), new fb("left", new Yb.l(-1, 0, 0), new Yb.l(0, 0, 1), new Yb.l(0, -1, 0)), new fb("up", new Yb.l(0, 1, 0), new Yb.l(1, 0, 0), new Yb.l(0, 0, 1)), new fb("down", new Yb.l(0, -1, 0), ne … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L489` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L346) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L489)

```diff
-   40506: (ss, Cs, ts) => {
+   57268: (bb, Lb, Qb) => {
```

#### 27. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L491-L497` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L348-L349) · [Before (L491-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L491-L497)

```diff
-       b: () => Ps,
-       d: () => Es,
-       e: () => zs,
-       g: () => ks,
-       j: () => Os,
-       k: () => os,
-       l: () => hs
+       c: () => Yb.f,
+       e: () => Yb.n
```

#### 28. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L499-L513` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L351-L359) · [Before (L499-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L499-L513)

```diff
-     const ks = 6,
-       os = [0, 2, 4, 1, 3, 5, 0, 2],
-       Es = 6,
-       Ps = [1, 0, 3, 2, 5, 4];
-     for (let ps = Es; ps < os.length; ps++)
-       if (os[ps] !== os[ps - Es]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
-     const Os = os.length + 1,
-       zs = (() => {
-         const ss = [];
-         for (let Cs = 0; Cs < Es; Cs++) ss[os[Cs]] = Cs;
-         return ss
-       })();
- 
-     function hs(ss) {
-       return !!ss && ss.backFaceCulling && (0 === ss.transparencyMode || 1 === ss.transparencyMode)
+     var Yb = Qb(44226);
+     (0, Yb.p)()
+   },
+   41507: (bb, Lb, Qb) => {
+     function Yb() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L516` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L365) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L516)

```diff
-   40519: (ss, Cs, ts) => {
+   57424: (bb, Lb, Qb) => {
```

#### 30. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L518-L522` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L367) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L518-L522)

```diff
-       d: () => Os,
-       e: () => zs,
-       g: () => ps,
-       k: () => hs,
-       n: () => fs
+       e: () => Hb
```

#### 31. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L524-L531` → after: `L369-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L369-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L369-L407) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L524-L531)

```diff
-     var ks = ts(40506);
-     const os = 1 / 16,
-       Es = 1 / 64,
-       Ps = 2048;
-     ks.g;
- 
-     function Os(ss, Cs, ts) {
-       return Math.min(Math.abs(ss[0] * Cs), Math.abs(ss[5] * ts)) / 2
+     var Yb = Qb(57417),
+       Vb = Qb(57427);
+     class Hb {
+       static ExpandRGBDTexture(bb) {
+         const Lb = bb._texture;
+         if (!Lb || !bb.isRGBD) return;
+         const Vb = Lb.MG(),
+           Hb = Vb.getCaps(),
+           Sb = Lb.isReady;
+         let rb = !1;
+         Hb.textureHalfFloatRender && Hb.textureHalfFloatLinearFiltering ? (rb = !0, Lb.type = 2) : Hb.textureFloatRender && Hb.textureFloatLinearFiltering && (rb = !0, Lb.type = 1), rb && (Lb.isReady = !1, Lb._isRGBD = !1, Lb.invertY = !1);
+         const fb = async () => {
+           const Hb = Vb.isWebGPU,
+             Sb = Hb ? 1 : 0;
+           Lb.isReady = !1, Hb ? await Qb.e(702).then((() => Qb(68174))) : await Qb.e(684).then((() => Qb(68183)));
+           const rb = new Yb.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, Vb, !1, void 0, Lb.type, void 0, null, !1, void 0, Sb);
+ ... (23 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L533-L535` → after: `L409-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L409-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L409-L452) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L533-L535)

```diff
- 
-     function zs(ss, Cs) {
-       return os + Es * ss * ss / Cs
+   },
+   68019: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AsyncLoop: () => Yb.e,
+       RegisterTools: () => Yb.f,
+       Tools: () => Yb.g,
+       className: () => Yb.k
+     });
+     var Yb = Qb(44290);
+     (0, Yb.f)()
+   },
+   57466: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Vb
+     });
+     class Yb {
+ ... (28 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L537-L540` → after: `L454-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L454-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L454-L480) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L537-L540)

```diff
- 
-     function hs(ss, Cs, ts, os, Es) {
-       const Ps = ks.j;
-       return ps(ss[Ps], ss[Ps + 1], ss[Ps + 2], ss[Ps + 3], ss[Ps + 4], ss[Ps + 5], Cs, ts, os, Es)
+     class Vb extends Yb {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vb.DefaultOptions;
+         super([]), this._maxWorkers = bb, this._createWorkerAsync = Lb, this._options = Qb
+       }
+       push(bb) {
+         if (!this._executeOnIdleWorker(bb))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const Lb = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(Lb), this._execute(Lb, bb)
+           } else this._pendingActions.push(bb)
+       }
+       _execute(bb, Lb) {
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L542-L544` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L482-L483) · [Before (L542-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L542-L544)

```diff
- 
-     function ps(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
-       return (Ps <= ss - hs ? 0 : 1) | (Ps >= Cs + hs ? 0 : 2) | (Os <= ts - hs ? 0 : 4) | (Os >= ks + hs ? 0 : 8) | (zs <= os - hs ? 0 : 16) | (zs >= Es + hs ? 0 : 32)
+     Vb.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
```

#### 35. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L546` → after: `L485-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L485-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L485-L619) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L546)

```diff
-     const xs = (() => {
+   },
+   68045: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AbstractThreeMfSerializer: () => Wr,
+       BVHExporter: () => gS,
+       ContentTypeFileName: () => Xr,
+       DefaultXmlSerializerFormatOptions: () => qS,
+       DefaultXmlSerializerNumberOptions: () => CS,
+       EXT_lights_area: () => kV,
+       EXT_mesh_gpu_instancing: () => hY,
+       EXT_texture_avif: () => VS,
+       EXT_texture_webp: () => bS,
+       GLTF2Export: () => EY,
+       GLTFData: () => mb,
+       GetXmlFieldMeta: () => ES,
+       GetXmlName: () => OS,
+ ... (119 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L548-L557` → after: `L621-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L621-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L621-L650) · [Before (L548-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L548-L557)

```diff
-         for (let Cs = 0; Cs < ks.k.length; Cs++) {
-           let ts = 0;
-           for (let os = Cs + 1; os <= ks.k.length; os++) {
-             const Es = 1 << ks.k[os - 1];
-             if (ts & Es) break;
-             ts |= Es, ss.push({
-               start: Cs,
-               end: os,
-               Jo: ts
-             })
+         let fb = 1,
+           mb = 1;
+         Lb && (Qb || (Qb = "mat"), rb.push("mtllib " + Qb + ".mtl"));
+         for (let Ab = 0; Ab < bb.length; Ab++) {
+           const Qb = bb[Ab],
+             Fb = Qb.name || `mesh${Ab}}`;
+           rb.push(`o ${Fb}`);
+           let wb = null;
+           if (Sb) {
+             const bb = Qb.computeWorldMatrix(!0);
+             wb = new Yb.Matrix, bb.invertToRef(wb), Qb.bakeTransformIntoVertices(bb)
+           }
+           if (Lb) {
+             const bb = Qb.material;
+             bb && rb.push("usemtl " + bb.id)
+           }
+ ... (14 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L560-L566` → after: `L671-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L671-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L671-L680) · [Before (L560-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L560-L566)

```diff
-         return ss
-       })(),
-       Ds = [];
- 
-     function qs(ss, Cs) {
-       const ts = ks.e[Cs];
-       return ss[ts + 1] - ss[ts]
+         return rb.join("\n")
+       }
+       static MTL(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "mat1";
+         const Qb = [],
+           Yb = bb.material;
+         Qb.push("newmtl " + Lb), Qb.push("  Ns " + Yb.specularPower.toFixed(4)), Qb.push("  Ni 1.5000"), Qb.push("  d " + Yb.alpha.toFixed(4)), Qb.push("  Tr 0.0000"), Qb.push("  Tf 1.0000 1.0000 1.0000"), Qb.push("  illum 2"), Qb.push("  Ka " + Yb.ambientColor.r.toFixed(4) + " " … [truncated]
+         Yb.ambientTexture && Qb.push("  map_Ka " + Yb.ambientTexture.name), Yb.diffuseTexture && Qb.push("  map_Kd " + Yb.diffuseTexture.name), Yb.specularTexture && Qb.push("  map_Ks " + Yb.specularTexture.name), Yb.bumpTexture && Qb.push("  map_bump -imfchan z " + Yb.bumpTextur … [truncated]
+         return Qb.join("\n")
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L568-L603` → after: `L682-L16192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L682-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/296.js#L682-L16192) · [Before (L568-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/296.js#L568-L603)

```diff
- 
-     function fs(ss, Cs, ts) {
-       let os = 0;
-       for (let Ps = 0; Ps < ks.g; Ps++) qs(ss, Ps) > 0 && (os |= 1 << Ps);
-       if (0 === (Cs &= os)) return 0;
-       if (Cs === os) return ts[0] = 0, ts[1] = ss[ks.d], 1;
-       let Es = null,
-         Os = 1 / 0;
-       for (const hs of function(ss) {
-           let Cs = Ds[ss];
-           if (Cs) return Cs;
-           const ts = new Map,
-             ks = (ss, Cs) => {
-               const ks = 4 * ss + Cs.length / 2;
-               ts.has(ks) || ts.set(ks, {
-                 Jo: ss,
- ... (20 more removed lines; see GitHub link above)
+     var rb = 0,
+       fb = Qb(57268);
+     class mb {
+       constructor() {
+         this.files = {}
+       }
+       get glTFFiles() {
+         return this.files
+       }
+       downloadFiles() {
+         for (const bb in this.files) {
+           const Lb = this.files[bb],
+             Qb = new Blob([Lb], {
+               type: (0, fb.c)(bb)
+             });
+           Vb.Tools.Download(Qb, bb)
+ ... (15495 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (119 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [297, 298];
+ export const ids = [297];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   43808: (ss, Cs, ts) => {
+   40647: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L6-L7)

```diff
-       e: () => ps,
-       h: () => Ds
+       e: () => Vb
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L54` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L8-L30) · [Before (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L9-L54)

```diff
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(40170),
-       Ps = ts(40282),
-       Os = ts(43814),
-       zs = ts(43787),
-       hs = ts(40220);
-     let ps = (() => {
-         var ss;
-         let Cs, ts, zs = Os.c,
-           hs = [],
-           ps = [],
-           xs = [],
-           Ds = [];
-         return ss = class extends zs {
-           constructor(ss, Cs, ts, os) {
- ... (30 more removed lines; see GitHub link above)
+     var Yb = Qb(40655);
+     class Vb {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     Vb.Instances = [], Vb.OnEnginesDisposedObservable = new Yb.c, Vb._LastCreatedScene = null, Vb.UseFallbackTexture = !0, Vb.FallbackTexture = ""
+   },
+   40642: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb
+     });
+     class Yb {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L56-L92` → after: `L32-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L32-L46) · [Before (L56-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L56-L92)

```diff
-         }, (() => {
-           const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(zs[Symbol.metadata] ?? null) : void 0;
-           Cs = [(0, os.f)()], ts = [(0, os.A)()], (0, ks.h)(null, null, Cs, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: ss => "groundColor" in ss,
-               get: ss => ss.groundColor,
-               set: (ss, Cs) => {
-                 ss.groundColor = Cs
-               }
-             },
-             metadata: Es
-           }, hs, ps), (0, ks.h)(null, null, ts, {
- ... (21 more removed lines; see GitHub link above)
+         Yb.MatrixUse64Bits = bb, Yb.MatrixCurrentType = Yb.MatrixUse64Bits ? Array : Float32Array, Yb.MatrixTrackedMatrices = null
+       }
+     }
+     Yb.MatrixUse64Bits = !1, Yb.MatrixTrackPrecisionChange = !0, Yb.MatrixCurrentType = Float32Array, Yb.MatrixTrackedMatrices = []
+   },
+   40665: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       d: () => mb,
+       f: () => fb,
+       h: () => Yb,
+       j: () => Hb,
+       m: () => Sb
+     });
+     class Yb {}
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L94-L95` → after: `L48-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L48-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L48-L93) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L94-L95)

```diff
-     function Ds() {
-       xs || (xs = !0, zs.e.AddNodeConstructor("Light_Type_3", ((ss, Cs) => () => new ps(ss, Es.r.Zero(), Cs))), (0, hs.g)("BABYLON.HemisphericLight", ps))
+     function Vb(bb) {
+       bb.updateFlag = Yb._UpdateFlagSeed++
+     }
+ 
+     function Hb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const Vb = bb.hrb(),
+         Hb = Lb.hrb(),
+         Sb = Vb[0],
+         rb = Vb[1],
+         fb = Vb[2],
+         mb = Vb[3],
+         Ab = Vb[4],
+         Fb = Vb[5],
+         wb = Vb[6],
+         Xb = Vb[7],
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L98` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L166) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L98)

```diff
-   40833: (ss, Cs, ts) => {
+   40628: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L100` → after: `L168-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L168-L174) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L100)

```diff
-       e: () => os
+       c: () => Tb,
+       d: () => Gb,
+       g: () => Nb,
+       h: () => ib,
+       i: () => Fb,
+       l: () => wb,
+       m: () => Xb
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L102` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L176-L183) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L102)

```diff
-     var ks = ts(40841);
+     var Yb = Qb(40630),
+       Vb = Qb(40638),
+       Hb = Qb(40642),
+       Sb = Qb(40647),
+       rb = Qb(40659),
+       fb = Qb(40665),
+       mb = Qb(40674);
+     const Ab = bb => parseInt(bb.toString().replace(/\W/g, ""));
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L104-L107` → after: `L185-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L185-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L185-L674) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L104-L107)

```diff
-       static GetPlanes(ss) {
-         const Cs = [];
-         for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
-         return os.GetPlanesToRef(ss, Cs), Cs
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = bb, this.y = Lb
+       }
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
+       }
+       getClassName() {
+         return "Vector2"
+       }
+       getHashCode() {
+         let bb = Ab(this.x);
+         return bb = 397 * bb ^ Ab(this.y), bb
+       }
+       toArray(bb) {
+ ... (474 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L109` → after: `L676-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L676-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L676-L908) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L109)

```diff
-       static GetNearPlaneToRef(ss, Cs) {
+       isNonUniformWithinEpsilon(bb) {
+         const Lb = Math.abs(this._x),
+           Qb = Math.abs(this._y);
+         if (!(0, rb.WithinEpsilon)(Lb, Qb, bb)) return !0;
+         const Yb = Math.abs(this._z);
+         return !(0, rb.WithinEpsilon)(Lb, Yb, bb) || !(0, rb.WithinEpsilon)(Qb, Yb, bb)
+       }
+       get isNonUniform() {
+         const bb = Math.abs(this._x);
+         if (bb !== Math.abs(this._y)) return !0;
+         return bb !== Math.abs(this._z)
+       }
+       floorToRef(bb) {
+         return bb._x = Math.floor(this._x), bb._y = Math.floor(this._y), bb._z = Math.floor(this._z), bb._isDirty = !0, bb
+       }
+       floor() {
+ ... (217 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L111` → after: `L910-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L910-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L910-L1175) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L111)

```diff
-         Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
+         return Vb._x = bb * Hb[0] + Lb * Hb[4] + Qb * Hb[8], Vb._y = bb * Hb[1] + Lb * Hb[5] + Qb * Hb[9], Vb._z = bb * Hb[2] + Lb * Hb[6] + Qb * Hb[10], Vb._isDirty = !0, Vb
+       }
+       static CatmullRom(bb, Lb, Qb, Yb, Vb) {
+         const Hb = Vb * Vb,
+           Sb = Vb * Hb,
+           rb = .5 * (2 * Lb._x + (-bb._x + Qb._x) * Vb + (2 * bb._x - 5 * Lb._x + 4 * Qb._x - Yb._x) * Hb + (-bb._x + 3 * Lb._x - 3 * Qb._x + Yb._x) * Sb),
+           fb = .5 * (2 * Lb._y + (-bb._y + Qb._y) * Vb + (2 * bb._y - 5 * Lb._y + 4 * Qb._y - Yb._y) * Hb + (-bb._y + 3 * Lb._y - 3 * Qb._y + Yb._y) * Sb),
+           mb = .5 * (2 * Lb._z + (-bb._z + Qb._z) * Vb + (2 * bb._z - 5 * Lb._z + 4 * Qb._z - Yb._z) * Hb + (-bb._z + 3 * Lb._z - 3 * Qb._z + Yb._z) * Sb);
+         return new wb(rb, fb, mb)
+       }
+       static Clamp(bb, Lb, Qb) {
+         const Yb = new wb;
+         return wb.ClampToRef(bb, Lb, Qb, Yb), Yb
+       }
+       static ClampToRef(bb, Lb, Qb, Yb) {
+         let Vb = bb._x;
+ ... (250 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L113` → after: `L1177-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1177-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1177-L1403) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L113)

```diff
-       static GetFarPlaneToRef(ss, Cs) {
+       EAb(bb) {
+         return this.x -= bb.x, this.y -= bb.y, this.z -= bb.z, this.w -= bb.w, this
+       }
+       subtract(bb) {
+         return new Xb(this._x - bb.x, this._y - bb.y, this._z - bb.z, this._w - bb.w)
+       }
+       subtractToRef(bb, Lb) {
+         return Lb.x = this._x - bb.x, Lb.y = this._y - bb.y, Lb.z = this._z - bb.z, Lb.w = this._w - bb.w, Lb
+       }
+       subtractFromFloats(bb, Lb, Qb, Yb) {
+         return new Xb(this._x - bb, this._y - Lb, this._z - Qb, this._w - Yb)
+       }
+       subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
+         return Vb.x = this._x - bb, Vb.y = this._y - Lb, Vb.z = this._z - Qb, Vb.w = this._w - Yb, Vb
+       }
+       dT() {
+ ... (211 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L115` → after: `L1405-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1405-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1405-L1418) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L115)

```diff
-         Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
+         return Hb.x = bb * Sb[0] + Lb * Sb[4] + Qb * Sb[8], Hb.y = bb * Sb[1] + Lb * Sb[5] + Qb * Sb[9], Hb.z = bb * Sb[2] + Lb * Sb[6] + Qb * Sb[10], Hb.w = Yb, Hb
+       }
+       static FromVector3(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new Xb(bb._x, bb._y, bb._z, Lb)
+       }
+       static Dot(bb, Lb) {
+         return bb.x * Lb.x + bb.y * Lb.y + bb.z * Lb.z + bb.w * Lb.w
+       }
+     }
+     Xb._V8PerformanceHack = new Xb(.5, .5, .5, .5), Xb._ZeroReadOnly = Xb.Zero();
+     class Gb {
+       get x() {
+         return this._x
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L117-L119` → after: `L1420-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1420-L1421) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L117-L119)

```diff
-       static GetLeftPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[0], Cs.normal.y = ts[7] + ts[4], Cs.normal.z = ts[11] + ts[8], Cs.d = ts[15] + ts[12], Cs.normalize()
+       set x(bb) {
+         this._x = bb, this._isDirty = !0
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L121-L123` → after: `L1423-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1423-L1424) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L121-L123)

```diff
-       static GetRightPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] - ts[0], Cs.normal.y = ts[7] - ts[4], Cs.normal.z = ts[11] - ts[8], Cs.d = ts[15] - ts[12], Cs.normalize()
+       get y() {
+         return this._y
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L125-L127` → after: `L1426-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1426-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1426-L1427) · [Before (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L125-L127)

```diff
-       static GetTopPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] - ts[1], Cs.normal.y = ts[7] - ts[5], Cs.normal.z = ts[11] - ts[9], Cs.d = ts[15] - ts[13], Cs.normalize()
+       set y(bb) {
+         this._y = bb, this._isDirty = !0
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L129-L131` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1429-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1429-L1430) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L129-L131)

```diff
-       static GetBottomPlaneToRef(ss, Cs) {
-         const ts = ss.m;
-         Cs.normal.x = ts[3] + ts[1], Cs.normal.y = ts[7] + ts[5], Cs.normal.z = ts[11] + ts[9], Cs.d = ts[15] + ts[13], Cs.normalize()
+       get z() {
+         return this._z
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L133-L134` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1432-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1432-L1433) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L133-L134)

```diff
-       static GetPlanesToRef(ss, Cs) {
-         os.GetNearPlaneToRef(ss, Cs[0]), os.GetFarPlaneToRef(ss, Cs[1]), os.GetLeftPlaneToRef(ss, Cs[2]), os.GetRightPlaneToRef(ss, Cs[3]), os.GetTopPlaneToRef(ss, Cs[4]), os.GetBottomPlaneToRef(ss, Cs[5])
+       set z(bb) {
+         this._z = bb, this._isDirty = !0
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L136-L139` → after: `L1435-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1435-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1435-L1436) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L136-L139)

```diff
-       static IsPointInFrustum(ss, Cs) {
-         for (let ts = 0; ts < 6; ts++)
-           if (Cs[ts].dotCoordinate(ss) < 0) return !1;
-         return !0
+       get w() {
+         return this._w
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L141-L150` → after: `L1438-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1438-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1438-L1439) · [Before (L141-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L141-L150)

```diff
-     }
-   },
-   40841: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => os
-     });
-     var ks = ts(40170);
-     class os {
-       constructor(ss, Cs, ts, os) {
-         this.normal = new ks.r(ss, Cs, ts), this.d = os
+       set w(bb) {
+         this._w = bb, this._isDirty = !0
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L152-L153` → after: `L1441-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1441-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1441-L1446) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L152-L153)

```diff
-       xOs() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         this._isDirty = !0, this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L155-L156` → after: `L1448-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1448-L1449) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L155-L156)

```diff
-       clone() {
-         return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
+       toString() {
+         return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L159` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1452) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L159)

```diff
-         return "Plane"
+         return "Quaternion"
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L162-L163` → after: `L1455-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1455-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1455-L1456) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L162-L163)

```diff
-         let ss = this.normal.getHashCode();
-         return ss = 397 * ss ^ this.d, ss
+         let bb = Ab(this._x);
+         return bb = 397 * bb ^ Ab(this._y), bb = 397 * bb ^ Ab(this._z), bb = 397 * bb ^ Ab(this._w), bb
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L165-L168` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1458-L1459) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L165-L168)

```diff
-       normalize() {
-         const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let Cs = 0;
-         return 0 !== ss && (Cs = 1 / ss), this.normal.x *= Cs, this.normal.y *= Cs, this.normal.z *= Cs, this.d *= Cs, this
+       hrb() {
+         return [this._x, this._y, this._z, this._w]
```

#### 27. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L170-L182` → after: `L1461-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1461-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1461-L1463) · [Before (L170-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L170-L182)

```diff
-       transform(ss) {
-         const Cs = os._TmpMatrix;
-         ss.invertToRef(Cs);
-         const ts = Cs.m,
-           ks = this.normal.x,
-           Es = this.normal.y,
-           Ps = this.normal.z,
-           Os = this.d,
-           zs = ks * ts[0] + Es * ts[1] + Ps * ts[2] + Os * ts[3],
-           hs = ks * ts[4] + Es * ts[5] + Ps * ts[6] + Os * ts[7],
-           ps = ks * ts[8] + Es * ts[9] + Ps * ts[10] + Os * ts[11],
-           xs = ks * ts[12] + Es * ts[13] + Ps * ts[14] + Os * ts[15];
-         return new os(zs, hs, ps, xs)
+       toArray(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return bb[Lb] = this._x, bb[Lb + 1] = this._y, bb[Lb + 2] = this._z, bb[Lb + 3] = this._w, this
```

#### 28. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L184-L185` → after: `L1465-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1465-L1467) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L184-L185)

```diff
-       dotCoordinate(ss) {
-         return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
+       HF(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return Gb.FromArrayToRef(bb, Lb, this)
```

#### 29. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L187-L199` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1469-L1470) · [Before (L187-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L187-L199)

```diff
-       copyFromPoints(ss, Cs, ts) {
-         const ks = Cs.x - ss.x,
-           os = Cs.y - ss.y,
-           Es = Cs.z - ss.z,
-           Ps = ts.x - ss.x,
-           Os = ts.y - ss.y,
-           zs = ts.z - ss.z,
-           hs = os * zs - Es * Os,
-           ps = Es * Ps - ks * zs,
-           xs = ks * Os - os * Ps,
-           Ds = Math.sqrt(hs * hs + ps * ps + xs * xs);
-         let qs;
-         return qs = 0 !== Ds ? 1 / Ds : 0, this.normal.x = hs * qs, this.normal.y = ps * qs, this.normal.z = xs * qs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
+       equals(bb) {
+         return bb && this._x === bb._x && this._y === bb._y && this._z === bb._z && this._w === bb._w
```

#### 30. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L201-L202` → after: `L1472-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1472-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1472-L1474) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L201-L202)

```diff
-       isFrontFacingTo(ss, Cs) {
-         return ks.r.Dot(this.normal, ss) <= Cs
+       equalsWithEpsilon(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
+         return bb && (0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, bb._w, Lb)
```

#### 31. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L204-L205` → after: `L1476-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1476-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1476-L1478) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L204-L205)

```diff
-       signedDistanceTo(ss) {
-         return ks.r.Dot(ss, this.normal) + this.d
+       isApprox(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.b;
+         return bb && ((0, rb.WithinEpsilon)(this._x, bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, bb._y, Lb) && (0, rb.WithinEpsilon)(this._z, bb._z, Lb) && (0, rb.WithinEpsilon)(this._w, bb._w, Lb) || (0, rb.WithinEpsilon)(this._x, -bb._x, Lb) && (0, rb.WithinEpsilon)(this._y, - … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L207-L208` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1480-L1481) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L207-L208)

```diff
-       static FromArray(ss) {
-         return new os(ss[0], ss[1], ss[2], ss[3])
+       clone() {
+         return new Gb(this._x, this._y, this._z, this._w)
```

#### 33. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L210-L212` → after: `L1483-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1483-L1484) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L210-L212)

```diff
-       static FromPoints(ss, Cs, ts) {
-         const ks = new os(0, 0, 0, 0);
-         return ks.copyFromPoints(ss, Cs, ts), ks
+       qD(bb) {
+         return this._x = bb._x, this._y = bb._y, this._z = bb._z, this._w = bb._w, this._isDirty = !0, this
```

#### 34. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L214-L216` → after: `L1486-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1486-L1487) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L214-L216)

```diff
-       static FromPositionAndNormal(ss, Cs) {
-         const ts = new os(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(ss, Cs, ts)
+       vYb(bb, Lb, Qb, Yb) {
+         return this._x = bb, this._y = Lb, this._z = Qb, this._w = Yb, this._isDirty = !0, this
```

#### 35. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L218-L219` → after: `L1489-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1489-L1490) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L218-L219)

```diff
-       static FromPositionAndNormalToRef(ss, Cs, ts) {
-         return ts.normal.UW(Cs), ts.normal.normalize(), ts.d = -ss.dot(ts.normal), ts
+       set(bb, Lb, Qb, Yb) {
+         return this.vYb(bb, Lb, Qb, Yb)
```

#### 36. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L221-L223` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1492-L1493) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L221-L223)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(ss, Cs, ts) {
-         const os = -(Cs.x * ss.x + Cs.y * ss.y + Cs.z * ss.z);
-         return ks.r.Dot(ts, Cs) + os
+       sYb(bb) {
+         return this.vYb(bb, bb, bb, bb)
```

#### 37. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L225-L234` → after: `L1495-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1495-L1496) · [Before (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L225-L234)

```diff
-     }
-     os._TmpMatrix = ks.b.Identity()
-   },
-   41185: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => ks
-     });
-     class ks {
-       constructor(ss, Cs, ts, ks) {
-         this.x = ss, this.y = Cs, this.width = ts, this.height = ks
+       add(bb) {
+         return new Gb(this._x + bb._x, this._y + bb._y, this._z + bb._z, this._w + bb._w)
```

#### 38. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L236-L237` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1498-L1499) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L236-L237)

```diff
-       toGlobal(ss, Cs) {
-         return new ks(this.x * ss, this.y * Cs, this.width * ss, this.height * Cs)
+       addInPlace(bb) {
+         return this._x += bb._x, this._y += bb._y, this._z += bb._z, this._w += bb._w, this._isDirty = !0, this
```

#### 39. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L239-L240` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1501-L1502) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L239-L240)

```diff
-       toGlobalToRef(ss, Cs, ts) {
-         return ts.x = this.x * ss, ts.y = this.y * Cs, ts.width = this.width * ss, ts.height = this.height * Cs, this
+       addToRef(bb, Lb) {
+         return Lb._x = this._x + bb._x, Lb._y = this._y + bb._y, Lb._z = this._z + bb._z, Lb._w = this._w + bb._w, Lb._isDirty = !0, Lb
```

#### 40. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L242-L243` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1504-L1505) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L242-L243)

```diff
-       clone() {
-         return new ks(this.x, this.y, this.width, this.height)
+       addInPlaceFromFloats(bb, Lb, Qb, Yb) {
+         return this._x += bb, this._y += Lb, this._z += Qb, this._w += Yb, this._isDirty = !0, this
```

#### 41. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L245-L286` → after: `L1507-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1507-L1508) · [Before (L245-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L245-L286)

```diff
-     }
-   },
-   41868: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Es
-     });
-     var ks = ts(41872);
-     const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
-       ...ss
-     } : null : ss.clone(Cs) : null;
-     class Es {
-       static DeepCopy(ss, Cs, ts, Es) {
-         let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Os = function(ss) {
-           const Cs = [];
-           do {
- ... (26 more removed lines; see GitHub link above)
+       subtractToRef(bb, Lb) {
+         return Lb._x = this._x - bb._x, Lb._y = this._y - bb._y, Lb._z = this._z - bb._z, Lb._w = this._w - bb._w, Lb._isDirty = !0, Lb
```

#### 42. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L288-L355` → after: `L1510-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1510-L1511) · [Before (L288-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L288-L355)

```diff
-     }
-   },
-   40984: (ss, Cs, ts) => {
-     function ks() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
-         const Cs = 16 * Math.random() | 0;
-         return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
-       }))
-     }
-     ts.d(Cs, {
-       d: () => ks
-     })
-   },
-   41872: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ks
- ... (52 more removed lines; see GitHub link above)
+       subtractFromFloats(bb, Lb, Qb, Yb) {
+         return this.subtractFromFloatsToRef(bb, Lb, Qb, Yb, new Gb)
```

#### 43. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L357-L393` → after: `L1513-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1513-L1514) · [Before (L357-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L357-L393)

```diff
-     }
-     ks.NoneLogLevel = 0, ks.MessageLogLevel = 1, ks.WarningLogLevel = 2, ks.ErrorLogLevel = 4, ks.AllLogLevel = 7, ks.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", ks._LogCache = "", ks._LogLimitOutputs = {}, ks._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], ks.errorsCount = 0, ks.Log = ks._LogEnabled.bind(ks, ks.MessageLogLevel), ks.Warn = ks._LogEnabled.bind(ks, ks.WarningLogLevel), ks.Error = ks._LogEnabled.bind(ks, ks.ErrorLogLevel)
-   },
-   67145: (ss, Cs, ts) => {
- ... (21 more removed lines; see GitHub link above)
+       subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
+         return Vb._x = this._x - bb, Vb._y = this._y - Lb, Vb._z = this._z - Qb, Vb._w = this._w - Yb, Vb._isDirty = !0, Vb
```

#### 44. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L395-L396` → after: `L1516-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1516-L1517) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L395-L396)

```diff
-       _gatherImports(ss, Cs) {
-         ss ? (this._webGPUReady = !0, Cs.push(Promise.all([ts.e(727).then((() => ts(67386))), ts.e(728).then((() => ts(67388)))]))) : Cs.push(Promise.all([ts.e(729).then((() => ts(67391))), ts.e(730).then((() => ts(67395)))]))
+       subtract(bb) {
+         return new Gb(this._x - bb._x, this._y - bb._y, this._z - bb._z, this._w - bb._w)
```

#### 45. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L398-L412` → after: `L1519-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1519-L1520) · [Before (L398-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L398-L412)

```diff
-       constructor(ss) {
-         const Cs = {
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: ss,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || zs.e.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           vertexShader: ps.VertexUrl,
-           fragmentShader: ps.FragmentUrl,
-           uniforms: ps.Uniforms
-         };
-         super({
-           ...Cs,
-           defines: ps._GetDefines(Cs.engine)
-         }), this.texelSize = new hs.n(0, 0)
+       EAb(bb) {
+         return this._x -= bb._x, this._y -= bb._y, this._z -= bb._z, this._w -= bb._w, this._isDirty = !0, this
```

#### 46. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L414-L416` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1522-L1523) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L414-L416)

```diff
-       bind() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         super.bind(ss), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       scale(bb) {
+         return new Gb(this._x * bb, this._y * bb, this._z * bb, this._w * bb)
```

#### 47. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L418-L422` → after: `L1525-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1525-L1526) · [Before (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L418-L422)

```diff
-     }
-     ps.VertexUrl = "fxaa", ps.FragmentUrl = "fxaa", ps.Uniforms = ["texelSize"];
-     class xs extends Es.d {
-       getClassName() {
-         return "FxaaPostProcess"
+       scaleToRef(bb, Lb) {
+         return Lb._x = this._x * bb, Lb._y = this._y * bb, Lb._z = this._z * bb, Lb._w = this._w * bb, Lb._isDirty = !0, Lb
```

#### 48. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L424-L445` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1528-L1529) · [Before (L424-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L424-L445)

```diff
-       constructor(ss, Cs) {
-         let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           os = arguments.length > 3 ? arguments[3] : void 0,
-           Es = arguments.length > 4 ? arguments[4] : void 0,
-           Ps = arguments.length > 5 ? arguments[5] : void 0,
-           Os = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const zs = {
-           uniforms: ps.Uniforms,
-           size: "number" === typeof Cs ? Cs : void 0,
-           camera: ts,
-           samplingMode: os || ks.f.BILINEAR_SAMPLINGMODE,
-           engine: Es,
-           reusable: Ps,
-           textureType: Os,
-           ...Cs
-         };
- ... (6 more removed lines; see GitHub link above)
+       scaleInPlace(bb) {
+         return this._x *= bb, this._y *= bb, this._z *= bb, this._w *= bb, this._isDirty = !0, this
```

#### 49. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L447-L448` → after: `L1531-L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1531-L1532) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L447-L448)

```diff
-       static _Parse(ss, Cs, ts, ks) {
-         return Ps.c.Parse((() => new xs(ss.name, ss.options, Cs, ss.renderTargetSamplingMode, ts.zH(), ss.reusable)), ss, ts, ks)
+       scaleAndAddToRef(bb, Lb) {
+         return Lb._x += this._x * bb, Lb._y += this._y * bb, Lb._z += this._z * bb, Lb._w += this._w * bb, Lb._isDirty = !0, Lb
```

#### 50. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L450-L459` → after: `L1534-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1534-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1534-L1536) · [Before (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L450-L459)

```diff
-     }
-     var Ds = ts(41872),
-       qs = ts(43686),
-       fs = ts(56713),
-       Hs = ts(56694),
-       Ts = ts(43478);
-     const Ms = 0;
-     class ws {
-       constructor(ss, Cs, ts) {
-         this.name = ss, this._parentTask = Cs, this._context = ts, this.disabled = !1
+       multiply(bb) {
+         const Lb = new Gb(0, 0, 0, 1);
+         return this.multiplyToRef(bb, Lb), Lb
```

#### 51. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L461-L462` → after: `L1538-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1538-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1538-L1543) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L461-L462)

```diff
-       setInitializeFunc(ss) {
-         this._initFunc = ss
+       multiplyToRef(bb, Lb) {
+         const Qb = this._x * bb._w + this._y * bb._z - this._z * bb._y + this._w * bb._x,
+           Yb = -this._x * bb._z + this._y * bb._w + this._z * bb._x + this._w * bb._y,
+           Vb = this._x * bb._y - this._y * bb._x + this._z * bb._w + this._w * bb._z,
+           Hb = -this._x * bb._x - this._y * bb._y - this._z * bb._z + this._w * bb._w;
+         return Lb.vYb(Qb, Yb, Vb, Hb), Lb
```

#### 52. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L464-L465` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1545-L1546) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L464-L465)

```diff
-       setExecuteFunc(ss) {
-         this._executeFunc = ss
+       multiplyInPlace(bb) {
+         return this.multiplyToRef(bb, this)
```

#### 53. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L467-L468` → after: `L1548-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1548-L1549) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L467-L468)

```diff
-       _execute() {
-         this.disabled || this._executeFunc(this._context)
+       multiplyByFloats(bb, Lb, Qb, Yb) {
+         return this._x *= bb, this._y *= Lb, this._z *= Qb, this._w *= Yb, this._isDirty = !0, this
```

#### 54. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L470-L471` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1551-L1552) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L470-L471)

```diff
-       _initialize() {
-         this._initFunc?.(this._context)
+       divide(bb) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 55. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L473-L474` → after: `L1554-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1554-L1555) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L473-L474)

```diff
-       _isValid() {
-         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
+       divideToRef(bb, Lb) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 56. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L476-L480` → after: `L1557-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1557-L1558) · [Before (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L476-L480)

```diff
-       _dispose() {}
-     }
-     class Xs extends ws {
-       static IsObjectListPass(ss) {
-         return void 0 !== ss.setObjectList
+       divideInPlace(bb) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 57. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L482-L483` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1560-L1561) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L482-L483)

```diff
-       get objectList() {
-         return this._objectList
+       minimizeInPlace() {
+         throw new ReferenceError("Can not minimize a quaternion")
```

#### 58. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L485-L486` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1563-L1564) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L485-L486)

```diff
-       setObjectList(ss) {
-         this._objectList = ss
+       minimizeInPlaceFromFloats() {
+         throw new ReferenceError("Can not minimize a quaternion")
```

#### 59. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L488-L489` → after: `L1566-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1566-L1567) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L488-L489)

```diff
-       constructor(ss, Cs, ts, ks) {
-         super(ss, Cs, ts), this._engine = ks
+       maximizeInPlace() {
+         throw new ReferenceError("Can not maximize a quaternion")
```

#### 60. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L491-L493` → after: `L1569-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1569-L1570) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L491-L493)

```diff
-       _isValid() {
-         const ss = super._isValid();
-         return ss || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+       maximizeInPlaceFromFloats() {
+         throw new ReferenceError("Can not maximize a quaternion")
```

#### 61. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L495-L498` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1572-L1573) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L495-L498)

```diff
-     }
-     class As extends ws {
-       static IsRenderPass(ss) {
-         return void 0 !== ss.setRenderTarget
+       dT() {
+         return this.negateToRef(new Gb)
```

#### 62. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L500-L501` → after: `L1575-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1575-L1576) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L500-L501)

```diff
-       get renderTarget() {
-         return this._renderTarget
+       negateInPlace() {
+         return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
```

#### 63. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L503-L504` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1578-L1579) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L503-L504)

```diff
-       get renderTargetDepth() {
-         return this._renderTargetDepth
+       negateToRef(bb) {
+         return bb._x = -this._x, bb._y = -this._y, bb._z = -this._z, bb._w = -this._w, bb._isDirty = !0, bb
```

#### 64. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L506-L507` → after: `L1581-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1581-L1582) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L506-L507)

```diff
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
+       wFb(bb, Lb, Qb, Yb) {
+         return this._x === bb && this._y === Lb && this._z === Qb && this._w === Yb
```

#### 65. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L509-L510` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1584-L1585) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L509-L510)

```diff
-       constructor(ss, Cs, ts, ks) {
-         super(ss, Cs, ts), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = ks
+       floorToRef(bb) {
+         throw new ReferenceError("Can not floor a quaternion")
```

#### 66. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L512-L513` → after: `L1587-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1587-L1588) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L512-L513)

```diff
-       setRenderTarget(ss) {
-         this._renderTarget = ss
+       floor() {
+         throw new ReferenceError("Can not floor a quaternion")
```

#### 67. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L515-L516` → after: `L1590-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1590-L1591) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L515-L516)

```diff
-       setRenderTargetDepth(ss) {
-         this._renderTargetDepth = ss
+       fractToRef(bb) {
+         throw new ReferenceError("Can not fract a quaternion")
```

#### 68. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L518-L522` → after: `L1593-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1593-L1594) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L518-L522)

```diff
-       addDependencies(ss) {
-         if (void 0 !== ss)
-           if (Array.isArray(ss))
-             for (const Cs of ss) this._dependencies.add(Cs);
-           else this._dependencies.add(ss)
+       fract() {
+         throw new ReferenceError("Can not fract a quaternion")
```

#### 69. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L524-L531` → after: `L1596-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1596-L1597) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L524-L531)

```diff
-       collectDependencies(ss) {
-         const Cs = this._dependencies.keys();
-         for (let ts = Cs.next(); !0 !== ts.done; ts = Cs.next()) ss.add(ts.value);
-         if (void 0 !== this._renderTarget)
-           if (Array.isArray(this._renderTarget))
-             for (const ts of this._renderTarget) void 0 !== ts && ss.add(ts);
-           else ss.add(this._renderTarget);
-         void 0 !== this._renderTargetDepth && ss.add(this._renderTargetDepth)
+       conjugateToRef(bb) {
+         return bb.vYb(-this._x, -this._y, -this._z, this._w), bb
```

#### 70. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L533-L536` → after: `L1599-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1599-L1600) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L533-L536)

```diff
-       setOutputLayerAndFaceIndices(ss) {
-         const Cs = this.frameGraphRenderTarget.renderTargetWrapper;
-         if (Cs)
-           for (const ts of ss) Cs.setLayerAndFaceIndex(ts.targetIndex, ts.layerIndex, ts.faceIndex)
+       conjugateInPlace() {
+         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
```

#### 71. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L538-L539` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1602-L1603) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L538-L539)

```diff
-       _initialize() {
-         this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
+       conjugate() {
+         return new Gb(-this._x, -this._y, -this._z, this._w)
```

#### 72. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L541-L542` → after: `L1605-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1605-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1605-L1608) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L541-L542)

```diff
-       _execute() {
-         this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
+       invert() {
+         const bb = this.conjugate(),
+           Lb = this.lengthSquared();
+         return 0 == Lb || 1 == Lb || bb.scaleInPlace(1 / Lb), bb
```

#### 73. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L544-L546` → after: `L1610-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1610-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1610-L1613) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L544-L546)

```diff
-       _isValid() {
-         const ss = super._isValid();
-         return ss || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
+       invertInPlace() {
+         this.conjugateInPlace();
+         const bb = this.lengthSquared();
+         return 0 == bb || 1 == bb || this.scaleInPlace(1 / bb), this
```

#### 74. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L548-L549` → after: `L1615-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1615-L1616) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L548-L549)

```diff
-       _dispose() {
-         this._frameGraphRenderTarget?.dispose()
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
```

#### 75. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L551-L555` → after: `L1618-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1618-L1619) · [Before (L551-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L551-L555)

```diff
-     }
-     var Ss = ts(40199);
-     class us {
-       get name() {
-         return this._name
+       length() {
+         return Math.sqrt(this.lengthSquared())
```

#### 76. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L557-L558` → after: `L1621-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1621-L1622) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L557-L558)

```diff
-       set name(ss) {
-         this._name = ss
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 77. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L560-L561` → after: `L1624-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1624-L1625) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L560-L561)

```diff
-       get disabled() {
-         return this._disabled
+       normalizeFromLength(bb) {
+         return 0 === bb || 1 === bb ? this : this.scaleInPlace(1 / bb)
```

#### 78. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L563-L564` → after: `L1627-L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1627-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1627-L1629) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L563-L564)

```diff
-       set disabled(ss) {
-         this._disabled = ss
+       normalizeToNew() {
+         const bb = new Gb(0, 0, 0, 1);
+         return this.normalizeToRef(bb), bb
```

#### 79. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L566-L567` → after: `L1631-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1631-L1633) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L566-L567)

```diff
-       get passes() {
-         return this._passes
+       normalizeToRef(bb) {
+         const Lb = this.length();
+         return 0 === Lb || 1 === Lb ? bb.vYb(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Lb, bb)
```

#### 80. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L569-L570` → after: `L1635-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1635-L1637) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L569-L570)

```diff
-       get passesDisabled() {
-         return this._passesDisabled
+       toEulerAngles() {
+         const bb = wb.Zero();
+         return this.toEulerAnglesToRef(bb), bb
```

#### 81. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L572-L573` → after: `L1639-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1639-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1639-L1669) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L572-L573)

```diff
-       getClassName() {
-         return "FrameGraphTask"
+       toEulerAnglesToRef(bb) {
+         const Lb = this._z,
+           Qb = this._x,
+           Yb = this._y,
+           Vb = this._w,
+           Hb = Yb * Lb - Qb * Vb,
+           Sb = .4999999;
+         if (Hb < -Sb) bb._y = 2 * Math.atan2(Yb, Vb), bb._x = Math.PI / 2, bb._z = 0, bb._isDirty = !0;
+         else if (Hb > Sb) bb._y = 2 * Math.atan2(Yb, Vb), bb._x = -Math.PI / 2, bb._z = 0, bb._isDirty = !0;
+         else {
+           const Sb = Vb * Vb,
+             rb = Lb * Lb,
+             fb = Qb * Qb,
+             mb = Yb * Yb;
+           bb._z = Math.atan2(2 * (Qb * Yb + Lb * Vb), -rb - fb + mb + Sb), bb._x = Math.asin(-2 * Hb), bb._y = Math.atan2(2 * (Lb * Qb + Yb * Vb), rb - fb - mb + Sb), bb._isDirty = !0
+         }
+ ... (15 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L575-L576` → after: `L1671-L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1671-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1671-L1672) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L575-L576)

```diff
-       initAsync() {
-         return Promise.resolve()
+       toRotationMatrix(bb) {
+         return Tb.FromQuaternionToRef(this, bb), bb
```

#### 83. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L578-L579` → after: `L1674-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1674-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1674-L1675) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L578-L579)

```diff
-       isReady() {
-         return !0
+       fromRotationMatrix(bb) {
+         return Gb.FromRotationMatrixToRef(bb, this), this
```

#### 84. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L581-L582` → after: `L1677-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1677-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1677-L1678) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L581-L582)

```diff
-       dispose() {
-         this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
+       dot(bb) {
+         return this._x * bb._x + this._y * bb._y + this._z * bb._z + this._w * bb._w
```

#### 85. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L584-L631` → after: `L1680-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1680-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1680-L1684) · [Before (L584-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L584-L631)

```diff
-       constructor(ss, Cs) {
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new Ss.e, this.onBeforeTaskExecute = new Ss.e, this.onAfterTaskExecute = new Ss.e, this.name = ss, this._frameGraph = Cs, this._reset()
-       }
-       _reset() {
-         for (const ss of this._passes) ss._dispose();
-         for (const ss of this._passesDisabled) ss._dispose();
-         this._passes.length = 0, this._passesDisabled.length = 0
-       }
-       _addPass(ss, Cs) {
-         Cs ? this._passesDisabled.push(ss) : this._passes.push(ss)
-       }
-       _checkTask() {
-         let ss, Cs = null,
-           ts = null;
-         for (const Os of this._passes) {
-           const ks = Os._isValid();
- ... (32 more removed lines; see GitHub link above)
+       toAxisAngle() {
+         const bb = wb.Zero();
+         return {
+           axis: bb,
+           angle: this.toAxisAngleToRef(bb)
```

#### 86. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L634-L640` → after: `L1687-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1687-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1687-L1836) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L634-L640)

```diff
-       _execute() {
-         const ss = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const Cs of ss) Cs._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
+       toAxisAngleToRef(bb) {
+         let Lb;
+         const Qb = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
+           Yb = this._w;
+         return Qb > 0 ? (Lb = 2 * Math.atan2(Qb, Yb), bb.set(this._x / Qb, this._y / Qb, this._z / Qb)) : (Lb = 0, bb.set(1, 0, 0)), Lb
+       }
+       static FromRotationMatrix(bb) {
+         const Lb = new Gb;
+         return Gb.FromRotationMatrixToRef(bb, Lb), Lb
+       }
+       static FromRotationMatrixToRef(bb, Lb) {
+         const Qb = bb.m,
+           Yb = Qb[0],
+           Vb = Qb[4],
+           Hb = Qb[8],
+           Sb = Qb[1],
+ ... (134 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L642-L650` → after: `L1838-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L1838-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L1838-L1932) · [Before (L642-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L642-L650)

```diff
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const ss of this._passes) ss._initialize();
-           for (const ss of this._passesDisabled) ss._initialize()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
+         return Yb._x = Hb * bb._x + Vb * Lb._x, Yb._y = Hb * bb._y + Vb * Lb._y, Yb._z = Hb * bb._z + Vb * Lb._z, Yb._w = Hb * bb._w + Vb * Lb._w, Yb._isDirty = !0, Yb
+       }
+       static Hermite(bb, Lb, Qb, Yb, Vb) {
+         const Hb = Vb * Vb,
+           Sb = Vb * Hb,
+           rb = 2 * Sb - 3 * Hb + 1,
+           fb = -2 * Sb + 3 * Hb,
+           mb = Sb - 2 * Hb + Vb,
+           Ab = Sb - Hb,
+           Fb = bb._x * rb + Qb._x * fb + Lb._x * mb + Yb._x * Ab,
+           wb = bb._y * rb + Qb._y * fb + Lb._y * mb + Yb._y * Ab,
+           Xb = bb._z * rb + Qb._z * fb + Lb._z * mb + Yb._z * Ab,
+           Tb = bb._w * rb + Qb._w * fb + Lb._w * mb + Yb._w * Ab;
+         return new Gb(Fb, wb, Xb, Tb)
+       }
+       static Hermite1stDerivative(bb, Lb, Qb, Yb, Vb) {
+ ... (79 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L653-L657` → after: `L2198-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2198-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2198-L2201) · [Before (L653-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L653-L657)

```diff
-       _checkSameRenderTarget(ss, Cs) {
-         if (null === ss || null === Cs) return ss === Cs;
-         if (ss.length !== Cs.length) return !1;
-         for (let ts = 0; ts < ss.length; ts++)
-           if (ss[ts] !== Cs[ts]) return !1;
+       wFb() {
+         const bb = this._m;
+         for (let Lb = 0; Lb < 16; Lb++)
+           if (bb[Lb] != (Lb < 0 || arguments.length <= Lb ? void 0 : arguments[Lb])) return !1;
```

#### 89. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L660-L663` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2204-L2205) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L660-L663)

```diff
-     }
-     class ns extends us {
-       get alphaMode() {
-         return this.postProcess.alphaMode
+       floor() {
+         return this.floorToRef(new Tb)
```

#### 90. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L665-L666` → after: `L2207-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2207-L2211) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L665-L666)

```diff
-       set alphaMode(ss) {
-         this.postProcess.alphaMode = ss
+       floorToRef(bb) {
+         const Lb = this._m,
+           Qb = bb._m;
+         for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = Math.floor(Lb[Yb]);
+         return bb.markAsUpdated(), bb
```

#### 91. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L668-L669` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2213-L2214) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L668-L669)

```diff
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
+       fract() {
+         return this.fractToRef(new Tb)
```

#### 92. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L671-L672` → after: `L2216-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2216-L2220) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L671-L672)

```diff
-       constructor(ss, Cs, ts) {
-         super(ss, Cs), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = ts, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       fractToRef(bb) {
+         const Lb = this._m,
+           Qb = bb._m;
+         for (let Yb = 0; Yb < 16; Yb++) Qb[Yb] = Lb[Yb] - Math.floor(Lb[Yb]);
+         return bb.markAsUpdated(), bb
```

#### 93. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L674-L675` → after: `L2222-L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2222-L2224) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L674-L675)

```diff
-       isReady() {
-         return this.postProcess.isReady()
+       clone() {
+         const bb = new Tb;
+         return bb.qD(this), bb
```

#### 94. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L678` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2227) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L678)

```diff
-         return "FrameGraphPostProcessTask"
+         return "Matrix"
```

#### 95. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L680-L688` → after: `L2229-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2229-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/297.js#L2229-L2252) · [Before (L680-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/297.js#L680-L688)

```diff
-       record() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           Cs = arguments.length > 1 ? arguments[1] : void 0,
-           ts = arguments.length > 2 ? arguments[2] : void 0;
-         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
-         const ks = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
-         if (ks && (ks.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, ks), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
-           const ss = this._frameGraph.textureManager.getTextureAbsoluteDimensions(ks);
-           this._sourceWidth = ss.width, this._sourceHeight = ss.height
+       getHashCode() {
+         let bb = Ab(this._m[0]);
+         for (let Lb = 1; Lb < 16; Lb++) bb = 397 * bb ^ Ab(this._m[Lb]);
+         return bb
+       }
+       decomposeToTransformNode(bb) {
+         return bb.rotationQuaternion = bb.rotationQuaternion || new Gb, this.decompose(bb.gF, bb.rotationQuaternion, bb.position)
+       }
+       decompose(bb, Lb, Qb, Yb) {
+         let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         if (this._isIdentity) return Qb && Qb.sYb(0), bb && bb.sYb(1), Lb && Lb.vYb(0, 0, 0, 1), !0;
+         const Hb = this._m;
+         if (Qb && Qb.vYb(Hb[12], Hb[13], Hb[14]), (bb = bb || kb.jG[0]).x = Math.sqrt(Hb[0] * Hb[0] + Hb[1] * Hb[1] + Hb[2] * Hb[2]), bb.y = Math.sqrt(Hb[4] * Hb[4] + Hb[5] * Hb[5] + Hb[6] * Hb[6]), bb.z = Math.sqrt(Hb[8] * Hb[8] + Hb[9] * Hb[9] + Hb[10] * Hb[10]), Yb) {
+           const Lb = (Vb ? Yb.absoluteScaling.x : Yb.gF.x) < 0 ? -1 : 1,
+             Qb = (Vb ? Yb.absoluteScaling.y : Yb.gF.y) < 0 ? -1 : 1,
+             Hb = (Vb ? Yb.absoluteScaling.z : Yb.gF.z) < 0 ? -1 : 1;
+ ... (8 more added lines; see GitHub link above)
```
