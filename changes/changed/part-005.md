# Changed — Bundle Modifications Report (Part 005 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `5 / 76` (**232** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (444 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 149. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10155-L10210` → after: `L4129-L4141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4129-L4141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4129-L4141) · [Before (L10155-L10210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10155-L10210)

```diff
-         };
-       return {
-         picking: pt,
-         setPicking: ht,
-         hovered: Lt,
-         slotHandlers: mt
-       }
-     }
- 
-     function qU(tt) {
-       et.gameBridge.send("setFreeCameraMovesFly", tt)
-     }
- 
-     function oU(tt) {
-       let {
-         shown: pt,
- ... (40 more removed lines; see GitHub link above)
+         }
+ 
+         function fx(rr) {
+           if ("object" !== typeof rr || null === rr) return null;
+           const {
+             game_category_id: Wr,
+             event_type: or,
+             event_value: mr
+           } = rr;
+           return "string" !== typeof Wr || "string" !== typeof or || "string" !== typeof mr ? null : {
+             game_category_id: Wr,
+             event_type: or,
+             event_value: mr
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10212-L10243` → after: `L4143-L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4143-L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4143-L4154) · [Before (L10212-L10243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10212-L10243)

```diff
-         }), [pt, Gt]), (0, Rt.useEffect)((() => (document.addEventListener("pointerlockerror", Gt), () => {
-           document.removeEventListener("pointerlockerror", Gt)
-         })), [Gt]), (0, Rt.useEffect)((() => () => {
-           "none" !== Lt.current && null !== Zt.b.get("openInGameMenuName") && (0, cR.x)(cR.e)
-         }), []), {
-           control: pt,
-           take: et,
-           release: Gt,
-           blocked: At
-         }
-       }(mt), ot = (0, EA.m)(SA.e);
-       (0, Rt.useEffect)((() => {
-         "touch" !== Tt || "shown" !== pt || ot ? "none" === Tt && "expanded" === pt && Lt("shown") : Lt("expanded")
-       }), [Tt, ot]),
-       function(tt, pt, ht) {
-         const Lt = (0, Rt.useRef)(pt);
- ... (16 more removed lines; see GitHub link above)
+         }
+ 
+         function wx(rr, Wr) {
+           const or = rr => ({
+             shape: null,
+             error: rr
+           });
+           let mr;
+           try {
+             mr = JSON.parse(rr)
+           } catch {
+             return or(Wr("This file isn't an event flow layout: it isn't valid JSON."))
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10245-L10278` → after: `L4156-L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4156-L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4156-L4174) · [Before (L10245-L10278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10245-L10278)

```diff
-         }), [tt, ht]), (0, Rt.useLayoutEffect)((() => {
-           const tt = At.current;
-           tt && (tt.sync(), kU("none" === pt ? null : tt.rect), Zt.b.set({
-             worldPanelHud: pt
-           }))
-         }), [pt, ht])
-       }(et, "touch" === Tt ? "touchControls" : "none", ht), (0, Rt.useEffect)((() => {
-         ht || it()
-       }), [ht, it]);
-       const {
-         picking: It,
-         setPicking: Qt,
-         hovered: Yt,
-         slotHandlers: {
-           onPointerDown: Bt,
-           ...Mt
- ... (18 more removed lines; see GitHub link above)
+           const {
+             nodes: xr,
+             edges: Vr
+           } = "object" === typeof mr && null !== mr ? mr : {};
+           if (!Array.isArray(xr) || !Array.isArray(Vr)) return or(Wr("This file isn't an event flow layout: it has no events or arrows."));
+           const Zr = [],
+             dr = new Set;
+           for (const Xr of xr) {
+             const rr = fx(Xr);
+             if (null === rr) return or(Wr("This file isn't an event flow layout: an event is missing its category, type or value."));
+             if (Fx(rr)) return or(Wr("studioEventFlow:importNameTooLong"));
+             const mr = Xr.alias;
+             if (void 0 !== mr && "string" !== typeof mr) return or(Wr("This file isn't an event flow layout: an event's alias isn't text."));
+             const xr = am(rr);
+             if (dr.has(xr)) return or(Wr("This file isn't an event flow layout: it holds the same event twice."));
+             dr.add(xr), Zr.push("string" === typeof mr ? {
+ ... (3 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10280-L10324` → after: `L4176-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4176-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4176-L4194) · [Before (L10280-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10280-L10324)

```diff
-         }
-       }(), lt = (0, Gt.j)("hideCoordinates"), Xt = (0, Ct.i)("localPlayerAlive"), st = !Xt || qt;
-       (0, Rt.useEffect)((() => {
-         Xt || it()
-       }), [Xt, it]), (0, Rt.useEffect)((() => {
-         !st && At && ht || Qt(!1)
-       }), [st, At, ht, Qt]);
-       const dt = jt.on ? Ot.m : Ot.e,
-         Wt = It ? Ot.m : Ot.e;
-       return (0, kt.jsxs)("div", {
-         className: "WorldPanel",
-         children: [(0, kt.jsxs)("div", {
-           className: "WorldPanelHeader",
-           "data-panel-drag": !0,
-           children: [(0, kt.jsx)("span", {
-             className: "WorldPanelTitle",
- ... (29 more removed lines; see GitHub link above)
+           const Rr = [],
+             gr = [];
+           for (const Xr of Vr) {
+             const {
+               from: rr,
+               to: mr
+             } = "object" === typeof Xr && null !== Xr ? Xr : {}, xr = fx(rr), Vr = fx(mr);
+             if (null === xr || null === Vr) return or(Wr("This file isn't an event flow layout: an arrow is missing its start or end."));
+             const Zr = am(xr),
+               nr = am(Vr);
+             if (!dr.has(Zr) || !dr.has(nr)) return or(Wr("This file isn't an event flow layout: an arrow leads to or from an event that isn't in it."));
+             if (Zr === nr) return or(Wr("This file isn't an event flow layout: an arrow leads from an event to itself."));
+             if (gr.some((rr => rr.fromKey === Zr && rr.toKey === nr))) return or(Wr("This file isn't an event flow layout: it holds the same arrow twice."));
+             Rr.push({
+               from: xr,
+               to: Vr
+ ... (3 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10500-L10540` → after: `L4197-L4221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4197-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4197-L4221) · [Before (L10500-L10540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10500-L10540)

```diff
-         }), [Lt]);
-         const [pp, hp] = function() {
-           const [tt, pt] = (0, Rt.useState)(uU);
-           return (0, Dt.e)("CodeEditorAiHelperShown", (tt => {
-             pt(tt)
-           })), [tt, (0, Rt.useCallback)((tt => {
-             uU = tt, rt.m.bm("CodeEditorAiHelperShown", tt)
-           }), [])]
-         }(), [Lp, Rp] = (0, Rt.useState)(null), [Ap, bp] = (0, Rt.useState)([]), [Up, Gp] = (0, Rt.useState)(0), [ep, kp] = (0, Rt.useState)(0), [mp, Tp] = (0, Rt.useState)(""), Op = (0, Rt.useRef)(null), [rp, Kp] = (0, Rt.useState)(mt ? MU.g : null), ip = mt || null !== ft, qp = … [truncated]
-           [eR.f]: ""
-         }), [xp, Vp] = (0, Rt.useState)(void 0), zp = `${np.gameNameWithVariation}/${np.lobbyName}`;
-         (0, Rt.useEffect)((() => {
-           Vp(void 0)
-         }), [zp]);
-         const [ap, Ep] = (0, Rt.useState)({
-           assets: {},
- ... (25 more removed lines; see GitHub link above)
+           return Zr.length > Em || Rr.length > Bm ? or(Wr("studioEventFlow:importTooLarge", {
+             maxNodes: Em,
+             maxEdges: Bm
+           })) : Om(Array.from(dr), gr) ? or(Wr("This file isn't an event flow layout: its arrows lead round in a loop.")) : {
+             shape: {
+               nodes: Zr,
+               edges: Rr
+             },
+             error: null
+           }
+         }
+         const Ox = {
+           sketchError: .02,
+           minPlayers: 10,
+           minDominance: .85,
+           minLeadDeviations: 3,
+ ... (9 more added lines; see GitHub link above)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10543-L10593` → after: `L4224-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4224-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4224-L4233) · [Before (L10543-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10543-L10593)

```diff
-           It(tt), clearTimeout(Xp.current), Xp.current = setTimeout((() => {
-             It({
-               message: null,
-               type: null
-             })
-           }), 3e3)
-         }
-         const Dh = (0, Rt.useCallback)((function() {
-             let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             bh.current && Uh.current && (et.gameBridge.send("sendCodeCollab", {
-               GR: UA.e.Leave,
-               eR: (0, UA.z)(Uh.current),
-               ib: !!tt || null
-             }), bh.current = !1, Uh.current = null), yp(null)
-           }), []),
-           Mh = (0, Rt.useCallback)((tt => {
- ... (35 more removed lines; see GitHub link above)
+           let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+             or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ox;
+           const mr = rr.totals.length,
+             xr = rr.totals.map((rr => Math.max(0, rr))),
+             Vr = [];
+           for (let Kr = 0; Kr < mr; Kr++) {
+             Vr.push([]);
+             for (let Wr = 0; Wr < mr; Wr++) {
+               const mr = (bx(rr.both, Kr, Wr) + bx(rr.both, Wr, Kr)) / 2;
+               Vr[Kr].push(Math.round(Math.min(mr, Math.min(xr[Kr], xr[Wr]) * (1 + or.sketchError))))
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10595-L10606` → after: `L4235-L4246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4235-L4246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4235-L4246) · [Before (L10595-L10606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10595-L10606)

```diff
-           }), []),
-           Xh = (0, Rt.useCallback)((tt => {
-             const pt = Oh.current,
-               ht = eR.f in pt && eR.i in pt;
-             if (!(0, GA.e)(tt) || ht) {
-               if (Gh.current === tt) {
-                 var Lt;
-                 const Rt = ht && (0, GA.e)(tt) ? tt === eR.f ? eR.i : eR.f : null !== (Lt = (0, GA.b)(pt)) && void 0 !== Lt ? Lt : eR.f;
-                 fh.current = {
-                   fromPath: tt,
-                   toPath: Rt
-                 }, ph(Rt)
+           }
+           const Zr = (Wr, or) => Math.min(bx(rr.before, Wr, or), Vr[Wr][or]),
+             dr = xr.map((rr => rr >= or.minPlayers)),
+             Rr = (rr, Wr) => {
+               const mr = Vr[rr][Wr],
+                 xr = Math.max(0, mr - Zr(Wr, rr)),
+                 dr = Math.max(0, mr - Zr(rr, Wr)),
+                 Rr = Math.max(0, Zr(rr, Wr) + Zr(Wr, rr) - mr);
+               return xr + dr < or.minPlayers || Rr > or.maxTieShare * Math.max(mr, 1) ? null : {
+                 pairPlayers: mr,
+                 strictlyBefore: xr,
+                 strictlyAfter: dr
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10608-L10614` → after: `L4248-L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4248-L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4248-L4286) · [Before (L10608-L10614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10608-L10614)

```diff
-               et.gameBridge.send("sendCodeCollab", {
-                 GR: UA.e.DeleteFile,
-                 eR: (0, UA.z)({
-                   kind: "lobby",
-                   path: Gh.current
-                 }),
-                 qb: tt
+             },
+             gr = (rr, or) => {
+               const mr = Wr[rr],
+                 xr = Wr[or];
+               return mr && xr ? function(rr, Wr) {
+                 if (rr.game_category_id !== Wr.game_category_id) return "none";
+                 const or = hx(rr),
+                   mr = hx(Wr);
+                 if (!or || !mr || or.start !== mr.start || or.last === mr.last) return "none";
+                 const xr = /^\d+$/;
+                 if (!xr.test(or.last) || !xr.test(mr.last)) return "similar";
+                 const Vr = Number(or.last),
+                   Zr = Number(mr.last);
+                 if (Zr === Vr + 1) return "next";
+                 return Zr > Vr ? "similar" : "none"
+               }(mr, xr) : "none"
+ ... (23 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10617-L10680` → after: `L4289-L4320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4289-L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4289-L4320) · [Before (L10617-L10680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10617-L10680)

```diff
-           }), []),
-           sh = (0, Rt.useCallback)((tt => {
-             Vt.current = null, Lh(null), Ah(null), !mt || tt === Gh.current && bh.current || (Dh(!0), Mh(tt))
-           }), [mt, Dh, Mh]),
-           dh = (0, Rt.useCallback)(((tt, pt) => {
-             const ht = OA.c[tt],
-               Lt = ht && pt in ht.files ? pt : "index.ts";
-             if (tt !== eh.current || Lt !== Th.current) {
-               var Rt;
-               if (tt !== eh.current) null === (Rt = Ih.current) || void 0 === Rt || Rt.stopContinuousSync(), Dh(!0);
-               Lh(tt), Ah(Lt)
-             }
-           }), [Dh]),
-           Wh = (0, Rt.useCallback)((tt => {
-             var pt;
-             const ht = Gh.current,
- ... (48 more removed lines; see GitHub link above)
+           Xr.sort(((rr, Wr) => Number("next" === Wr.nameLink) - Number("next" === rr.nameLink) || Math.round(200 * Wr.dominance) - Math.round(200 * rr.dominance) || Wr.weight - rr.weight || rr.from - Wr.from || rr.to - Wr.to));
+           const nr = [],
+             Sr = Array.from({
+               length: mr
+             }, (() => new Set));
+           for (const Kr of Xr) Gx(Sr, Kr.to, Kr.from) || (nr.push(Kr), Sr[Kr.from].add(Kr.to));
+           const Er = new Array(mr).fill(0),
+             Br = new Array(mr).fill(0);
+           for (const Kr of nr) Er[Kr.from] = Math.max(Er[Kr.from], Kr.weight), Br[Kr.to] = Math.max(Br[Kr.to], Kr.weight);
+           const Nr = nr.filter((rr => "next" === rr.nameLink || rr.weight >= or.minShareOfStrongest * Er[rr.from] || rr.weight >= or.minShareOfStrongest * Br[rr.to])),
+             Ur = Array.from({
+               length: mr
+             }, (() => new Set)),
+             zr = [];
+           for (const Kr of Nr) Ur[Kr.from].add(Kr.to), zr.push([Kr.from, Kr.to]);
+           let Dr = tx(Ur, Rr, or);
+ ... (16 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10682-L10729` → after: `L4322-L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4322-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4322-L4387) · [Before (L10682-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10682-L10729)

```diff
-         }), [Lt, mt, Jp]);
-         const gh = (0, Rt.useCallback)((function() {
-             let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             Uh.current && et.gameBridge.send("sendCodeCollab", {
-               GR: UA.e.Submit,
-               eR: (0, UA.z)(Uh.current),
-               ...tt ? {
-                 fR: "keepOpen"
-               } : {}
-             })
-           }), []),
-           Fh = function() {
-             let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-             "exportButton" === Ip && ((0, ab.f)("exportButton"), jp.current = !0), (0, RA.i)(tt), lp.current = !0, Ph()
-           },
-           nh = (0, Rt.useCallback)((() => {
- ... (32 more removed lines; see GitHub link above)
+         }
+ 
+         function cx(rr, Wr) {
+           return "next" === rr ? {
+             minDominance: Wr.nextNameMinDominance,
+             minLeadDeviations: Wr.nextNameMinLeadDeviations
+           } : "similar" === rr ? {
+             minDominance: Wr.similarNameMinDominance,
+             minLeadDeviations: Wr.similarNameMinLeadDeviations
+           } : {
+             minDominance: Wr.minDominance,
+             minLeadDeviations: Wr.minLeadDeviations
+           }
+         }
+ 
+         function bx(rr, Wr, or) {
+ ... (50 more added lines; see GitHub link above)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10782-L10807` → after: `L4390-L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4390-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4390-L4391) · [Before (L10782-L10807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10782-L10807)

```diff
-           if (tt.type === UA.g.EngineSettings && mt) return void Fp(yA(tt.engineSettings));
-           const Rt = tt.type === UA.g.Joined ? (0, UA.k)(tt.docKey) : null,
-             At = mt && "lobby" === (null === (pt = Uh.current) || void 0 === pt ? void 0 : pt.kind) && (0, GA.e)(Uh.current.path) && "lobby" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (0, GA.e)(Rt.path);
-           if (!ht || tt.docKey === ht || At)
-             if (tt.type !== UA.g.ForceClose) {
-               if (Lt)
-                 if (tt.type === UA.g.Joined) {
-                   var bt;
-                   const kt = JSON.parse(tt.peers),
-                     Ot = tt.existingCursors ? JSON.parse(tt.existingCursors) : [],
-                     Kt = (0, TA.c)(),
-                     it = PA(),
-                     {
-                       gsUrl: qt,
-                       gameNameWithVariation: ot,
-                       lobbyName: Qt
- ... (10 more removed lines; see GitHub link above)
+           return null === Vr ? null : Vr.arrow
+         }
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10809-L10867` → after: `L4393-L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4393-L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4393-L4412) · [Before (L10809-L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10809-L10867)

```diff
-                   function Dt(pt) {
-                     var ht, Lt;
-                     if (pt.schematicId && Vp(pt.schematicId), !bh.current) return;
-                     const Rt = null !== (ht = pt.code) && void 0 !== ht ? ht : "",
-                       At = null !== (Lt = pt.collabVersion) && void 0 !== Lt ? Lt : 0;
-                     Tt.current = Rt, mt || Tp(Rt), mt && pt.files ? wp(pt.files) : mt && wp((tt => ({
-                       ...tt,
-                       [Gh.current]: Rt
-                     })));
-                     const bt = {
-                       doc: Rt,
-                       version: At,
-                       clientID: Kt,
-                       docKey: Bt,
-                       peers: kt,
-                       editorCount: tt.editorCount,
- ... (43 more removed lines; see GitHub link above)
+         function ex(rr, Wr, or) {
+           const mr = Wr.nodes.map(Am),
+             xr = Wr.edges.map((rr => ({
+               from: Am(rr.from),
+               to: Am(rr.to)
+             }))),
+             Vr = mr.map(Um),
+             Zr = function(rr, Wr) {
+               const or = new Map;
+               rr.forEach((rr => {
+                 or.set(rr, [])
+               })), Wr.forEach((rr => {
+                 var Wr;
+                 null === (Wr = or.get(rr.toKey)) || void 0 === Wr || Wr.push(rr.fromKey)
+               }));
+               const mr = new Map;
+ ... (4 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10869-L10916` → after: `L4414-L4428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4414-L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4414-L4428) · [Before (L10869-L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10869-L10916)

```diff
-             } else {
-               var Gt;
-               if (!ht) return;
-               Lt && mt && "keptOpen" === tt.updates && rt.m.bm("CodeEditorKeepEdits");
-               const Ct = Uh.current;
-               bh.current = !1, Uh.current = null, yp(null);
-               if (!mt || "close" === tt.updates) return (0, DU.i)(), void(Lt && Ut());
-               if (!Lt) return;
-               const jt = Oh.current,
-                 lt = fh.current;
-               fh.current = null;
-               const Xt = "lobby" === (null === Ct || void 0 === Ct ? void 0 : Ct.kind) && Ct.path === (null === lt || void 0 === lt ? void 0 : lt.fromPath),
-                 st = lt && (Xt || lt.toPath in jt || (0, GA.e)(lt.toPath)) ? lt.toPath : Gh.current in jt ? Gh.current : null !== (Gt = (0, GA.b)(jt)) && void 0 !== Gt ? Gt : eR.f;
-               Mh(st)
-             }
-         })), (0, Dt.e)("WorldLinkedSchematic", (tt => {
- ... (32 more removed lines; see GitHub link above)
+               return mr
+             }(Vr, xr.map((rr => ({
+               fromKey: Um(rr.from),
+               toKey: Um(rr.to)
+             })))),
+             dr = JSON.stringify([rr, or]);
+           return {
+             request: {
+               gameAnalyticsId: rr,
+               includesPlayersFromBeforeTracking: or,
+               nodes: mr,
+               edges: xr
+             },
+             nodeKeys: Vr,
+             resultKeys: Vr.map((rr => `${dr}|${Zr.get(rr)}`))
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10918-L10991` → after: `L4430-L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4430-L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4430-L4444) · [Before (L10918-L10991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10918-L10991)

```diff
-         }), [Lt]), (0, Rt.useEffect)((() => {
-           (0, ab.F)("exportButton", !!op)
-         }), [op]);
-         const {
-           t: xh
-         } = (0, Et.A)(), Hh = !pp && Up > ep, Vh = Hh ? Ot.J : Ot.z, ch = (0, Rt.useCallback)(((tt, pt) => {
-           rt.m.bm("CodeEditorGoToLine", {
-             path: tt,
-             line: pt
-           }), sh(tt)
-         }), [sh]), zh = (0, Rt.useCallback)((tt => {
-           Yh.current = tt
-         }), []), ah = function(tt, pt) {
-           const [ht, Lt] = (0, Rt.useState)(null);
-           return (0, Rt.useEffect)((() => {
-             if (!pt) return void Lt(null);
- ... (58 more removed lines; see GitHub link above)
+         }
+ 
+         function Ix(rr, Wr) {
+           const or = new Map;
+           return Wr.nodes.forEach((Wr => {
+             const mr = rr.resultKeys[Wr.nodeIndex];
+             void 0 !== mr && or.set(mr, {
+               playerCount: Wr.playerCount,
+               relativeError: Wr.relativeError,
+               medianFirstPlaytimeMs: Wr.medianFirstPlaytimeMs,
+               incomingEdges: new Map(Wr.incomingEdges.map((Wr => [rr.nodeKeys[Wr.fromNodeIndex], {
+                 playerCount: Wr.playerCount,
+                 relativeError: Wr.relativeError,
+                 medianDeltaMs: Wr.medianDeltaMs
+               }])))
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10993-L10997` → after: `L4446-L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4446-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4446-L4463) · [Before (L10993-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10993-L10997)

```diff
-           },
-           renameFile: (tt, pt) => {
-             const ht = (0, UA.z)({
-               kind: "lobby",
-               path: Gh.current
+           })), or
+         }
+ 
+         function vx(rr, Wr) {
+           const or = new Set(rr.resultKeys);
+           return Array.from(Wr.keys()).every((rr => or.has(rr))) ? Wr : new Map(Array.from(Wr).filter((rr => {
+             let [Wr] = rr;
+             return or.has(Wr)
+           })))
+         }
+ 
+         function Mx(rr, Wr, or) {
+           const mr = new Map;
+           return rr.nodeKeys.forEach(((xr, Vr) => {
+             const Zr = Wr.get(rr.resultKeys[Vr]);
+             if (void 0 !== Zr) return void mr.set(xr, {
+ ... (2 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L10999-L11017` → after: `L4465-L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4465-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4465-L4468) · [Before (L10999-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L10999-L11017)

```diff
-             Gh.current === tt && (fh.current = {
-               fromPath: tt,
-               toPath: pt
-             }, ph(pt)), et.gameBridge.send("sendCodeCollab", {
-               GR: UA.e.RenameFile,
-               eR: ht,
-               qb: tt,
-               ob: pt
-             })
-           },
-           deleteFile: tt => {
-             Xh(tt)
-           },
-           waitForLobbyPath: (tt, pt, ht) => Qh.current.waitForLobbyPath(tt, pt, ht),
-           pullLobbyFiles: () => Qh.current.pullLobbyFiles(),
-           setMessage: (tt, pt) => {
- ... (3 more removed lines; see GitHub link above)
+             const dr = or.get(xr);
+             void 0 !== dr && mr.set(xr, {
+               ...dr,
+               isStale: !0
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11019-L11030` → after: `L4470-L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4470-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4470-L4477) · [Before (L11019-L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11019-L11030)

```diff
-           },
-           onUnlinked: () => {
-             ih(!1)
-           },
-           t: tt => Qh.current.t(tt),
-           canEditCode: () => Qh.current.canEditCode,
-           getStorageKey: () => {
-             const {
-               gameNameWithVariation: tt,
-               lobbyName: pt
-             } = et.gameBridge.latest("connectedGame");
-             return (0, CA.d)(tt, pt)
+           })), mr
+         }
+ 
+         function Jx(rr) {
+           const Wr = new Set(rr.nodes.map((rr => rr.game_category_id)));
+           return rr => {
+             const or = fm(rr);
+             return Wr.size > 1 ? `${rr.game_category_id} / ${or}` : or
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11032-L11042` → after: `L4479-L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4479-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4479-L4486) · [Before (L11032-L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11032-L11042)

```diff
-         }));
-         const Eh = (0, Rt.useCallback)((async tt => {
-             const pt = Ih.current;
-             if (!pt) return !1;
-             try {
-               return await pt.writeLobbyFiles(tt)
-             } catch (ht) {
-               return console.error("World Code AI: couldn't write the change", ht), !1
-             }
-           }), []),
-           Sh = (0, Rt.useCallback)((async tt => {
+         }
+ 
+         function qx(rr, Wr) {
+           const or = rr => {
+             const or = Wr.get(Um(rr));
+             return void 0 === or || or.isStale ? null : or
+           };
+           return rr.edges.map((rr => {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11044-L11056` → after: `L4488-L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4488-L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4488-L4491) · [Before (L11044-L11056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11044-L11056)

```diff
-             const Lt = null === (pt = tt.find((tt => tt.path === BU.b))) || void 0 === pt ? void 0 : pt.text,
-               Rt = Uh.current;
-             return void 0 !== Lt && "codeBlock" === (null === Rt || void 0 === Rt ? void 0 : Rt.kind) && (!(null === (ht = Yh.current) || void 0 === ht || !ht.call(Yh, (0, UA.z)(Rt), Lt)) && (Tt.current = Lt, Tp(Lt), !0))
-           }), []),
-           Jh = (0, Rt.useCallback)((async () => {
-             try {
-               var tt, pt;
-               const ht = await dU(eR.f);
-               return !1 === ht.canSeeCode ? null : null !== (tt = ht.files) && void 0 !== tt ? tt : {
-                 [eR.f]: null !== (pt = ht.code) && void 0 !== pt ? pt : ""
-               }
-             } catch (ht) {
-               return console.error("World Code AI: couldn't read World Code for a code block", ht), null
+             return {
+               edge: rr,
+               fromCounts: or(rr.from),
+               edgeCounts: null !== (Wr = null === (mr = or(rr.to)) || void 0 === mr ? void 0 : mr.incomingEdges.get(Um(rr.from))) && void 0 !== Wr ? Wr : null
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11058-L11082` → after: `L4493-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4493-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4493-L4594) · [Before (L11058-L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11058-L11082)

```diff
-           }), []),
-           tL = (0, Rt.useMemo)((() => ({
-             [BU.b]: mp
-           })), [mp]),
-           pL = (0, Rt.useCallback)(((tt, pt) => {
-             rt.m.bm("CodeEditorGoToLine", {
-               path: BU.b,
-               line: pt
-             })
-           }), []);
-         (0, Rt.useEffect)((() => {
-           pp && Lt && kp(Up)
-         }), [pp, Lt, Up]);
-         const hL = (0, Rt.useCallback)((() => {
-             var tt, pt;
-             gh();
- ... (9 more removed lines; see GitHub link above)
+           }))
+         }
+         const Hx = 300;
+ 
+         function ux(rr, Wr) {
+           return "" === rr ? Wr("general:default") : rr === Wm ? Wr("studioBloxdCategory:label") : rr
+         }
+         const Tx = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
+         };
+ 
+         function Yx(rr, Wr) {
+           const or = (rr, Wr) => null !== Wr && Object.hasOwn(rr, Wr) ? Wr : Object.keys(rr).sort()[0];
+           if (null === rr) return null;
+ ... (86 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11084-L11107` → after: `L4596-L4610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4596-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4596-L4610) · [Before (L11084-L11107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11084-L11107)

```diff
-           }), [gh, mt]),
-           LL = (0, Rt.useCallback)((tt => {
-             const pt = ft,
-               ht = qt.current;
-             mt || !pt || et.gameBridge.lookup("codeBlockClickable", pt) ? (0, DU.l)(tt, {
-               submit: () => {
-                 gh(), rt.m.bm("chat", {
-                   content: [{
-                     str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
-                     style: {
-                       color: Mt.I.cyanUiText
-                     }
-                   }]
-                 }), !mt && pt && setTimeout((() => {
-                   et.gameBridge.send("clickCodeBlock", pt)
-                 }), 1e3)
- ... (8 more removed lines; see GitHub link above)
+           });
+           return (0, wr.jsxs)(yW, {
+             children: [br((0, wr.jsx)(Pr.e, {
+               options: lr,
+               value: Qr,
+               disabled: null !== Er,
+               onChange: rr => {
+                 Zr(dr ? {
+                   gameCategory: rr.value,
+                   eventType: null,
+                   eventValue: null
+                 } : {
+                   ...Kr,
+                   gameCategory: rr.value
+                 })
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11109-L11148` → after: `L4612-L4686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4612-L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4612-L4686) · [Before (L11109-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11109-L11148)

```diff
-             }) : hL()
-           }), [gh, mt, ft, hL]),
-           RL = (0, Rt.useCallback)((() => {
-             hp(!1)
-           }), [hp]),
-           AL = (0, Rt.useRef)(Ph);
-         AL.current = Ph;
-         const bL = (0, Rt.useCallback)((function(tt) {
-             let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             rt.m.bm("WorldCodeAiDraft", {
-               text: tt,
-               send: pt
-             }), AL.current(), rt.m.bm("EditLobbyCode", {
-               pos: ft
-             })
-           }), [ft]),
- ... (24 more removed lines; see GitHub link above)
+             })), cr(ar, Kr.eventType, Lr) && br((0, wr.jsx)(Pr.e, {
+               options: ar,
+               value: Cr,
+               disabled: null !== Er,
+               onChange: rr => {
+                 Zr({
+                   ...Kr,
+                   eventType: rr.value,
+                   eventValue: dr ? null : Kr.eventValue
+                 })
+               }
+             })), cr(fr, Kr.eventValue, dr) && (0, wr.jsx)(Pr.e, {
+               options: fr,
+               value: Or,
+               onChange: rr => {
+                 Zr({
+ ... (59 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11150-L11153` → after: `L4688-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4688-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4688-L4691) · [Before (L11150-L11153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11150-L11153)

```diff
-               showAi: pt,
-               showDocs: ht,
-               showChat: Lt,
-               hideOtherRightPanels: At
+               gameAnalyticsId: Wr,
+               shape: or,
+               includesPlayersFromBeforeTracking: xr,
+               enabled: Vr
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11155-L11157` → after: `L4693-L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4693-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4693-L4695) · [Before (L11155-L11157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11155-L11157)

```diff
-             const [bt, Ut] = (0, Rt.useState)("hidden"), Gt = (0, Rt.useRef)(null), et = (0, Rt.useCallback)((() => {
-               Gt.current = null, Ut((tt => "hidden" === tt ? tt : (0, SA.e)() ? "hidden" : "shown"))
-             }), []);
+             const {
+               userContext: Zr
+             } = (0, Nr.d)(), dr = (0, mr.useMemo)((() => ex(Wr, or, xr)), [Wr, or, xr]), [Rr, gr] = (0, mr.useState)(new Map), [Xr, nr] = (0, mr.useState)(null), Sr = (0, mr.useRef)(new Set), [Er, Br] = (0, mr.useState)(0), Ur = (0, mr.useRef)(dr), zr = (0, mr.useRef)(null);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11159-L11170` → after: `L4697-L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4697-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4697-L4745) · [Before (L11159-L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11159-L11170)

```diff
-               (pt || ht) && et()
-             }), [pt, ht, et]), (0, Rt.useEffect)((() => {
-               Lt && et()
-             }), [Lt, et]);
-             const kt = "hidden" !== bt && (0, SA.e)();
-             (0, Rt.useLayoutEffect)((() => {
-               if (kt) {
-                 const tt = document.activeElement;
-                 tt instanceof HTMLElement && tt.closest(".cm-content") && (Gt.current = tt, tt.blur())
-               } else {
-                 var tt;
-                 null === (tt = Gt.current) || void 0 === tt || tt.focus(), Gt.current = null
+               if (Ur.current = dr, gr((rr => vx(dr, rr))), !Vr || Xr === dr) return;
+               const rr = function(rr, Wr, or) {
+                 const mr = [];
+                 return rr.resultKeys.forEach(((rr, xr) => {
+                   Wr.has(rr) || or.has(rr) || mr.push(xr)
+                 })), mr
+               }(dr, Rr, Sr.current);
+               if (0 === rr.length) return;
+               const Wr = setTimeout((() => {
+                 const Wr = rr.map((rr => dr.resultKeys[rr]));
+                 Wr.forEach((rr => {
+                   Sr.current.add(rr)
+                 })), vr.c.getGameEventFlow(Zr, {
+                   ...dr.request,
+                   requestedNodeIndices: rr
+                 }).then((rr => {
+ ... (33 more added lines; see GitHub link above)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11182-L11289` → after: `L4749-L4760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4749-L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4749-L4760) · [Before (L11182-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11182-L11289)

```diff
-             showAi: pp,
-             showDocs: gt,
-             showChat: nt,
-             hideOtherRightPanels: kL
-           }),
-           rL = (0, Rt.useCallback)((() => {
-             TL("hidden")
-           }), [TL]),
-           fL = (0, Rt.useCallback)((() => {
-             vt(!1)
-           }), []),
-           KL = pp && null !== rp && ip,
-           iL = (0, Rt.useCallback)((() => {
-             Rp(null)
-           }), []),
-           [qL, oL] = (0, Rt.useState)(null);
- ... (92 more removed lines; see GitHub link above)
+             gameAnalyticsId: or,
+             shape: gr,
+             includesPlayersFromBeforeTracking: Zr,
+             enabled: xr
+           }), [Lr, lr] = (0, mr.useState)({
+             status: "idle"
+           }), Qr = (0, mr.useRef)(gr);
+           Qr.current = gr;
+           const Fr = (0, mr.useRef)(or);
+           Fr.current = or, (0, mr.useEffect)((() => {
+             lr({
+               status: "idle"
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11291-L11357` → after: `L4762-L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4762-L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4762-L4788) · [Before (L11291-L11357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11291-L11357)

```diff
-           }),
-           PL = KL && (0, kt.jsx)(Rt.Suspense, {
-             fallback: (0, kt.jsx)("div", {
-               className: "CodeEditorPanelLoading",
-               children: (0, kt.jsx)(jt.b, {})
-             }),
-             children: (0, kt.jsx)(lU, {
-               target: rp,
-               chatKey: `${np.gameNameWithVariation}/${np.lobbyName}/aiHelper`,
-               historyKey: `${np.gameNameWithVariation}/${np.lobbyName}/${rp.key}`,
-               schematicId: xp,
-               files: rp.codeBlock ? tL : Np,
-               activePath: rp.codeBlock ? BU.b : th,
-               canEdit: !!qp && (rp.codeBlock ? !!qt.current : !hh),
-               isLoaded: null !== Zp,
-               errors: Ap,
- ... (51 more removed lines; see GitHub link above)
+           }), [or]);
+           const ar = gr.nodes[0],
+             Cr = void 0 === ar ? null : {
+               gameCategory: ar.game_category_id,
+               eventType: ar.event_type,
+               hoverInfo: Ur("studioEventFlow:lockedInfo")
+             },
+             Ar = null !== Cr && gr.nodes.some((rr => rr.game_category_id !== Cr.gameCategory || rr.event_type !== Cr.eventType)),
+             fr = gr.nodes.some((rr => rr.game_category_id === Sm)),
+             Or = ix({
+               events: (0, mr.useMemo)((() => "loaded" !== Vr.status ? null : Object.fromEntries(Object.entries(Vr.data).filter((rr => {
+                 let [Wr] = rr;
+                 return Wr !== Sm && Wr !== Wm
+               })))), [Vr]),
+               picks: nr,
+               onPicksChange: Sr,
+ ... (11 more added lines; see GitHub link above)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11359-L11383` → after: `L4790-L4797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4790-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4790-L4797) · [Before (L11359-L11383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11359-L11383)

```diff
-             enabled: !!qp && mt
-           }), (0, kt.jsx)("div", {
-             className: "CodeEditorTitle",
-             children: mt ? "World Code" : "Code Block"
-           }), (0, kt.jsxs)("div", {
-             className: "CodeEditorTopBar",
-             children: [(0, kt.jsxs)("div", {
-               className: "CodeEditorTopLeft",
-               children: [(0, kt.jsx)(ct.d, {
-                 tooltipInner: xh(op ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
-                 delayShow: op ? void 0 : 0,
-                 hideTooltip: "exportButton" === Ip,
-                 children: (0, kt.jsx)(zb.j, {
-                   tutorial: "welcome",
-                   step: "exportButton",
-                   text: xh("codeEditor:tutorialExport"),
- ... (9 more removed lines; see GitHub link above)
+             kr = Cx(gr).length,
+             hr = gr.nodes.length >= Em,
+             cr = (0, wr.jsxs)(wr.Fragment, {
+               children: [Or, (0, wr.jsxs)(yW, {
+                 children: [hr && (0, wr.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: Ur("studioEventFlow:full", {
+                     maxNodes: Em
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11385-L11414` → after: `L4799-L4842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4799-L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4799-L4842) · [Before (L11385-L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11385-L11414)

```diff
-                 })
-               }), op && Date.now() < Date.UTC(2027, 0, 1) && (0, kt.jsx)(pU, {
-                 onExport: Fh
-               }), (0, kt.jsx)(QU, {
-                 Zm: mL,
-                 setWorld: TL,
-                 toggleWorld: OL,
-                 aiShown: KL,
-                 closeAi: RL
-               })]
-             }), (0, kt.jsxs)("div", {
-               className: "CodeEditorTopRight",
-               children: [qp && (0, kt.jsx)(ct.d, {
-                 tooltipInner: xh("codeEditor:helpTooltip"),
-                 hideTooltip: "helpButton" === Ip,
-                 children: (0, kt.jsx)(zb.j, {
- ... (14 more removed lines; see GitHub link above)
+                 }), "done" === Lr.status && Lr.shape === gr && (0, wr.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: Lr.message
+                 }), (0, wr.jsx)(pr.cb, {
+                   disabled: gr.nodes.length < 2 || "connecting" === Lr.status,
+                   onClick: () => {
+                     const rr = gr,
+                       Wr = or,
+                       mr = rr.nodes.map(Am);
+                     lr({
+                       status: "connecting"
+                     }), vr.c.getGameEventPairCounts(zr, {
+                       gameAnalyticsId: or,
+                       includesPlayersFromBeforeTracking: Zr,
+                       events: mr
+                     }).then((or => {
+ ... (28 more added lines; see GitHub link above)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11416-L11420` → after: `L4844-L4848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4844-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4844-L4848) · [Before (L11416-L11420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11416-L11420)

```diff
-                     },
-                     children: (0, kt.jsx)("div", {
-                       className: "CodeEditorHelpButtonInner",
-                       children: (0, kt.jsx)(Kt.e, {
-                         name: "circle-question"
+                     })).catch((rr => {
+                       console.error("Failed to connect the event flow automatically", rr), Fr.current === Wr && lr({
+                         status: "done",
+                         shape: Qr.current,
+                         message: Ur("studioEventFlow:connectFailed")
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11422-L11428` → after: `L4850-L4854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4850-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4850-L4854) · [Before (L11422-L11428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11422-L11428)

```diff
-                     })
-                   })
-                 })
-               }), (0, kt.jsx)(ct.d, {
-                 tooltipInner: xh("codeEditor:closeTooltip"),
-                 children: (0, kt.jsx)("div", {
-                   className: "CodeEditorCloseButtonClickZone",
+                     }))
+                   },
+                   children: "connecting" === Lr.status ? Ur("studioEventFlow:connecting") : Ur("studioEventFlow:connectAutomatically")
+                 }), (0, wr.jsx)(pr.cb, {
+                   disabled: 0 === kr,
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11430` → after: `L4856-L4871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4856-L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4856-L4871) · [Before (L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11430)

```diff
-                     Ph()
+                     pm.NotificationProvider.showPromptPopup({
+                       title: 1 === kr ? "studioEventFlow:removeDisconnectedConfirmOne" : "studioEventFlow:removeDisconnectedConfirm",
+                       subtitle: "studioEventFlow:removeDisconnectedConfirmDetail",
+                       textOpts: {
+                         title: {
+                           count: kr
+                         }
+                       },
+                       confirmText: "studioEventFlow:remove",
+                       destructive: !0,
+                       cancelText: "general:cancel"
+                     }).getResult().then((rr => {
+                       !0 === rr && Fr.current === or && Xr(Ax)
+                     })).catch((rr => {
+                       console.error("Failed to ask before removing the event flow's disconnected events", rr)
+                     }))
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11432-L11435` → after: `L4873-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4873-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4873-L4890) · [Before (L11432-L11435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11432-L11435)

```diff
-                   children: (0, kt.jsx)(Ot.k, {
-                     className: "CodeEditorCloseButton"
-                   })
-                 })
+                   children: Ur("studioEventFlow:removeDisconnected")
+                 }), (0, wr.jsx)(pr.cb, {
+                   disabled: 0 === gr.nodes.length,
+                   onClick: () => {
+                     pm.NotificationProvider.showPromptPopup({
+                       title: "studioEventFlow:clearEventsConfirm",
+                       subtitle: "studioEventFlow:clearEventsConfirmDetail",
+                       confirmText: "studioEventFlow:clear",
+                       destructive: !0,
+                       cancelText: "general:cancel"
+                     }).getResult().then((rr => {
+                       !0 === rr && Fr.current === or && Xr(lx)
+                     })).catch((rr => {
+                       console.error("Failed to ask before clearing the event flow", rr)
+                     }))
+                   },
+ ... (2 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11445-L11455` → after: `L4893-L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4893-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4893-L4904) · [Before (L11445-L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11445-L11455)

```diff
-             children: [(0, kt.jsxs)(wb, {
-               panels: {
-                 chat: DL.chat && {
-                   content: (0, kt.jsx)(bU, {
-                     inputRef: Nt
-                   }),
-                   close: fL
-                 },
-                 worldView: DL.worldView && {
-                   content: WL,
-                   close: rL
+             br = (0, mr.useMemo)((() => {
+               const rr = (rr, Wr, or, mr) => {
+                 const xr = Ur(Wr >= jx ? mr : or, {
+                   players: Math.round(rr).toLocaleString()
+                 });
+                 return Wr < rV ? xr : `${xr} ${Ur("studioEventFlow:uncertain",{error:WV(Wr)})}`
+               };
+               return {
+                 nodeValue: rr => {
+                   if (null === rr) return "\u2026";
+                   const Wr = ((rr, Wr) => `${Wr>=jx?"~":""}${(0,Rr.D)(rr)}`)(rr.playerCount, rr.relativeError);
+                   return null === rr.medianFirstPlaytimeMs ? Wr : `${Wr} \xb7 ${(0,xW.u)(rr.medianFirstPlaytimeMs)}`
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11457-L11459` → after: `L4906-L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4906-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4906-L4909) · [Before (L11457-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11457-L11459)

```diff
-                 docs: DL.docs && {
-                   content: uL,
-                   close: GL ? void 0 : Nh
+                 nodeTooltip: (Wr, or) => {
+                   if (null === Wr) return;
+                   const mr = rr(Wr.playerCount, Wr.relativeError, or ? "studioEventFlow:nodePlayersAfter" : "studioEventFlow:nodePlayers", or ? "studioEventFlow:nodePlayersAfterApproximate" : "studioEventFlow:nodePlayersApproximate");
+                   return null === Wr.medianFirstPlaytimeMs ? mr : `${mr} ${Ur("studioEventFlow:nodeTime",{time:(0,xW.u)(Wr.medianFirstPlaytimeMs)})}`
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11461-L11463` → after: `L4911-L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4911-L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4911-L4915) · [Before (L11461-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11461-L11463)

```diff
-                 ai: DL.ai && {
-                   content: PL,
-                   close: eL ? void 0 : RL
+                 edgeLabel: rr => null === rr ? "\u2026" : null === rr.medianDeltaMs ? "\u2013" : (0, xW.u)(rr.medianDeltaMs),
+                 edgeTooltip: (Wr, or) => {
+                   if (null === Wr) return;
+                   let mr = rr(Wr.playerCount, Wr.relativeError, "studioEventFlow:edgePlayers", "studioEventFlow:edgePlayersApproximate");
+                   return null !== or && !or.isStale && or.playerCount > 0 && (mr = `${mr} ${Ur("studioEventFlow:edgeShare",{share:WV(Wr.playerCount/or.playerCount)})}`), null === Wr.medianDeltaMs ? mr : `${mr} ${Ur("studioEventFlow:edgeTime",{time:(0,xW.u)(Wr.medianDeltaMs)})}`
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11465-L11555` → after: `L4917-L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4917-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4917-L4929) · [Before (L11465-L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11465-L11555)

```diff
-               },
-               worldExpanded: "expanded" === mL,
-               children: [mt && (0, kt.jsx)(oA, {
-                 schematics: ap.assets,
-                 onManageSchematic: tt => {
-                   qp && PR.NotificationProvider.showCustomPopup({
-                     body: pt => (0, kt.jsx)(ZA, {
-                       initialPath: tt,
-                       onChanged: Jp,
-                       onClose: pt
-                     }),
-                     unlockPointerKey: "worldCodeSchematics",
-                     middleScreenPopupContainerClassName: qA.c
-                   })
-                 },
-                 files: Np,
- ... (75 more removed lines; see GitHub link above)
+               }
+             }), [Ur]),
+             Gr = (0, mr.useMemo)((() => {
+               const rr = function(rr, Wr, or) {
+                 const mr = rr => {
+                   var or;
+                   return null !== (or = Wr.get(Um(rr))) && void 0 !== or ? or : null
+                 };
+                 return {
+                   nodes: rr.nodes.map((Wr => {
+                     const xr = mr(Wr),
+                       Vr = rr.edges.some((rr => Cm(rr.to, Wr)));
+                     return {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11557-L11619` → after: `L4931-L4934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4931-L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4931-L4934) · [Before (L11557-L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11557-L11619)

```diff
-                       [Gh.current]: tt
-                     }))), null === (pt = Ih.current) || void 0 === pt || pt.onDocTextChanged(Gh.current, tt)) : Tp(tt)
-                   }
-                 })
-               })]
-             }), (0, kt.jsx)("div", {
-               className: Ch()("CodeEditorMessage", {
-                 CodeEditorMessageHidden: !Bt.message,
-                 CodeEditorMessageSuccess: "success" === Bt.type
-               }),
-               children: Bt.message && (0, kt.jsx)("div", {
-                 className: "CodeEditorMessageText",
-                 children: Bt.message
-               })
-             })]
-           }), !mt && qp && qt.current && (0, kt.jsx)(NA, {
- ... (47 more removed lines; see GitHub link above)
+                       valueText: or.nodeValue(xr),
+                       tooltip: or.nodeTooltip(xr, Vr),
+                       isPending: null === xr || xr.isStale
+                     }
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11621-L11682` → after: `L4936-L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4936-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4936-L4946) · [Before (L11621-L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11621-L11682)

```diff
-                   children: CL("docs") ? xh("codeEditor:hideDocs") : xh("codeEditor:showDocs")
-                 })
-               })
-             }), ip && (0, kt.jsx)(zb.j, {
-               tutorial: Mp,
-               step: pp ? "hideAiHelperButton" : "aiHelperButton",
-               text: xh(pp ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === Mp ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
-               enabled: !!qp,
-               placement: "top",
-               waitForClick: !0,
-               onPrevious: pp && "welcome" === Mp ? wh : void 0,
-               children: (0, kt.jsx)(Vh, {
-                 className: "CodeEditorButton",
-                 onClick: sL("ai", (() => {
-                   (0, ab.f)(pp ? "hideAiHelperButton" : "aiHelperButton"), hp(!pp), Ft(!1)
-                 })),
- ... (46 more removed lines; see GitHub link above)
+                   edges: rr.edges.map((rr => {
+                     var Wr, xr;
+                     const Vr = mr(rr.to),
+                       Zr = null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.incomingEdges.get(Um(rr.from))) && void 0 !== Wr ? Wr : null;
+                     return {
+                       ...rr,
+                       value: null !== (xr = null === Zr || void 0 === Zr ? void 0 : Zr.playerCount) && void 0 !== xr ? xr : null,
+                       labelText: or.edgeLabel(Zr),
+                       tooltip: or.edgeTooltip(Zr, null === Vr || Vr.isStale ? null : mr(rr.from)),
+                       isPending: null === Vr || Vr.isStale || null === Zr
+                     }
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L11684-L12058` → after: `L4948-L4955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4948-L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4948-L4955) · [Before (L11684-L12058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L11684-L12058)

```diff
-                 },
-                 children: xh("codeEditor:copyCode")
-               })
-             }), (0, kt.jsx)(ct.d, {
-               tooltipInner: xh(lt ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
-               placement: "top",
-               children: (0, kt.jsx)(Ot.e, {
-                 className: "CodeEditorButton",
-                 onClick: () => {
-                   Xt(!lt)
-                 },
-                 children: xh(lt ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
-               })
-             }), !mt && (0, kt.jsx)(ct.d, {
-               tooltipInner: xh("codeEditor:worldCodeTooltip"),
-               placement: "top",
- ... (359 more removed lines; see GitHub link above)
+                 }
+               }(gr, Dr.shown, br);
+               return null === Er ? rr : {
+                 ...rr,
+                 nodes: rr.nodes.map((rr => rr.event_type === Er.eventType && rr.event_value === Er.eventValue ? {
+                   ...rr,
+                   isOpened: !0
+                 } : rr))
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12060` → after: `L4957-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4957-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L4957-L5007) · [Before (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12060)

```diff
-               var bt, Ut, Gt
+             }), [gr, Dr.shown, br, Er]);
+           return (0, wr.jsx)(Lx, {
+             title: Ur("Event Flow"),
+             hoverInfo: Ur("studioEventFlow:hoverInfo"),
+             status: dm(Vr),
+             graph: Gr,
+             filters: (0, wr.jsxs)(wr.Fragment, {
+               children: [(0, wr.jsxs)("div", {
+                 className: "StudioEventFlowCheckbox",
+                 children: [(0, wr.jsxs)("label", {
+                   children: [(0, wr.jsx)(Km.e, {
+                     checked: Zr,
+                     onChange: rr => {
+                       dr(rr.target.checked)
+                     },
+                     disabled: !1
+ ... (35 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12062-L12066` → after: `L5009-L5026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5009-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5009-L5026) · [Before (L12062-L12066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12062-L12066)

```diff
-             Rt = tt => {
-               for (const ht of Array.from(tt.changedTouches)) {
-                 const tt = pt.get(ht.identifier);
-                 void 0 === tt || At.current.covered || ("move" === At.current.step && tt.onStick ? Lt("look") : "look" === At.current.step && !tt.onStick && Math.abs(ht.clientX - tt.x) > 30 && Lt("break"))
-               }
+             csvExport: {
+               fileNameParts: [Wr, Ur("Event Flow")],
+               getTable: () => function(rr, Wr) {
+                 const or = Jx(rr);
+                 return [
+                   ["starteventid", "endeventid", "time", "fraction_completed"], ...qx(rr, Wr).map((rr => {
+                     var Wr;
+                     let {
+                       edge: mr,
+                       fromCounts: xr,
+                       edgeCounts: Vr
+                     } = rr;
+                     const Zr = null === Vr || null === xr || xr.playerCount <= 0 ? null : Math.min(1, Vr.playerCount / xr.playerCount);
+                     return [or(mr.from), or(mr.to), null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr.medianDeltaMs) && void 0 !== Wr ? Wr : null, Zr]
+                   }))
+                 ]
+ ... (2 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12068-L12101` → after: `L5028-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5028-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5028-L5057) · [Before (L12068-L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12068-L12101)

```diff
-             bt = ht => {
-               for (const Lt of Array.from(ht.changedTouches)) clearTimeout(tt.get(Lt.identifier)), tt.delete(Lt.identifier), pt.delete(Lt.identifier)
-             };
-           return document.addEventListener("touchstart", ht, {
-             passive: !0
-           }), document.addEventListener("touchmove", Rt, {
-             passive: !0
-           }), document.addEventListener("touchend", bt, {
-             passive: !0
-           }), document.addEventListener("touchcancel", bt, {
-             passive: !0
-           }), () => {
-             document.removeEventListener("touchstart", ht), document.removeEventListener("touchmove", Rt), document.removeEventListener("touchend", bt), document.removeEventListener("touchcancel", bt);
-             for (const pt of tt.values()) clearTimeout(pt)
-           }
-         }), [Ut]), (0, Rt.useEffect)((() => {
- ... (18 more removed lines; see GitHub link above)
+             onImport: rr => {
+               const Wr = wx(rr, Ur);
+               return null !== Wr.shape && Xr(Wr.shape), Wr.error
+             },
+             onAddEdge: (rr, Wr) => {
+               Xr((or => function(rr, Wr, or) {
+                 return rr.edges.length >= Bm ? rr : {
+                   ...rr,
+                   edges: [...rr.edges, {
+                     from: Wr,
+                     to: or
+                   }]
+                 }
+               }(or, rr, Wr)))
+             },
+             onRemoveEdge: (rr, Wr) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12103` → after: `L5059-L5103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5059-L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5059-L5103) · [Before (L12103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12103)

```diff
-           }), [ht]), null === ht) return null;
+           })
+         }
+         const mV = 30;
+         const xV = 100,
+           VV = .05;
+ 
+         function ZV(rr, Wr) {
+           const or = rr.percentiles[Wr.indexOf(.05)],
+             mr = rr.percentiles[Wr.indexOf(.95)],
+             xr = xV * (Vr = or, Zr = mr, Math.max(Zr - Vr, VV * Math.max(Math.abs(Vr), Math.abs(Zr)), 1));
+           var Vr, Zr;
+           return {
+             p5: or,
+             p95: mr,
+             below: or - xr,
+             above: mr + xr
+ ... (29 more added lines; see GitHub link above)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12105-L12186` → after: `L5105-L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5105-L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5105-L5142) · [Before (L12105-L12186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12105-L12186)

```diff
-             move: tt("controls:touchCoachMove"),
-             look: tt("controls:touchCoachLook"),
-             break: tt("controls:touchCoachBreak"),
-             done: tt("controls:touchCoachDone")
-           } [ht],
-           mt = "move" === ht ? function() {
-             var tt;
-             const pt = null === (tt = document.querySelector(".JoystickBase")) || void 0 === tt ? void 0 : tt.getBoundingClientRect(),
-               ht = pt && pt.width > 0 ? pt : st();
-             return {
-               left: ht.right + 4 * (0, lt.getRemInPx)(),
-               top: ht.top + ht.height / 2
-             }
-           }() : null;
-         return (0, kt.jsxs)("div", {
-           className: bt()("TouchControlsCoach", `Step-${ht}`, {
- ... (66 more removed lines; see GitHub link above)
+             line: "StudioEventValuesSwatchLine",
+             band: "StudioStatsChartLegendSwatchComparisonBand",
+             dashed: "StudioStatsChartLegendSwatchComparison"
+           },
+           BV = 6;
+ 
+         function NV(rr, Wr) {
+           if (void 0 !== Wr) return (0, xW.F)(Wr, RV);
+           const or = rr.some((rr => rr < 0)),
+             mr = rr.map((rr => ({
+               dateMs: 0,
+               value: Math.abs(rr)
+             })));
+           return (0, xW.G)(mr, RV, !0) + (or ? BV : 0)
+         }
+ 
+ ... (22 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12188-L12189` → after: `L5144-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5144-L5145) · [Before (L12188-L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12188-L12189)

```diff
-               className: "StarterGoalsHint",
-               children: ht(Ut.hintKey)
+               className: "StudioEventValuesReading",
+               children: mr
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12224-L12227` → after: `L5148-L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5148-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5148-L5163) · [Before (L12224-L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12224-L12227)

```diff
-         }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
-           this.showQueue.shift(), this.currMessage = null, this.setState({
-             showQueue: this.showQueue,
-             currState: null
+         }
+ 
+         function zV(rr) {
+           let {
+             title: Wr,
+             rows: or
+           } = rr;
+           return (0, wr.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, wr.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: Wr
+             }), or.map(((rr, Wr) => (0, wr.jsx)("div", {
+               className: 0 === Wr ? "StudioStatsChartTooltipValue" : "StudioStatsChartTooltipSub SmallTextLight",
+               children: rr
+             }, Wr)))]
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12229-L12245` → after: `L5165-L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5165-L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5165-L5173) · [Before (L12229-L12245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12229-L12245)

```diff
-         }), 1e3 * (this.currMessage.duration || 8)))
-       }
-       render() {
-         let tt, pt, ht, Lt, Rt, At = !0;
-         if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, tt = "slideIn") : "slideOut" === this.state.currState ? tt = "slideOut" : null === this.currMessage && (At = !1), this.currMessage) {
-           const At = this.currMessage.color || "rgb(102, 102, 102)";
-           pt = {
-             width: this.currMessage.width || "250px",
-             height: this.currMessage.height || "70px",
-             animation: "1s " + ("slideOut" === tt ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
-           }, ht = {
-             backgroundColor: At
-           }, Lt = {
-             animation: "2s " + ("slideOut" === tt ? "CloseNotification" : "ExpandNotification")
-           }, Rt = {
-             fontSize: this.currMessage.fontSize || "16px",
- ... (1 more removed lines; see GitHub link above)
+         }
+ 
+         function DV(rr) {
+           const {
+             t: Wr
+           } = (0, Br.v)();
+           return {
+             short: rr.map((rr => NW(rr, !0))),
+             long: rr.map(((or, mr) => (Wr => Wr === rr.length - 1)(mr) ? Wr("Today, so far") : NW(or, !0)))
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12248-L12251` → after: `L5176-L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5176-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5176-L5184) · [Before (L12248-L12251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12248-L12251)

```diff
-         return At ? (0, kt.jsxs)("div", {
-           className: "TopRightHelperBox",
-           style: {
-             ...pt
+         var pV = or(8428);
+ 
+         function KV(rr) {
+           return rr
+         }
+         const LV = {
+             toPlot: KV,
+             fromPlot: KV,
+             isLog: !1
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12253-L12267` → after: `L5186-L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5186-L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5186-L5207) · [Before (L12253-L12267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12253-L12267)

```diff
-           children: [(0, kt.jsx)("div", {
-             className: "LeftSide",
-             style: ht,
-             children: (0, kt.jsx)(Ft.e, {
-               name: this.currMessage.icon,
-               className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
-             })
-           }), (0, kt.jsx)("div", {
-             className: "RightSide",
-             style: Lt,
-             children: (0, kt.jsx)("div", {
-               className: "HelperText",
-               style: Rt,
-               children: this.currMessage.text
-             })
+           lV = Array.from({
+             length: 13
+           }, ((rr, Wr) => 0 === Wr ? 0 : 10 ** (Wr - 1)));
+         const QV = .25,
+           FV = .5,
+           aV = 5,
+           CV = {
+             top: 8,
+             right: 16,
+             bottom: 0,
+             left: 0
+           };
+ 
+         function AV(rr) {
+           const {
+             t: Wr
+ ... (6 more added lines; see GitHub link above)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12516-L12552` → after: `L5210-L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5210-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5210-L5235) · [Before (L12516-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12516-L12552)

```diff
-       }), [tt]), (0, tp.b)("localPlayerAliveSet", (() => {
-         Lt.current && ht.current({
-           cause: "aliveSet"
-         })
-       }))
-     }
- 
-     function Yp(tt, pt) {
-       const ht = (0, Rt.useRef)(null),
-         Lt = (0, Rt.useRef)(pt);
-       return Lt.current = pt, (0, Rt.useEffect)((() => {
-         if (!tt) return;
-         const {
-           create: pt,
-           elementRef: Rt,
-           ringRef: At,
- ... (21 more removed lines; see GitHub link above)
+ 
+         function fV(rr, Wr) {
+           return [Wr, rr("Median"), rr("25th percentile"), rr("75th percentile")]
+         }
+ 
+         function wV(rr) {
+           var Wr, or, mr;
+           return [null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.median) && void 0 !== Wr ? Wr : null, null !== (or = null === rr || void 0 === rr ? void 0 : rr.p25) && void 0 !== or ? or : null, null !== (mr = null === rr || void 0 === rr ? void 0 : rr.p75) && void 0  … [truncated]
+         }
+ 
+         function OV(rr) {
+           const Wr = rr.flatMap((rr => null === rr.point ? [] : [rr.point]));
+           return function(rr, Wr) {
+             var or, mr;
+             const xr = Math.min(...Wr),
+               Vr = Math.max(...Wr);
+ ... (10 more added lines; see GitHub link above)
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12559-L12637` → after: `L5268-L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5268-L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5268-L5418) · [Before (L12559-L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12559-L12637)

```diff
-       }), [tt]), Qp(tt, (tt => {
-         const pt = ht.current;
-         if (null === pt) return;
-         const {
-           keptBehindMovementPanels: Rt,
-           resizeEnds: At
-         } = Lt.current;
-         "unlock" === tt.cause && tt.keepsMovement && Rt || "resize" === tt.cause && !(At && tt.widthChanged) ? pt.suspendArming() : pt.suspend()
-       })), ht
-     }
-     var Bp = ht(1788);
-     const Dp = "data-joystick-tap";
- 
-     function Mp(tt) {
-       var pt, ht;
-       const Lt = null === (pt = (ht = tt).closest) || void 0 === pt ? void 0 : pt.call(ht, `[${Dp}]`);
- ... (63 more removed lines; see GitHub link above)
+ 
+         function hV(rr) {
+           var Wr;
+           let {
+             points: or,
+             scale: mr,
+             isLastPartial: xr = !1,
+             labelEvery: Vr
+           } = rr;
+           const {
+             t: Zr
+           } = (0, Br.v)(), dr = or.length - 1, Rr = or.map(((rr, Wr) => {
+             const {
+               point: or
+             } = rr, Vr = null === or ? null : mr.toPlot(or.median), Zr = null === or ? null : [mr.toPlot(or.p25), mr.toPlot(or.p75)], Rr = null === Vr || null === Zr ? null : [Vr - Zr[0], Zr[1] - Vr], gr = xr && Wr === dr;
+             return {
+ ... (135 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12640-L12735` → after: `L5421-L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5421-L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5421-L5423) · [Before (L12640-L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12640-L12735)

```diff
-         return At
-       }(tt, pt, ht);
-       if (0 === Lt.length) return 'path("M0 0Z")';
-       if (1 === Lt.length && 0 === Lt[0].left && 0 === Lt[0].top && Lt[0].right === tt && Lt[0].bottom === pt) return "";
-       const Rt = tt => Math.round(10 * tt) / 10;
-       return `path("${Lt.map((tt=>`M${Rt(tt.left)} ${Rt(tt.top)}H${Rt(tt.right)}V${Rt(tt.bottom)}H${Rt(tt.left)}Z`)).join("")}")`
-     }
- 
-     function Wp(tt, pt, ht) {
-       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
-       const Rt = [],
-         At = 2 * ht / Lt;
-       for (let bt = 0; bt < Lt; bt++) {
-         const Lt = pt - ht + bt * At,
-           Ut = Lt + At,
-           Gt = Math.min(Math.max(pt, Lt), Ut) - pt,
- ... (80 more removed lines; see GitHub link above)
+         const cV = {
+           minute: 5,
+           fiveMinutes: 3
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12827-L12834` → after: `L5426-L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5426-L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5426-L5517) · [Before (L12827-L12834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12827-L12834)

```diff
-       function nt() {
-         const {
-           innerWidth: tt,
-           innerHeight: pt
-         } = window, ht = (0, sp.N)(Wt, tt, pt, (0, sp.S)(Mt, tt, pt), jt.current);
-         return {
-           left: ht[3],
-           bottom: ht[2]
+         function bV(rr) {
+           let {
+             stats: Wr,
+             eventLabel: or,
+             isPerPlayer: xr,
+             includesPlayersFromBeforeTracking: Vr,
+             setIncludesPlayersFromBeforeTracking: Zr
+           } = rr;
+           const {
+             t: dr
+           } = (0, Br.v)(), [Rr, gr] = (0, mr.useState)("minute"), Xr = AV(xr), {
+             stepMinutes: nr
+           } = tr[Rr], Sr = (Vr ? Wr.byPlaytimeIncludingPlayersFromBeforeTracking : Wr.byPlaytime)[Rr], Er = Sr.map(((rr, Wr) => gV(Wr * nr, (Wr + 1) * nr))), Nr = Sr.map(((rr, Wr) => ({
+             label: Wr * nr + " min",
+             tooltipTitle: Er[Wr],
+             point: rr,
+ ... (76 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12838-L12845` → after: `L5520-L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5520-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5520-L5521) · [Before (L12838-L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12838-L12845)

```diff
-       function vt() {
-         const {
-           innerWidth: tt,
-           innerHeight: pt
-         } = window, ht = nt(), Lt = Ct * tt / 100 + ht.left, Rt = Ut.current.offsetHeight || pt, At = ((0, lp.m)(tt, pt) ? Zp.h : Zp.d) + ht.bottom;
-         return {
-           x: Math.min(tt - ut, Math.max(ut, Lt + Zp.i + Xt * tt)),
-           y: Math.min(Rt - ut, Math.max(ut, Rt - At + st * Rt))
+         function GV(rr) {
+           return Number(rr.toPrecision(12))
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12853-L12856` → after: `L5524-L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5524-L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5524-L5529) · [Before (L12853-L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12853-L12856)

```diff
-       function yt(tt) {
-         const pt = et.current;
-         pt.classList.add("Resting"), pt.classList.remove("AutorunHome"), pt.classList.toggle("Returning", tt), pt.style.display = "fixed_hidden" === ht ? "none" : "block", Zt(vt())
-       }
+         function tV(rr, Wr) {
+           const or = [];
+           for (let mr = Math.floor(Math.log10(rr)); mr <= Math.ceil(Math.log10(Wr)); mr++)
+             for (const rr of [1, 2, 5]) or.push(GV(rr * 10 ** mr));
+           return or
+         }
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12858-L12868` → after: `L5531-L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5531-L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5531-L5534) · [Before (L12858-L12868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12858-L12868)

```diff
-       function Nt() {
-         var tt;
-         if (null !== (tt = Pt.current) && void 0 !== tt && tt.locked) {
-           const tt = et.current;
-           tt.classList.remove("Resting", "Returning"), tt.classList.add("AutorunHome"), tt.style.display = "block", Zt(vt())
-         } else yt(!1)
-       }
-       const wt = (0, Rt.useRef)({
-         rehomeFixed: Nt,
-         release: Vt
-       });
+         function eV(rr) {
+           let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return tV(rr, 10 * rr).find((or => Wr ? or >= rr : or > rr))
+         }
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12870-L12875` → after: `L5536-L5542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5536-L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5536-L5542) · [Before (L12870-L12875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12870-L12875)

```diff
-       function xt() {
-         Dt ? yt("fixed_shown" === ht) : "floating" === ht && (et.current.style.display = "none"), pt({
-           x: 0,
-           y: 0
-         })
-       }
+         function IV(rr, Wr) {
+           const or = rr.findIndex((rr => rr.isTop));
+           if (-1 !== or && Wr > rr[or].from) return or;
+           const mr = -1 === or ? rr.length : or,
+             xr = rr.slice(0, mr).findIndex((rr => Wr < rr.to));
+           return -1 === xr ? mr - 1 : xr
+         }
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12877-L12879` → after: `L5544-L5718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5544-L5718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5544-L5718) · [Before (L12877-L12879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12877-L12879)

```diff
-       function Ht() {
-         Ot.current = null, Tt.current = null, mt.current.style.transform = "translate(-50%, -50%)"
-       }
+         function vV(rr) {
+           var Wr;
+           let {
+             gameAnalyticsId: or,
+             selection: mr,
+             eventLabel: xr,
+             isPerPlayer: Vr
+           } = rr;
+           const {
+             t: Zr
+           } = (0, Br.v)(), {
+             userContext: dr,
+             isUserContextUpdating: Rr
+           } = (0, Nr.d)(), gr = Vr ? "latest" : "total", Xr = Zm((() => vr.c.getGameEventValueSpread(dr, {
+             gameAnalyticsId: or,
+             gameCategoryId: mr.gameCategory,
+ ... (159 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12881-L12888` → after: `L5720-L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5720-L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5720-L5788) · [Before (L12881-L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12881-L12888)

```diff
-       function Vt(tt) {
-         Ht();
-         const ht = Pt.current;
-         tt && null !== ht && void 0 !== ht && ht.lift() ? pt({
-           x: 0,
-           y: -ht.lockedSpeed
-         }) : (null === ht || void 0 === ht || ht.cancel(), xt())
-       }
+         function qV(rr) {
+           let {
+             byEventType: Wr,
+             percentiles: or,
+             selection: xr,
+             onPick: Vr
+           } = rr;
+           const {
+             t: dr
+           } = (0, Br.v)(), Rr = function(rr, Wr) {
+             const or = Object.values(rr).some((rr => Object.values(rr).some((rr => rr.summary.playerCount >= mV))));
+             return Object.keys(rr).sort().flatMap((mr => Object.keys(rr[mr]).sort().flatMap((xr => JV(rr[mr][xr], Wr).filter((rr => function(rr) {
+               return "averageLifted" !== rr.kind
+             }(rr) && ("fewPlayers" !== rr.kind || or))).map((rr => ({
+               eventType: mr,
+               eventValue: xr,
+ ... (53 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12890-L12896` → after: `L5790-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5790-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5790-L5810) · [Before (L12890-L12896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12890-L12896)

```diff
-       function ct(tt) {
-         var pt;
-         if (null === (pt = Pt.current) || void 0 === pt || pt.startTouch(), "pinned" === ht) {
-           const tt = et.current.getBoundingClientRect();
-           Tt.current = {
-             x: tt.left + tt.width / 2,
-             y: tt.top + tt.height / 2
+         function HV(rr, Wr) {
+           switch (rr.kind) {
+             case "fewPlayers":
+               return 1 === rr.players ? Wr("studioEventValues:fewPlayersOne") : Wr("studioEventValues:fewPlayers", {
+                 players: nV(rr.players)
+               });
+             case "biggest":
+               return Wr("studioEventValues:biggestFarOut", {
+                 biggest: RV(rr.biggest),
+                 p95: RV(rr.p95)
+               });
+             case "smallest":
+               return Wr("studioEventValues:smallestFarOut", {
+                 smallest: RV(rr.smallest),
+                 p5: RV(rr.p5)
+               });
+ ... (5 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12914-L12989` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5814) · [Before (L12914-L12989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12914-L12989)

```diff
-       function zt(tt) {
-         const ht = ft.slidFrom(Array.from(tt.touches));
-         ht && null === Ot.current && (Ot.current = ht.identifier, ct(ht));
-         const Rt = Array.from(tt.touches).find((tt => tt.identifier === Ot.current));
-         if (null === Tt.current || null === Ot.current || (0, Up.I)(Rt)) return;
-         const At = Pt.current,
-           bt = Rt.clientX - Tt.current.x,
-           Ut = Rt.clientY - Tt.current.y,
-           Gt = Math.hypot(bt, Ut),
-           et = Gt > 0 ? Math.min(1, ut / Gt) : 0,
-           kt = bt * et,
-           rt = Ut * et,
-           Kt = Math.hypot(kt, rt) / ut,
-           it = Lt && Kt > 0 ? Lt(Kt) / Kt : 1;
-         mt.current.style.transform = `translate(calc(-50% + ${kt}px), calc(-50% + ${rt}px))`;
-         const It = kt / ut,
- ... (60 more removed lines; see GitHub link above)
+         function uV(rr) {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12991` → after: `L5816-L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5816-L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5816-L5817) · [Before (L12991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12991)

```diff
-             keepsMovement: pt
+             stats: Wr,
+             percentiles: or
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L12993-L13065` → after: `L5819-L5825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5819-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5819-L5825) · [Before (L12993-L13065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L12993-L13065)

```diff
-           pt || ht()
-         }));
-         return () => {
-           Rt(), document.removeEventListener("touchstart", pt, {
-             capture: !0
-           }), document.removeEventListener("touchmove", pt, {
-             capture: !0
-           }), document.removeEventListener("touchend", pt, {
-             capture: !0
-           }), document.removeEventListener("touchcancel", pt, {
-             capture: !0
-           }), window.removeEventListener("blur", ht), document.removeEventListener("visibilitychange", Lt)
-         }
-       }), []), (0, Rt.useEffect)((() => {
-         const tt = Ut.current,
-           pt = tt => {
- ... (57 more removed lines; see GitHub link above)
+           const {
+             t: mr
+           } = (0, Br.v)(), xr = JV(Wr, or);
+           return 0 === xr.length ? null : (0, wr.jsx)("div", {
+             className: "StudioEventValuesWarnings",
+             children: xr.map((rr => (0, wr.jsxs)("div", {
+               className: "StudioEventValuesWarning",
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13067-L13105` → after: `L5827-L5831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5827-L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5827-L5831) · [Before (L13067-L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13067-L13105)

```diff
-                 name: "lock"
-               }), Yt("settingsMenu:autoRun")]
-             })]
-           }), (0, kt.jsx)("div", {
-             ref: mt,
-             className: "JoystickKnob",
-             style: {
-               width: `${ut}px`,
-               height: `${ut}px`
-             }
-           })]
-         }), bt]
-       })
-     }
-     var Np = ht(914);
-     const wp = {
- ... (23 more removed lines; see GitHub link above)
+                 name: "triangle-exclamation"
+               }), HV(rr, mr)]
+             }, rr.kind)))
+           })
+         }
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13107-L13266` → after: `L5833-L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5833-L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5833-L5922) · [Before (L13107-L13266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13107-L13266)

```diff
-     function Hp(tt) {
-       return function(tt, pt) {
-         const {
-           deadZone: ht,
-           creepEnd: Lt,
-           fullSpeedAt: Rt,
-           creepMin: At,
-           creepMax: bt
-         } = tt;
-         if (pt < ht) return 0;
-         if (pt < Lt) {
-           const tt = (pt - ht) / (Lt - ht);
-           return At + (bt - At) * tt * tt
-         }
-         return pt < Rt ? bt + (1 - bt) * (pt - Lt) / (Rt - Lt) : 1
-       }(xp[Np.c.mobile_walk_curve_v1], tt)
- ... (144 more removed lines; see GitHub link above)
+         function TV(rr) {
+           const {
+             cx: Wr,
+             cy: or,
+             index: mr,
+             payload: xr
+           } = rr;
+           return void 0 !== Wr && null !== Wr && void 0 !== or && null !== or && void 0 !== xr && xr.isToday ? (0, wr.jsx)("circle", {
+             cx: Wr,
+             cy: or,
+             r: 3,
+             fill: XV,
+             fillOpacity: FV
+           }, mr) : (0, wr.jsx)("g", {}, mr)
+         }
+ 
+ ... (74 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13268-L13317` → after: `L5924-L5935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5924-L5935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5924-L5935) · [Before (L13268-L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13268-L13317)

```diff
-           }), (0, kt.jsx)(op, {
-             ref: bt,
-             className: "JumpLockRing"
-           }), (0, kt.jsxs)("div", {
-             ref: Ut,
-             className: "JumpLockTarget",
-             children: [(0, kt.jsx)(Ft.e, {
-               name: "lock"
-             }), ht("settingsMenu:jumpLock")]
-           })]
-         })]
-       })
-     }
-     var Jp = ht(2079);
- 
-     function th(tt) {
- ... (34 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function sV(rr) {
+           var Wr;
+           let {
+             stats: or,
+             dayMs: xr,
+             percentiles: Vr,
+             eventLabel: Zr,
+             isPerPlayer: dr
+           } = rr;
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13319-L13324` → after: `L5937-L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5937-L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5937-L5970) · [Before (L13319-L13324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13319-L13324)

```diff
-             pointerId: ht
-           } = pt, Lt = tt => {
-             tt.pointerId !== ht && et()
-           };
-           window.addEventListener("pointerdown", Lt, {
-             capture: !0
+             t: Rr
+           } = (0, Br.v)(), [gr, Xr] = (0, mr.useState)(!1), nr = DV(xr), Sr = AV(dr), Er = or.byDay.length - 1, Nr = or.byDay.map(((rr, Wr) => ({
+             label: nr.short[Wr],
+             tooltipTitle: nr.long[Wr],
+             point: rr,
+             tooltipNotes: null === rr ? [] : Sr(rr)
+           }))), Ur = OV(Nr), zr = kV({
+             points: Nr,
+             scale: Ur,
+             partialLabel: Rr("Today so far")
+           }), Dr = or.byDay.findIndex((rr => null !== rr)), Kr = or.byDay.map(((rr, Wr) => null !== rr ? rr.sum : -1 !== Dr && Wr > Dr && Wr < Er ? 0 : null)), Lr = null !== Kr[Er], lr = Kr.slice(0, Er).findLastIndex((rr => null !== rr)), Qr = Nr.map(((rr, Wr) => {
+             const or = Wr === Er;
+             return {
+               label: rr.label,
+               tooltipTitle: rr.tooltipTitle,
+               tooltipNotes: rr.tooltipNotes,
+ ... (18 more added lines; see GitHub link above)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13326-L13395` → after: `L5972-L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L5972-L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L5972-L6027) · [Before (L13326-L13395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13326-L13395)

```diff
-           let Rt = () => {};
-           if (null === rt.gameBridge.untilState("hotbar")) {
-             const tt = rt.gameBridge.latest("hotbar").selectedSlot;
-             Rt = rt.gameBridge.subscribe("hotbar", (pt => {
-               pt.selectedSlot !== tt && et()
-             }))
-           }
-           const {
-             isTrusted: At
-           } = pt;
-           Ut.current = {
-             pointerId: ht,
-             ring: qp(bt.current),
-             stopWatching: () => {
-               window.removeEventListener("pointerdown", Lt, {
-                 capture: !0
- ... (54 more removed lines; see GitHub link above)
+           if (gr) {
+             const rr = er(or.summary, Vr);
+             Ar = Rr(dr ? "studioEventValues:weekSpreadPerPlayer" : "studioEventValues:weekSpread", {
+               median: RV(rr.median),
+               from: RV(rr.p25),
+               to: RV(rr.p75)
+             })
+           } else dr ? Ar = Rr("studioEventValues:weekTotalPerPlayer", {
+             total: RV(or.summary.sum)
+           }) : null !== Cr && (Ar = Rr("studioEventValues:weekTotal", {
+             total: RV(or.summary.sum),
+             perDay: RV(Cr)
+           }));
+           const fr = {
+             fileNameParts: [Rr("Over the week"), Zr, Rr(dr ? "Per player" : "Overall"), Rr(gr ? "Spread" : "Total")],
+             getTable: () => gr ? [fV(Rr, Rr("Date")), ...xr.map(((rr, Wr) => {
+ ... (40 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13397-L13406` → after: `L6029-L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6029-L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6029-L6110) · [Before (L13397-L13406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13397-L13406)

```diff
-         })
-       })
-     }
-     var Rh = ht(11565);
-     const Ah = new WeakMap;
-     class bh {
-       constructor(tt) {
-         this.zones = tt, this.followed = new Map, this.onStart = tt => {
-           if (this.releaseMissing(tt.touches), tt.target instanceof HTMLCanvasElement)
-             for (let ht = 0; ht < tt.changedTouches.length; ht++) {
+         }
+         var yV = or(7081);
+         const iV = 2e3,
+           PV = 2e4;
+ 
+         function jV(rr) {
+           return rr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+         }
+ 
+         function rZ(rr) {
+           return rr.replace(/\$/g, "\\$")
+         }
+         const WZ = /[.!?](?=\s|\*|_|$)|\n|$/g;
+ 
+         function oZ(rr, Wr) {
+           WZ.lastIndex = Wr;
+ ... (66 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13408-L13427` → after: `L6112-L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6112-L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6112-L6114) · [Before (L13408-L13427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13408-L13427)

```diff
-               const {
-                 identifier: Lt,
-                 clientX: Rt,
-                 clientY: At
-               } = tt.changedTouches[ht];
-               this.release(Lt);
-               const bt = this.zones.hitZone(Rt, At);
-               if (!bt) continue;
-               const {
-                 key: Ut
-               } = bt;
-               null === (pt = Ah.get(Ut)) || void 0 === pt || pt.cancel();
-               const Gt = {
-                 hit: bt.element,
-                 key: Ut,
-                 x: bt.x,
- ... (4 more removed lines; see GitHub link above)
+               const mr = null !== (or = rr.get(Wr)) && void 0 !== or ? or : new Set;
+               for (const rr of Object.keys(xr)) "" !== rr && mr.add(rr);
+               rr.set(Wr, mr)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13429-L13437` → after: `L6116-L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6116-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6116-L6148) · [Before (L13429-L13437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13429-L13437)

```diff
-         }, this.onMove = tt => {
-           this.releaseMissing(tt.touches);
-           for (let pt = 0; pt < tt.changedTouches.length; pt++) {
-             const {
-               identifier: ht,
-               clientX: Lt,
-               clientY: Rt
-             } = tt.changedTouches[pt], At = this.followed.get(ht);
-             At && Uh(At, Lt, Rt)
+         }
+ 
+         function UZ(rr) {
+           var Wr, or, mr;
+           const xr = new Map;
+           NZ(xr, null === (Wr = rr.playerTotals) || void 0 === Wr ? void 0 : Wr.playerTotals), NZ(xr, null === (or = rr.customEvents) || void 0 === or ? void 0 : or.byEvent), NZ(xr, null === (mr = rr.eventValues) || void 0 === mr ? void 0 : mr.eventValues);
+           const Vr = rr.heatmaps.flatMap((rr => {
+             const Wr = new Map;
+             for (const mr of rr.events) {
+               var or;
+               const rr = null !== (or = Wr.get(mr.eventType)) && void 0 !== or ? or : new Set;
+               "" !== mr.eventValue && rr.add(mr.eventValue), Wr.set(mr.eventType, rr)
+             }
+             return [...Wr].map((Wr => {
+               var or;
+               let [mr, Vr] = Wr;
+ ... (17 more added lines; see GitHub link above)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13444-L13450` → after: `L6151-L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6151-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6151-L6170) · [Before (L13444-L13450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13444-L13450)

```diff
-       }
-       start() {
-         const tt = {
-           passive: !0
-         };
-         return document.addEventListener("touchstart", this.onStart, tt), document.addEventListener("touchmove", this.onMove, tt), document.addEventListener("touchend", this.onEnd, tt), document.addEventListener("touchcancel", this.onEnd, tt), document.addEventListener("visibilit … [truncated]
-           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+         const zZ = "(?![\\w-]|[.,]\\d)",
+           DZ = "[`'\"\u201c\u201d\u2018\u2019]?",
+           pZ = new RegExp(`^${DZ}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${DZ}\\d|(?:and|or|,)\\s*${DZ}\\d+${DZ}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           KZ = /\d\s*(?:->|\u2192|\u2013|-)\s*[`'"\u201c\u2018]?$/;
+         const LZ = /(?:^| )(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part|phase|lap|day|night|area|section|tier)s?(?: |$)/;
+ 
+         function lZ(rr, Wr, or) {
+           var mr;
+           const xr = jV(or),
+             Vr = Wr.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
+             Zr = /^\d+$/.test(or) && !LZ.test(Vr) ? "\\s*:\\s*" : "(?:\\s*:\\s*|\\s+)",
+             dr = /^[A-Za-z]{1,2}$/.test(or) ? "g" : "gi",
+             Rr = new RegExp(`${jV(Wr)}${DZ}${Zr}${DZ}${xr}${zZ}`, dr),
+             gr = (0, yV.j)("\\w-"),
+             Xr = (0, yV.g)(rr, Rr, gr),
+             nr = /^\d+$/.test(or) ? null === (mr = LZ.exec(Vr)) || void 0 === mr ? void 0 : mr[0].trim() : void 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13452-L13825` → after: `L6172-L6173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6172-L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6172-L6173) · [Before (L13452-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13452-L13825)

```diff
-       }
-       releaseMissing(tt) {
-         for (const pt of [...this.followed.keys()])(0, cp.e)(tt, pt) || this.release(pt)
-       }
-       releaseAll() {
-         for (const tt of [...this.followed.keys()]) this.release(tt)
-       }
-       release(tt) {
-         const pt = this.followed.get(tt);
-         if (!pt) return;
-         this.followed.delete(tt);
-         for (const Rt of this.followed.values())
-           if (Rt.key === pt.key) return;
-         (0, Bp.i)(pt.hit, !1);
-         const {
-           key: ht
- ... (358 more removed lines; see GitHub link above)
+ 
+         function QZ(rr, Wr, or) {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13827-L13832` → after: `L6175-L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6175-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6175-L6196) · [Before (L13827-L13832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13827-L13832)

```diff
-           const tt = null !== (Lt = null === (Rt = Ut[3]) || void 0 === Rt ? void 0 : Rt.length) && void 0 !== Lt ? Lt : 0;
-           pt = {
-             part: At,
-             before: Ut[1],
-             amount: Number(0 === tt ? Ut[2] : `${Ut[2]}.${Ut[3]}`),
-             decimals: tt
+           const Vr = (null !== (mr = null === or || void 0 === or || null === (xr = or.events.find((rr => rr.eventType === Wr))) || void 0 === xr ? void 0 : xr.values) && void 0 !== mr ? mr : []).filter((or => lZ(rr, Wr, or).length > 0));
+           if (1 !== Vr.length) return null;
+           return lZ(rr, Wr, Vr[0]).some((Wr => function(rr, Wr) {
+             var or;
+             const mr = null !== (or = Wr.index) && void 0 !== or ? or : 0;
+             return pZ.test(rr.slice(mr + Wr[0].length)) || KZ.test(rr.slice(0, mr))
+           }(rr, Wr))) ? null : Vr[0]
+         }
+ 
+         function FZ(rr, Wr) {
+           if (null === rr || null === rr.eventValue) return rr;
+           const {
+             gameCategory: or,
+             eventType: mr,
+             eventValue: xr
+           } = rr, Vr = null !== or && null !== mr && function(rr, Wr, or, mr) {
+ ... (6 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13835-L13838` → after: `L6199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6199) · [Before (L13835-L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13835-L13838)

```diff
-         ht ||= bt.includes("+")
-       }
-       return pt
-     }
+         const aZ = new Set(["playersPerEvent", "eventsPerGame", "eventValues", "heatmap", "eventFlow"]);
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13840-L13873` → after: `L6201-L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6201-L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6201-L6205) · [Before (L13840-L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13840-L13873)

```diff
-     function wh(tt) {
-       return "string" === typeof tt ? "" : {
-         ...tt,
-         str: ""
-       }
-     }
- 
-     function xh(tt, pt) {
-       const ht = Nh(tt),
-         Lt = Nh(pt);
-       if (null === ht || null === Lt || tt.length !== pt.length || ht.part !== Lt.part || ht.before !== Lt.before) return null;
-       if (!tt.every(((tt, Lt) => Lt === ht.part ? Zh()(wh(tt), wh(pt[Lt])) : Zh()(tt, pt[Lt])))) return null;
-       const Rt = Math.max(ht.decimals, Lt.decimals);
-       if (Rt > 20) return null;
-       const At = (ht.amount + Lt.amount).toFixed(Rt);
-       if (Number(At) > Number.MAX_SAFE_INTEGER) return null;
- ... (18 more removed lines; see GitHub link above)
+         function CZ(rr, Wr) {
+           var or;
+           const mr = or => Object.hasOwn(Wr, or) && (null === rr.eventType || Object.hasOwn(Wr[or], rr.eventType));
+           return null !== rr.gameCategory ? mr(rr.gameCategory) ? rr.gameCategory : null : null === rr.eventType ? null : mr(Sm) ? Sm : null !== (or = Object.keys(Wr).sort().find(mr)) && void 0 !== or ? or : null
+         }
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13875-L13877` → after: `L6207-L6216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6207-L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6207-L6216) · [Before (L13875-L13877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13875-L13877)

```diff
-       function Ut(pt) {
-         tt.current = tt.current.filter((tt => tt.id !== pt))
-       }
+         function AZ(rr, Wr) {
+           if (null !== rr.gameCategory) return rr;
+           const or = rr.eventType,
+             mr = (null !== Wr && void 0 !== Wr ? Wr : []).filter((rr => null !== or && rr.eventTypes.includes(or)));
+           return 1 === mr.length ? {
+             ...rr,
+             gameCategory: mr[0].gameCategory
+           } : null
+         }
+         const fZ = /[.!?](?=\s)|\n/g;
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13879-L13914` → after: `L6218-L6253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6218-L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6218-L6253) · [Before (L13879-L13914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13879-L13914)

```diff
-       function mt(ht, Lt, Rt, At, bt) {
-         if (bt && Hh(ht)) {
-           const pt = tt.current.filter((tt => tt.isMessage && Hh(tt.content)));
-           pt.length >= 6 && (clearTimeout(pt[0].removeTimeout), Ut(pt[0].id))
-         }
-         const Gt = (0, Fh.c)(),
-           et = setTimeout((() => {
-             Ut(Gt), pt()
-           }), At);
-         rt.gameBridge.send("recordFlyingMiddleText", {
-           content: ht,
-           XA: Lt,
-           angle: Rt,
-           sA: At
-         }), tt.current.push({
-           id: Gt,
- ... (20 more removed lines; see GitHub link above)
+         function wZ(rr, Wr) {
+           const or = /[.!?]\s*$/.test(rr);
+           return `${function(rr){let Wr=0;for(const or of rr.matchAll(fZ))Wr=or.index+or[0].length;return rr.slice(Wr)}(rr.trimEnd())} ${or?"":function(rr){const Wr=rr.search(/[.!?](?=\s|$)|\n/);return-1===Wr?rr:rr.slice(0,Wr)}(Wr)}`
+         }
+ 
+         function OZ(rr, Wr, or) {
+           let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
+           return (0, yV.g)(rr, new RegExp(`${Wr}(?![\\w-])${mr}`, or), (0, yV.j)("\\w-")).length > 0
+         }
+ 
+         function kZ(rr, Wr) {
+           const or = Wr.filter((Wr => function(rr, Wr) {
+             return OZ(rr, jV(Wr), "i")
+           }(rr, Wr)));
+           if (0 === or.length) return;
+           const mr = or.filter((Wr => function(rr, Wr) {
+ ... (20 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L13961-L14295` → after: `L6256-L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6256-L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6256-L6271) · [Before (L13961-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L13961-L14295)

```diff
-         for (; At.current.length > 4;) et()
-       })), (0, Gt.e)("forceFlyingMiddleMessage", (tt => {
-         let {
-           content: pt,
-           XA: ht,
-           angle: Lt,
-           sA: Rt
-         } = tt;
-         mt(pt, ht, Lt, Rt, !0)
-       })), (0, Rt.useEffect)((() => () => {
-         clearInterval(bt.current), bt.current = null;
-         for (const pt of tt.current) clearTimeout(pt.removeTimeout)
-       }), []), (0, nh.f)(tt.current.some((tt => tt.isMessage))), (0, kt.jsx)("div", {
-         className: "FlyingMiddleTextWrapper",
-         children: tt.current.map((tt => {
-           const {
- ... (319 more removed lines; see GitHub link above)
+         var cZ = or(4575);
+         const bZ = 1500,
+           GZ = 1e4,
+           tZ = 3e3,
+           eZ = "StudioOpenedStat",
+           IZ = ["wheel", "touchstart", "keydown", "pointerdown"];
+ 
+         function vZ(rr) {
+           let Wr = rr.getBoundingClientRect().top;
+           for (let or = rr.parentElement; null !== or; or = or.parentElement) Wr += or.scrollTop;
+           return Wr
+         }
+         const MZ = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14297-L14308` → after: `L6273-L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6273-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6273-L6296) · [Before (L14297-L14308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14297-L14308)

```diff
-         (0, tp.b)("localPlayerAliveSet", Vt), (0, Gt.e)(AL.v, (tt => {
-           "connected" === tt && !Wt.current && Pt.current && dt.current <= 0 && (vt.current = 0, St())
-         })), (0, Rt.useEffect)((() => {
-           const tt = rt.gameBridge.latest("localPlayerAlive");
-           tt === Wt.current ? (console.log("Updating respawn component from initial mount"), Et()) : Vt(tt)
-         }), []), (0, Rt.useEffect)((() => {
-           if (mt) return It.b.set({
-             deathScreenShown: !0
-           }), () => {
-             It.b.set({
-               deathScreenShown: !1
-             })
+ 
+         function JZ() {
+           let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           const [Wr, or] = (0, mr.useState)(null), [xr, Vr] = (0, mr.useState)(0), Zr = (0, mr.useRef)(0), dr = (0, mr.useCallback)((rr => {
+             or((Wr => (null === Wr || void 0 === Wr ? void 0 : Wr.id) === rr ? null : Wr))
+           }), []), Rr = (0, mr.useCallback)((rr => {
+             or(rr), window.clearTimeout(Zr.current), null !== rr && (Zr.current = window.setTimeout((() => {
+               dr(rr.id)
+             }), GZ))
+           }), [dr]);
+           (0, mr.useEffect)((() => () => {
+             window.clearTimeout(Zr.current)
+           }), []), (0, mr.useEffect)((() => {
+             window.clearTimeout(Zr.current), or(null)
+           }), [rr]);
+           const gr = (0, mr.useCallback)((() => {
+ ... (8 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14310-L14317` → after: `L6298-L6364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6298-L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6298-L6364) · [Before (L14310-L14317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14310-L14317)

```diff
-         }), [mt]), (0, Rt.useEffect)((() => {
-           if (mt) {
-             yt(!1);
-             const tt = setTimeout((() => {
-               yt(!0)
-             }), 600);
-             return () => {
-               clearTimeout(tt)
+         }
+ 
+         function qZ(rr, Wr, or) {
+           (0, mr.useEffect)((() => {
+             null !== rr && or(rr) && Wr(rr.id)
+           }))
+         }
+ 
+         function HZ(rr, Wr) {
+           const or = (0, mr.useRef)(null),
+             xr = (0, mr.useRef)(0);
+           return (0, mr.useEffect)((() => () => {
+             var rr;
+             null === (rr = or.current) || void 0 === rr || rr.call(or)
+           }), []), (0, mr.useCallback)((function(mr) {
+             var Vr;
+ ... (51 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14319-L14322` → after: `L6366-L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6366-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6366-L6370) · [Before (L14319-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14319-L14322)

```diff
-           }
-           return () => {}
-         }), [mt]);
-         (0, tp.b)("kill", (tt => {
+           }), [rr, Wr])
+         }
+ 
+         function uZ(rr) {
+           var Wr, or, xr, Vr;
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14324-L14326` → after: `L6372-L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6372-L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6372-L6378) · [Before (L14324-L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14324-L14326)

```diff
-             killer: pt,
-             victim: ht,
-             withItem: Lt
+             gameAnalyticsId: Zr,
+             picks: dr,
+             onPicksChange: Rr,
+             includesPlayersFromBeforeTracking: gr,
+             setIncludesPlayersFromBeforeTracking: Xr,
+             statRequest: nr,
+             onStatRequestApplied: Sr
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14328-L14549` → after: `L6380-L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6380-L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6380-L6421) · [Before (L14328-L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14328-L14549)

```diff
-           if (!ht.local) return;
-           const Rt = ((tt, pt) => {
-             if (tt.local) {
-               const tt = dL[pt];
-               return tt ? At(tt) : null
-             }
-             const ht = TL(tt, At);
-             return ht ? At("respawnPage:killedBy", {
-               name: ht
-             }) : null
-           })(pt, Lt);
-           Rt && qt({
-             text: Rt,
-             deathCount: Wt.current ? nt.current + 1 : nt.current
-           })
-         }));
- ... (206 more removed lines; see GitHub link above)
+           const {
+             t: Er
+           } = (0, Br.v)(), {
+             userContext: Ur,
+             isUserContextUpdating: zr
+           } = (0, Nr.d)(), [Dr, Kr] = (0, mr.useState)(!1), lr = Zm((() => vr.c.getGameEventValues(Ur, Zr)), [Zr], !zr, "Failed to load game event values"), Qr = Zm((() => vr.c.getGamePlayerEventValues(Ur, Zr)), [Zr], !zr, "Failed to load game player event values"), Fr = "loaded" … [truncated]
+             events: null !== (Wr = null === Fr || void 0 === Fr ? void 0 : Fr.eventValues) && void 0 !== Wr ? Wr : null,
+             picks: dr,
+             onPicksChange: Rr,
+             keepMissingPick: !1
+           }), fr = Yx(null !== (or = null === Fr || void 0 === Fr ? void 0 : Fr.eventValues) && void 0 !== or ? or : null, dr);
+           qZ(nr, Sr, (rr => {
+             if ("eventValues" !== rr.key || "loading" === lr.status) return !1;
+             const Wr = null === Fr ? null : function(rr, Wr) {
+               const or = CZ(rr, Wr);
+               if (null === or || null === rr.eventType) return null;
+ ... (26 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14552-L14619` → after: `L6442-L6449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6442-L6449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6442-L6449) · [Before (L14552-L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14552-L14619)

```diff
-           })
-         });
-         var Kp
-       }));
- 
-     function uL(tt) {
-       let {
-         children: pt
-       } = tt;
-       return (0, tp.h)("connectedGame", (tt => tt.replay)) ? null : (0, Rt.createElement)(Rt.Fragment, null, pt)
-     }
-     var PL = ht(37559),
-       gL = ht(4455),
-       FL = ht(40787),
-       nL = ht(40791),
-       vL = ht(3896),
- ... (52 more removed lines; see GitHub link above)
+           }
+           const br = null !== (xr = null === Cr || void 0 === Cr ? void 0 : Cr.eventValues[fr.gameCategory]) && void 0 !== xr ? xr : null,
+             Gr = null === br || void 0 === br || null === (Vr = br[fr.eventType]) || void 0 === Vr ? void 0 : Vr[fr.eventValue];
+           if (null === Cr || null === br || void 0 === Gr) {
+             let rr = hr(Er("No player has a latest value for this event yet."));
+             return "loading" === ar.status ? rr = cr : "error" === ar.status && (rr = hr(Er("studio:statsUnavailable"))), (0, wr.jsxs)("div", {
+               className: "StudioEventValues",
+               children: [kr, rr]
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14621-L14693` → after: `L6451-L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6451-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6451-L6455) · [Before (L14621-L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14621-L14693)

```diff
-           }), (0, kt.jsx)("tbody", {
-             children: Lt.map((tt => {
-               const pt = At.has(tt.key);
-               return (0, kt.jsxs)(Rt.Fragment, {
-                 children: [(0, kt.jsx)("tr", {
-                   className: "PostMatchAdvancedSection",
-                   children: (0, kt.jsx)("th", {
-                     colSpan: Gt.length + 1,
-                     children: (0, kt.jsxs)("button", {
-                       type: "button",
-                       className: "PostMatchAdvancedSectionToggle SmallTextBold",
-                       "aria-expanded": !pt,
-                       onClick: () => {
-                         const ht = new Set(At);
-                         pt ? ht.delete(tt.key) : ht.add(tt.key), Ut(ht)
-                       },
- ... (57 more removed lines; see GitHub link above)
+           }
+           let tr = Er(1 === Gr.summary.playerCount ? "studioEventValues:basisOnePlayer" : "studioEventValues:basis", {
+             values: nV(Gr.summary.count),
+             events: nV(Gr.eventCount),
+             players: nV(Gr.summary.playerCount)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14695-L14760` → after: `L6457-L6474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6457-L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6457-L6474) · [Before (L14695-L14760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14695-L14760)

```diff
-         return null !== et && mt.current.key !== et && (mt.current = {
-           key: et,
-           at: performance.now()
-         }), (0, Rt.useEffect)((() => {
-           null === et ? (0, jL.f)() : (0, jL.d)(et)
-         }), [et]), (0, xL.n)(Gt), (0, xL.c)(Gt), (0, kt.jsx)(Sh.c, {
-           showing: Gt,
-           globallyUniqueKey: "PostMatchScreen",
-           children: Gt && null !== pt && (0, kt.jsx)(zL, {
-             Km: pt,
-             arrivedAt: mt.current.at,
-             close: () => {
-               bt(pt.matchKey)
-             }
-           }, pt.matchKey)
-         })
- ... (50 more removed lines; see GitHub link above)
+           Dr && (tr = Er(1 === Gr.summary.playerCount ? "studioEventValues:basisPerPlayerOne" : "studioEventValues:basisPerPlayer", {
+             players: nV(Gr.summary.playerCount),
+             events: nV(Gr.eventCount)
+           }));
+           const er = SV(fr.eventType, fr.eventValue, Er("general:default"));
+           return (0, wr.jsxs)("div", {
+             className: "StudioEventValues",
+             children: [kr, (0, wr.jsx)(qV, {
+               byEventType: br,
+               percentiles: Cr.percentiles,
+               selection: fr,
+               onPick: Rr
+             }), (0, wr.jsx)("div", {
+               className: "StudioEventValuesBasis SmallTextLight",
+               children: tr
+             }), (0, wr.jsx)(uV, {
+ ... (2 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14762-L14767` → after: `L6476-L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6476-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6476-L6481) · [Before (L14762-L14767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14762-L14767)

```diff
-               className: "PostMatchHeaderSide",
-               children: [(0, kt.jsx)("div", {
-                 className: "PostMatchCountdown SmallTextBold",
-                 children: (0, kt.jsx)(aL, {
-                   seconds: Gt
-                 })
+               className: "StudioEventValuesCharts",
+               children: [(0, wr.jsx)(vV, {
+                 gameAnalyticsId: Zr,
+                 selection: fr,
+                 eventLabel: er,
+                 isPerPlayer: Dr
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14769-L14776` → after: `L6483-L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6483-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6483-L6493) · [Before (L14769-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14769-L14776)

```diff
-                 enabled: mt,
-                 close: Lt,
-                 advancedToggle: rt ? {
-                   open: Tt,
-                   toggle: () => {
-                     Ot(!Tt)
-                   }
-                 } : null
+                 stats: Gr,
+                 dayMs: Cr.dayMs,
+                 percentiles: Cr.percentiles,
+                 eventLabel: er,
+                 isPerPlayer: Dr
+               }), (0, wr.jsx)(bV, {
+                 stats: Gr,
+                 eventLabel: er,
+                 isPerPlayer: Dr,
+                 includesPlayersFromBeforeTracking: gr,
+                 setIncludesPlayersFromBeforeTracking: Xr
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14852-L14957` → after: `L6497-L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6497-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6497-L6551) · [Before (L14852-L14957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14852-L14957)

```diff
-         });
-         if (Rt.length < 2) return null
-       }
-       return null !== Lt && Rt.length > 2 && (0, FL.f)(pt.Km) ? (0, kt.jsxs)("span", {
-         children: [ht("postMatch:yourPlace", {
-           place: String((0, FL.i)(Lt)),
-           count: String(pt.rows.length)
-         }), !Lt.won && void 0 !== At && ` \xb7 ${ht("postMatch:playerWins",{name:At.name})}`]
-       }) : void 0 !== At ? (0, kt.jsx)("span", {
-         children: ht("postMatch:playerWins", {
-           name: At.name
-         })
-       }) : null
-     }
- 
-     function JL(tt) {
- ... (90 more removed lines; see GitHub link above)
+         }
+         const TZ = [oW.ccu, oW.plays, oW.sessionsPerPlayer, oW.avgSession, oW.dropoff];
+ 
+         function YZ(rr, Wr) {
+           const or = [Wr, ...TZ.filter((rr => rr !== Wr))],
+             mr = or[rr % or.length],
+             xr = Math.floor(rr / or.length);
+           if (0 === xr) return mr;
+           return function(rr, Wr, or) {
+             return `#${[1,3,5].map((mr=>{const xr=parseInt(rr.slice(mr,mr+2),16),Vr=parseInt(Wr.slice(mr,mr+2),16);return Math.round(xr+(Vr-xr)*or).toString(16).padStart(2,"0")})).join("")}`
+           }(mr, xr % 2 === 1 ? "#ffffff" : "#000000", Math.min(.2 * Math.ceil(xr / 2), .8))
+         }
+ 
+         function sZ(rr, Wr) {
+           const or = Wr("general:default");
+           return [ux(rr.gameCategory, Wr), ...[rr.eventType, rr.eventValue].map((rr => "" === rr ? or : rr))].join(" / ")
+ ... (39 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14961-L14969` → after: `L6555-L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6555-L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6555-L6581) · [Before (L14961-L14969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14961-L14969)

```diff
-           let {
-             Bt: Rt,
-             screenPos: At
-           } = ht;
-           const bt = tt.current;
-           null === (Lt = pt.current) || void 0 === Lt || Lt.cancel(), bt.classList.remove("HitmarkerCrit"), At ? (bt.style.left = `${At.x}%`, bt.style.top = `${At.y}%`) : (bt.style.left = "50%", bt.style.top = "50%"), bt.style.rotate = 16 * (Math.random() - .5) + "deg", Rt && bt. … [truncated]
-           const Ut = bt.animate(Rt ? LR : hR, Rt ? AR : RR);
-           pt.current = Ut, Ut.onfinish = () => {
-             bt.classList.remove("HitmarkerCrit")
+           if (rr.length <= 1) return null !== (Wr = rr[0]) && void 0 !== Wr ? Wr : null;
+           const or = {},
+             mr = [1 / 0, 1 / 0, 1 / 0],
+             xr = [-1 / 0, -1 / 0, -1 / 0];
+           let Vr = 0,
+             Zr = 0;
+           for (const Rr of rr) {
+             for (const [rr, Wr] of Object.entries(Rr.frequencies)) {
+               const mr = or[Number(rr)] ??= {};
+               for (const [rr, or] of Object.entries(Wr)) {
+                 const Wr = mr[Number(rr)] ??= {};
+                 for (const [rr, mr] of Object.entries(or)) {
+                   var dr;
+                   const or = (null !== (dr = Wr[Number(rr)]) && void 0 !== dr ? dr : 0) + mr;
+                   Wr[Number(rr)] = or, Zr = Math.max(Zr, or)
+                 }
+ ... (11 more added lines; see GitHub link above)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L14972-L15105` → after: `L6584-L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6584-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6584-L6590) · [Before (L14972-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L14972-L15105)

```diff
-         return (0, Gt.e)("localGunHitmarker", (tt => {
-           let {
-             Bt: pt
-           } = tt;
-           ht({
-             Bt: pt
-           })
-         })), (0, Gt.e)("yourAttackHit", (tt => {
-           let {
-             Bt: pt,
-             screenPos: Lt
-           } = tt;
-           ht({
-             Bt: pt,
-             screenPos: It.b.get("isTouchScreen") ? Lt : void 0
-           })
- ... (118 more removed lines; see GitHub link above)
+ 
+         function Vd(rr) {
+           return {
+             minX: rr.min[0],
+             maxX: rr.max[0],
+             minZ: rr.min[2],
+             maxZ: rr.max[2]
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15108-L15403` → after: `L6593-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6593-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6593-L6599) · [Before (L15108-L15403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15108-L15403)

```diff
-       }), []);
-       const Lt = (0, fR.j)();
-       return (0, kt.jsx)("div", {
-         className: "Killfeed",
-         children: pt.current.map((tt => {
-           var pt, ht, Rt;
-           let {
-             kill: At,
-             arrivedAt: Ut,
-             deadName: Gt,
-             killerName: et,
-             withItem: mt,
-             wasHeadshot: Tt,
-             killstreak: Ot,
-             killstreakLabel: rt,
-             isLocal: ft,
- ... (280 more removed lines; see GitHub link above)
+ 
+         function Zd(rr, Wr) {
+           return {
+             minX: Math.min(rr.minX, Wr.minX),
+             maxX: Math.max(rr.maxX, Wr.maxX),
+             minZ: Math.min(rr.minZ, Wr.minZ),
+             maxZ: Math.max(rr.maxZ, Wr.maxZ)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15405-L15487` → after: `L6601-L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6601-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6601-L6611) · [Before (L15405-L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15405-L15487)

```diff
-         })
-       })
-     }
-     var vR = ht(37614),
-       ZR = ht(4066);
-     const yR = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];
- 
-     function NR(tt) {
-       const pt = document.documentElement;
-       return {
-         classes: ip.I.map(sp.F).filter((tt => pt.classList.contains(tt))),
-         gone: [...tt.querySelectorAll(`.TopRightTrayToggle.${ZR.i}`)]
-       }
-     }
- 
-     function wR(tt) {
- ... (67 more removed lines; see GitHub link above)
+         }
+ 
+         function dd(rr, Wr) {
+           const or = {};
+           for (const [mr, xr] of Object.entries(rr.values)) {
+             const rr = Number(mr);
+             if (rr < Wr.minX || rr > Wr.maxX) continue;
+             const Vr = {};
+             for (const [or, mr] of Object.entries(xr)) {
+               const rr = Number(or);
+               rr >= Wr.minZ && rr <= Wr.maxZ && (Vr[rr] = mr)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15489-L15503` → after: `L6613-L6617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6613-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6613-L6617) · [Before (L15489-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15489-L15503)

```diff
-           },
-           At = () => Lt.querySelector(".TopRightIconsContainer"),
-           bt = At();
-         let Ut;
-         if (bt) Ut = Rt(bt);
-         else {
-           const tt = new MutationObserver((() => {
-             const pt = At();
-             pt && (tt.disconnect(), Ut = Rt(pt))
-           }));
-           tt.observe(Lt, {
-             childList: !0,
-             subtree: !0
-           }), Ut = () => {
-             tt.disconnect()
+             or[rr] = Vr
+           }
+           return {
+             ...Wr,
+             values: or
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15506-L15538` → after: `L6620-L6634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6620-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6620-L6634) · [Before (L15506-L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15506-L15538)

```diff
-         return () => {
-           Ut(), ht.style.removeProperty("--InGameHeaderMaxWidth")
-         }
-       }), [pt, tt])
-     }
-     var VR = ht(3003),
-       cR = ht(6017),
-       zR = ht(1982),
-       aR = ht(1823),
-       ER = ht(1994),
-       SR = ht(2002),
-       JR = ht(1348),
-       tA = ht(2854),
-       pA = ht(1640);
-     const hA = 2e4,
-       LA = 6e5,
- ... (17 more removed lines; see GitHub link above)
+ 
+         function Rd(rr, Wr) {
+           const or = {};
+           let mr = 0,
+             xr = 0;
+           const Vr = (rr, or) => rr >= Wr.min[or] && rr <= Wr.max[or];
+           for (const [Zr, dr] of Object.entries(rr.frequencies)) {
+             const rr = Number(Zr);
+             if (!Vr(rr, 0)) continue;
+             const Wr = or[rr] = {};
+             for (const [or, Zr] of Object.entries(dr)) {
+               const rr = Number(or);
+               if (!Vr(rr, 1)) continue;
+               const dr = Wr[rr] = {};
+               for (const [Wr, or] of Object.entries(Zr)) Vr(Number(Wr), 2) && (dr[Number(Wr)] = or, mr += or, xr = Math.max(xr, or))
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15699-L15811` → after: `L6637-L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6637-L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6637-L6641) · [Before (L15699-L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15699-L15811)

```diff
-         })), (0, kt.jsx)("div", {
-           className: "EffectInfoDuration SmallTextLight",
-           children: (0, mL.jb)(At)
-         })
-       })),
-       IA = (0, Rt.memo)((function() {
-         const tt = (0, tp.i)("localEffects");
-         return (0, kt.jsxs)("div", {
-           className: "EffectInfosWrapper",
-           children: [Object.entries(tt).map((tt => {
-             let [pt, {
-               icon: ht,
-               displayName: Lt,
-               durationMs: Rt,
-               endsAtMs: At,
-               level: Ut
- ... (97 more removed lines; see GitHub link above)
+           return {
+             ...rr,
+             frequencies: or,
+             totalCount: mr,
+             maxCount: xr
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15827-L15828` → after: `L6645-L6646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6645-L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6645-L6646) · [Before (L15827-L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15827-L15828)

```diff
-         function ft() {
-           pt = 0, At = performance.now(), clearInterval(Tt), Tt = setInterval(mt, MA.d)
+         function gd(rr, Wr) {
+           return Wr > 0 ? Math.min(1, rr / Wr) : 1
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15831-L15851` → after: `L6649-L6658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6649-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6649-L6658) · [Before (L15831-L15851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15831-L15851)

```diff
-         function Kt() {
-           const tt = et;
-           et = !document.hidden, !tt && et && ft()
-         }
-         document.addEventListener("visibilitychange", Kt);
-         const it = (0, Ot.o)(AL.v, (tt => {
-           const pt = kt;
-           kt = (0, AL.y)(tt), pt && !kt && ft()
-         }));
-         return () => {
-           Rt(), document.removeEventListener("visibilitychange", Kt), it(), clearInterval(Tt)
-         }
-       }))), [Gt]), (0, CA.c)((() => {
-         var tt;
-         if (ht) {
-           const tt = document.createTextNode("");
- ... (5 more removed lines; see GitHub link above)
+         function Xd(rr, Wr, or) {
+           const mr = {};
+           for (const [Zr, dr] of Object.entries(rr.values)) {
+             const rr = Number(Zr),
+               Rr = {};
+             for (const [mr, Zr] of Object.entries(dr)) {
+               var xr, Vr;
+               const dr = Number(mr),
+                 gr = null !== (xr = null === (Vr = Wr.values[rr]) || void 0 === Vr ? void 0 : Vr[dr]) && void 0 !== xr ? xr : 0;
+               (gr <= 0 || !or(gr)) && (Rr[dr] = Zr)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15853-L15855` → after: `L6660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6660) · [Before (L15853-L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15853-L15855)

```diff
-           }(tt);
-           return Ut.current = pt, null !== bt.current && pt(bt.current), () => {
-             tt.remove(), Ut.current = null
+             mr[rr] = Rr
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15857-L15956` → after: `L6662-L6664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6662-L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6662-L6664) · [Before (L15857-L15956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15857-L15956)

```diff
-         }
-         if (!pt || Ut.current) return;
-         const Rt = Lt.current,
-           Gt = window.getComputedStyle(Rt.parentElement),
-           et = null !== (tt = window.devicePixelRatio) && void 0 !== tt ? tt : 1,
-           kt = parseFloat(Gt.fontSize) * et,
-           mt = Math.round(3 * kt),
-           Tt = Math.round(kt),
-           Ot = sA(Rt, Gt, mt, Tt, kt);
-         if (!Ot) return;
-         const {
-           ctx: rt,
-           reset: ft
-         } = Ot, Kt = tt => {
-           ft(), rt.fillText(tt.toString(), Rt.width / 2, Rt.height / 2)
-         };
- ... (84 more removed lines; see GitHub link above)
+           return {
+             ...rr,
+             values: mr
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L15958-L16060` → after: `L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6666) · [Before (L15958-L16060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L15958-L16060)

```diff
-         }));
-         return () => {
-           Mt(), Rt.removeEventListener("contextrestored", Bt)
-         }
-       }), [pt, ht, Lt]), (0, kt.jsx)("div", {
-         className: "CoordinateUI",
-         children: (0, kt.jsx)("canvas", {
-           ref: At,
-           className: "CoordinateCanvas",
-           width: 16 * XA(Lt),
-           height: 16
-         })
-       })
-     }
-     const PA = (0, Rt.memo)((function() {
-         const tt = (0, Rt.useCallback)((() => {
- ... (87 more removed lines; see GitHub link above)
+         }
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16062-L16081` → after: `L6668-L6686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6668-L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6668-L6686) · [Before (L16062-L16081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16062-L16081)

```diff
-       function Bt() {
-         if (null !== Kt.current) return;
-         if (0 === Ot.current.length) return;
-         const {
-           width: tt,
-           level: pt
-         } = Ot.current.shift();
-         let ht;
-         if (pt !== ft.current.level && pt > ft.current.level !== tt > ft.current.width) {
-           const Lt = pt > ft.current.level;
-           ht = Lt ? tt : 100 - tt, Tt.current.style.transition = "none", Tt.current.style.width = Lt ? "0%" : "100%", Tt.current.offsetWidth
-         } else ht = Math.abs(tt - ft.current.width);
-         const Lt = 100 * ht / 20;
-         Tt.current.style.transition = `width ${Lt}ms linear`, Gt(tt), ft.current = {
-           width: tt,
-           level: pt
- ... (4 more removed lines; see GitHub link above)
+         function nd(rr) {
+           let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "positions";
+           if (rr.max <= 0) return [];
+           if ("positions" !== Wr) return [{
+             count: 0,
+             position: 0
+           }, {
+             count: (or = rr.max / 4, or >= 10 ? Math.round(or) : Number(or.toPrecision(2))),
+             position: .5
+           }, {
+             count: "perPosition" === Wr ? Number(rr.max.toPrecision(2)) : rr.max,
+             position: 1
+           }];
+           var or;
+           return [...new Set([1, Math.max(1, Math.round(rr.max / 4)), rr.max])].map((Wr => ({
+             count: Wr,
+ ... (3 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16083-L16463` → after: `L6688-L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6688-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6688-L6694) · [Before (L16083-L16463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16083-L16463)

```diff
-       function Dt() {
-         clearTimeout(Kt.current), Kt.current = null, Ot.current = []
-       }
-       Yt.current = It, (0, Rt.useEffect)((() => (0, UR.n)((() => {
-         ot();
-         const tt = rt.gameBridge.latest("aura");
-         null !== tt && Yt.current(tt)
-       }))), []);
-       const Mt = (0, xA.f)(At, ht),
-         Ct = null !== Mt;
-       return (0, Rt.useLayoutEffect)((() => {
-         if (Dt(), !Ct) return;
-         const tt = (0, xA.d)(At, ht, pt);
-         ft.current = {
-           width: tt,
-           level: Mt
- ... (365 more removed lines; see GitHub link above)
+         function Sd(rr) {
+           let {
+             chip: Wr,
+             onPick: or,
+             buttonRef: mr
+           } = rr;
+           return (0, wr.jsxs)(pr.cb, {
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16465-L16499` → after: `L6696-L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6696-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6696-L6698) · [Before (L16465-L16499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16465-L16499)

```diff
-             className: "MiddleTextTop",
-             text: tt
-           })
-         }) : null
-       })),
-       Yb = (0, Rt.memo)((function() {
-         const tt = (0, Qt.c)();
-         return (0, kt.jsx)(kt.Fragment, {
-           children: tt.map(((tt, pt) => (0, kt.jsx)(Ib, {
-             className: "HeaderChip",
-             text: tt
-           }, pt)))
-         })
-       }));
-     var Bb = ht(6525);
-     const Db = (0, Rt.memo)((function() {
- ... (19 more removed lines; see GitHub link above)
+             className: "StudioHeatmapChip",
+             active: Wr.isPicked,
+             pressed: Wr.isPicked,
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16501-L16510` → after: `L6700-L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6700-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6700-L6709) · [Before (L16501-L16510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16501-L16510)

```diff
-               Lt.current || (Lt.current = !0, (0, Bb.f)(bt).then((tt => {
-                 null !== tt && void 0 !== tt && tt.selectedPolicyId && (rt.gameBridge.send("reportLobbyOrGame", {
-                   target: At,
-                   policy: tt.selectedPolicyId,
-                   details: tt.pk
-                 }), ht(!0))
-               })).finally((() => {
-                 Lt.current = !1
-               })))
-             }
+               or(Wr.selection)
+             },
+             children: [(0, wr.jsx)("span", {
+               className: "StudioHeatmapChipName",
+               title: Wr.label,
+               children: Wr.label
+             }), null !== Wr.count && (0, wr.jsx)("span", {
+               className: "StudioHeatmapChipCount",
+               children: (0, Rr.D)(Wr.count)
+             })]
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16512-L16592` → after: `L6711-L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6711-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6711-L6718) · [Before (L16512-L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16512-L16592)

```diff
-         })
-       })
-     }));
-     var Mb = ht(11412),
-       Cb = ht(3748),
-       jb = ht(40647),
-       lb = ht(11436);
-     ht(40625);
-     const Xb = Object.entries(Cb.h);
- 
-     function sb() {
-       const [tt, pt] = (0, Rt.useState)(null), ht = (0, lb.i)("chat effect", (tt => {
-         const ht = (0, lb.e)(Object.values(jb.d), 3e4, {
-           lowPriority: !0
-         });
-         tt.whenShown((() => {
- ... (65 more removed lines; see GitHub link above)
+         }
+ 
+         function Ed(rr) {
+           let {
+             eventTypes: Wr,
+             selection: or,
+             onPick: xr
+           } = rr;
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16594-L16603` → after: `L6720-L6731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6720-L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6720-L6731) · [Before (L16594-L16603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16594-L16603)

```diff
-             files: Lt
-           } = pt, Rt = () => Lt.replayKey() === ht, At = (tt, pt) => {
-             Rt() && Lt.markSaved(tt, pt)
-           };
-           let bt = null;
-           if (pt.pickerSupported()) {
-             try {
-               if (bt = await pt.chooseFile(tt ? null : Lt.fileHandle()), null === bt) return "pA"
-             } catch (Gt) {
-               pt.onFallback(Gt)
+             t: Vr
+           } = (0, Br.v)(), Zr = (0, mr.useRef)(null), {
+             chips: dr,
+             moreTypes: gr
+           } = function(rr, Wr) {
+             let or = rr,
+               mr = [];
+             if (rr.length > Wd) {
+               const xr = rr.slice(0, Wd - 1),
+                 Vr = rr.slice(Wd - 1),
+                 Zr = Vr.find((rr => rr.eventType === (null === Wr || void 0 === Wr ? void 0 : Wr.eventType)));
+               or = void 0 === Zr ? xr : [...xr, Zr], mr = Vr.filter((rr => rr !== Zr))
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16605-L16721` → after: `L6733-L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6733-L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6733-L6804) · [Before (L16605-L16721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16605-L16721)

```diff
-             if (!Rt()) throw new Error(gb.b.saveClosed.text)
-           }
-           const Ut = await Lt.encode();
-           if (null === Ut) {
-             if (null !== bt) throw new Error(gb.b.saveClosed.text);
-             return "none"
-           }
-           if (null !== bt) try {
-             return await pt.write(bt, Ut), At(bt), "written"
-           } catch (Gt) {
-             pt.onFallback(Gt)
-           }
-           return At(null, pt.download(Ut)), "downloaded"
-         }(tt, pt, At)
-       } finally {
-         Fb = !1
- ... (101 more removed lines; see GitHub link above)
+             return {
+               chips: or.map((rr => ({
+                 selection: {
+                   eventType: rr.eventType,
+                   eventValue: null
+                 },
+                 label: rr.name,
+                 count: rr.count,
+                 isPicked: rr.eventType === (null === Wr || void 0 === Wr ? void 0 : Wr.eventType)
+               }))),
+               moreTypes: mr
+             }
+           }(Wr, or);
+           return (0, wr.jsxs)("div", {
+             className: "StudioHeatmapTypeChips",
+             role: "group",
+ ... (56 more added lines; see GitHub link above)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16723-L16777` → after: `L6806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6806) · [Before (L16723-L16777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16723-L16777)

```diff
-     function bU(tt, pt, ht, Lt, Rt) {
-       return {
-         x: (0, Jb.s)(tt, ht, Rt),
-         y: (0, Jb.s)(pt, Lt, Rt)
-       }
-     }
-     const UU = (0, Rt.memo)((function(tt) {
-       let {
-         value: pt,
-         onChange: ht
-       } = tt;
-       const Lt = (0, Rt.useRef)(null),
-         At = (0, Rt.useRef)(null),
-         [bt, Ut] = (0, Rt.useState)(null),
-         Gt = (0, Rt.useCallback)((() => {
-           const tt = Lt.current;
- ... (39 more removed lines; see GitHub link above)
+         function Bd(rr) {
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L16779-L17062` → after: `L6808-L6818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6808-L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6808-L6818) · [Before (L16779-L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L16779-L17062)

```diff
-             x: bt,
-             y: Gt
-           } = AU(tt.clientX, tt.clientY, Rt);
-           bt = mL.d.clamp(bt, 0, 1), Gt = mL.d.clamp(Gt, 0, 1);
-           const [kt, mt, Tt, Ot] = pt.map((tt => mL.d.clamp(tt, 0, 1))), rt = Math.hypot(bt - kt, Gt - mt), ft = Math.hypot(bt - Tt, Gt - Ot), Kt = rt <= ft ? "p1" : "p2";
-           ("p1" === Kt ? rt : ft) > .12 || (At.current = Kt, Ut(Kt), ht.setPointerCapture(tt.pointerId), et(tt.clientX, tt.clientY))
-         }), [et, pt]),
-         Tt = (0, Rt.useCallback)((tt => {
-           At.current && et(tt.clientX, tt.clientY)
-         }), [et]),
-         Ot = (0, Rt.useCallback)((tt => {
-           At.current = null, Ut(null), tt.currentTarget.hasPointerCapture(tt.pointerId) && tt.currentTarget.releasePointerCapture(tt.pointerId)
-         }), []);
-       return (0, kt.jsxs)("div", {
-         className: "CubicBezierEasingEditor",
-         children: [(0, kt.jsx)("canvas", {
- ... (268 more removed lines; see GitHub link above)
+             eventType: Wr,
+             selection: or,
+             onPick: mr
+           } = rr;
+           const {
+             t: xr
+           } = (0, Br.v)(), Vr = function(rr, Wr, or) {
+             return 0 === rr.values.length ? [] : [{
+               selection: {
+                 eventType: rr.eventType,
+                 eventValue: null
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17064-L17070` → after: `L6820-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6820-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6820-L6826) · [Before (L17064-L17070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17064-L17070)

```diff
-               children: (0, kt.jsx)("span", {
-                 children: " Delete all keyframes "
-               })
-             }), Ut && (0, kt.jsx)(hL.S, {
-               className: "ReplayViewerActionButton Quiet",
-               onClick: () => {
-                 rt()
+               label: or,
+               count: null,
+               isPicked: null === Wr.eventValue
+             }, ...rr.values.map((or => ({
+               selection: {
+                 eventType: rr.eventType,
+                 eventValue: or.eventValue
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17072-L17073` → after: `L6828-L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6828-L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6828-L6882) · [Before (L17072-L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17072-L17073)

```diff
-               children: (0, kt.jsx)("span", {
-                 children: " Clear range "
+               label: or.label,
+               count: or.count,
+               isPicked: or.eventValue === Wr.eventValue
+             })))]
+           }(Wr, or, xr("All"));
+           return 0 === Vr.length ? null : (0, wr.jsxs)("div", {
+             className: "StudioHeatmapValueChips",
+             role: "group",
+             "aria-label": xr("studio:heatmapValuesOf", {
+               event: Wr.eventType
+             }),
+             children: [(0, wr.jsx)("span", {
+               className: "StudioHeatmapValueChipsType SmallTextLight",
+               children: Wr.eventType
+             }), Vr.map((rr => (0, wr.jsx)(Sd, {
+               chip: rr,
+ ... (39 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17077-L17133` → after: `L6886-L6933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6886-L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6886-L6933) · [Before (L17077-L17133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17077-L17133)

```diff
-         })
-       }));
-     var iU = ht(4587);
- 
-     function qU(tt) {
-       tt.stopPropagation()
-     }
- 
-     function oU(tt) {
-       let {
-         cluster: pt,
-         Ri: ht,
-         onSeek: Lt
-       } = tt;
-       const [Rt] = pt.markers, At = pt.markers.length, bt = pt.markers.every((tt => tt.tone === Rt.tone));
-       return (0, kt.jsx)(gt.d, {
- ... (41 more removed lines; see GitHub link above)
+         }
+         or(8652);
+         var Ud = or(5164);
+         const zd = .002;
+         const Dd = 48,
+           pd = 4096,
+           Kd = 16e6,
+           Ld = .25,
+           ld = 8,
+           Qd = [.5, .25, .125, 0],
+           Fd = 1.5,
+           Cd = 70,
+           Ad = 14,
+           fd = 18,
+           wd = 44;
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17135-L17251` → after: `L6935-L6958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6935-L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6935-L6958) · [Before (L17135-L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17135-L17251)

```diff
-         (0, Rt.useEffect)((() => {
-           const tt = Ut.current,
-             pt = () => {
-               et({
-                 track: tt.clientWidth,
-                 marker: parseFloat(getComputedStyle(tt).getPropertyValue("--replay-moment-spacing")) || 0
-               })
-             },
-             ht = new ResizeObserver(pt);
-           ht.observe(tt), window.addEventListener("resize", pt);
-           const Lt = window.matchMedia("(pointer: coarse)");
-           return Lt.addEventListener("change", pt), () => {
-             ht.disconnect(), window.removeEventListener("resize", pt), Lt.removeEventListener("change", pt)
-           }
-         }), []);
-         const mt = (0, Rt.useMemo)((() => Gt.track > 0 ? function(tt, pt, ht, Lt, Rt) {
- ... (101 more removed lines; see GitHub link above)
+           Cr.maxX === Vr.maxX && Cr.minZ === Vr.minZ || (Ar({
+             maxX: Vr.maxX,
+             minZ: Vr.minZ
+           }), null !== Fr && ar({
+             ...Fr,
+             x: Fr.x + (Cr.maxX - Vr.maxX) * Fr.scale,
+             y: Fr.y + (Vr.minZ - Cr.minZ) * Fr.scale
+           }));
+           const [fr, Or] = (0, mr.useState)(null), kr = Ur || zr, [hr, cr] = (0, mr.useState)(null), br = (0, mr.useRef)(null), Gr = (0, mr.useMemo)((() => function(rr, Wr) {
+             const or = {
+               region: rr,
+               blocksPerPixel: Id(rr)
+             };
+             if (1 === or.blocksPerPixel) return {
+               whole: or,
+               fitted: null
+ ... (8 more added lines; see GitHub link above)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17253-L17273` → after: `L6960-L6992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6960-L6992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6960-L6992) · [Before (L17253-L17273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17253-L17273)

```diff
-           }({
-             maxTick: Lt,
-             zoomLevel: Bt,
-             centerTick: Ft
-           })), [Lt, Bt, Ft]);
-         (0, Rt.useEffect)((() => {
-           if (null !== Pt || null !== dt.current || null !== Wt.current || null !== ut.current) return;
-           if (jt.current) return void(jt.current = !1);
-           if (lt.current) return void(lt.current = !1);
-           const tt = Xt.current !== Bt;
-           Xt.current = Bt, tt && nt(At)
-         }), [Bt, At, Pt]);
-         const Jt = (0, Rt.useCallback)((tt => {
-             let pt = wb(tt, Lt);
-             return et && (pt = Math.max(et.inTick, Math.min(pt, et.outTick))), pt
-           }), [Lt, et]),
- ... (5 more removed lines; see GitHub link above)
+           }(Vr, dr)), [Vr, dr]), tr = (0, mr.useMemo)((() => {
+             if (null === nr) return null;
+             return {
+               grid: Xd(nr, xr, (rr => (0, rd.w)(rr, gr, Xr) > 0)),
+               scale: (0, rd.A)((0, rd.f)(nr))
+             }
+           }), [nr, xr, gr, Xr]), er = bd(Vr, dr, Qr, kr), Ir = null !== Fr && void 0 !== Fr ? Fr : er, vr = 0 === Qr.width || 0 === Qr.height ? null : function(rr, Wr) {
+             const or = {
+               minX: Math.max(rr.minX, Wr.minX),
+               maxX: Math.min(rr.maxX, Wr.maxX),
+               minZ: Math.max(rr.minZ, Wr.minZ),
+               maxZ: Math.min(rr.maxZ, Wr.maxZ)
+             };
+             return or.minX > or.maxX || or.minZ > or.maxZ ? null : or
+           }(function(rr, Wr, or) {
+             return {
+ ... (17 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17275-L17277` → after: `L6994-L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6994-L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6994-L6995) · [Before (L17275-L17277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17275-L17277)

```diff
-                 Pm: Math.max(0, tt - 3 * pt),
-                 clearMark: Rt && At,
-                 pastMark: Rt && !At
+                 region: mr,
+                 blocksPerPixel: or
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17279-L17326` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6997) · [Before (L17279-L17326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17279-L17326)

```diff
-             }(tt, Ut, et, null !== (pt = null === mt || void 0 === mt ? void 0 : mt.gameMark) && void 0 !== pt ? pt : null);
-             ht.clearMark && Yt(), ht.pastMark ? (Ot(), Tt(ht.Pm, {
-               ignorePlaybackMark: !0
-             })) : Tt(ht.Pm)
-           }), [null === mt || void 0 === mt ? void 0 : mt.gameMark, Yt, Ot, Tt, et, Ut]),
-           pp = (0, Rt.useCallback)(((tt, pt) => {
-             const ht = Jt(tt);
-             Tt(ht), pt && nt(ht)
-           }), [Jt, Tt]),
-           hp = (0, Rt.useCallback)(((tt, pt) => {
-             const ht = Jt(tt);
-             gt(ht), rt(ht), pp(ht, pt)
-           }), [Jt, pp, rt]),
-           Lp = (0, Rt.useCallback)((() => {
-             gt((tt => (null !== tt && nt(tt), null))), rt(null)
-           }), [rt]),
- ... (32 more removed lines; see GitHub link above)
+             }(vr, Vr, rr), cr(Mr))
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17328-L17411` → after: `L6999-L7023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6999-L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L6999-L7023) · [Before (L17328-L17411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17328-L17411)

```diff
-         }), [Rp, Ht]);
-         const kp = (0, Rt.useCallback)(((tt, pt) => {
-             Rp(), Ot(), Tt(tt, {
-               ignorePlaybackMark: !0
-             }), Nt({
-               Pm: tt,
-               rect: pt.getBoundingClientRect()
-             })
-           }), [Rp, Ot, Tt]),
-           mp = (0, Rt.useCallback)(((tt, pt) => ht => {
-             0 === ht.button && (ht.stopPropagation(), Nt(null), Rp(), Ot(), st.current = {
-               fromTick: tt,
-               startX: ht.clientX,
-               startY: ht.clientY,
-               didDrag: !1,
-               track: pt
- ... (68 more removed lines; see GitHub link above)
+           var Jr;
+           const qr = (0, mr.useMemo)((() => {
+               if (null === Mr) return null;
+               let rr = br.current;
+               null !== rr && rr.grid === xr && rr.backdrop === nr && rr.scale === gr && rr.fullyOpaqueFrom === Xr || (rr = {
+                 grid: xr,
+                 backdrop: nr,
+                 scale: gr,
+                 fullyOpaqueFrom: Xr,
+                 images: new Map
+               }, br.current = rr);
+               const Wr = vd(Mr),
+                 or = rr.images.get(Wr);
+               if (void 0 !== or) return or;
+               const mr = new Set([hr, Gr.fitted, Gr.whole, Mr].flatMap((rr => null === rr ? [] : [vd(rr)])));
+               for (const xr of rr.images.keys()) mr.has(xr) || rr.images.delete(xr);
+ ... (9 more added lines; see GitHub link above)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17413-L17600` → after: `L7025-L7061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7025-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7025-L7061) · [Before (L17413-L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17413-L17600)

```diff
-             xt(At);
-             const bt = Mt.current;
-             if (!bt) return;
-             const Ut = bt.getBoundingClientRect(),
-               Gt = xb(Lt, Et, St) / 100,
-               et = xb(Rt, Et, St) / 100,
-               kt = Ut.left + Gt * Ut.width,
-               mt = Ut.left + et * Ut.width;
-             Vt({
-               ...At,
-               rect: new DOMRect(kt, Ut.top, Math.max(mt - kt, 1), Ut.height)
-             })
-           }), [Rp, pp, Ap, St, Et]),
-           ip = (0, Rt.useCallback)((tt => pt => {
-             if (0 !== pt.button) return;
-             pt.stopPropagation(), Nt(null), Rp(), Ot(), Wt.current = {
- ... (172 more removed lines; see GitHub link above)
+               return rr.images.set(Wr, Vr), Vr
+             }), [Mr, hr, Gr, xr, nr, tr, gr, Xr]),
+             Hr = .5 * Math.min(er.scale, bd(Vr, Vr, Qr, kr).scale),
+             ur = Math.max(er.scale, Dd),
+             {
+               isDragging: Tr,
+               pointerHandlers: Yr
+             } = function(rr, Wr) {
+               const or = (0, mr.useRef)(Wr);
+               or.current = Wr;
+               const xr = (0, mr.useRef)(new Map),
+                 [Vr, Zr] = (0, mr.useState)(!1),
+                 dr = null !== Wr.onDrag || null !== Wr.onZoom;
+               (0, mr.useEffect)((() => {
+                 const Wr = rr.current;
+                 if (!Wr) return;
+ ... (21 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17602-L17605` → after: `L7063-L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7063-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7063-L7071) · [Before (L17602-L17605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17602-L17605)

```diff
-                 }), (0, kt.jsx)("div", {
-                   className: "ReplayTimelineMarkMarker In Overview",
-                   style: {
-                     left: `${cp}%`
+                 },
+                 gr = rr => {
+                   xr.current.delete(rr.pointerId), Zr(xr.current.size > 0)
+                 };
+               return {
+                 isDragging: Vr,
+                 pointerHandlers: {
+                   onPointerDown: rr => {
+                     dr && (rr.currentTarget.setPointerCapture(rr.pointerId), xr.current.set(rr.pointerId, Rr(rr)), Zr(!0), Wr.onHover(null))
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17607-L17611` → after: `L7073-L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7073-L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7073-L7091) · [Before (L17607-L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17607-L17611)

```diff
-                   "aria-hidden": !0
-                 }), (0, kt.jsx)("div", {
-                   className: "ReplayTimelineMarkMarker Out Overview",
-                   style: {
-                     left: `${zp}%`
+                   onPointerMove: rr => {
+                     const or = Rr(rr),
+                       mr = xr.current,
+                       Vr = mr.get(rr.pointerId);
+                     if (void 0 !== Vr) {
+                       var Zr;
+                       if (1 === mr.size) null === (Zr = Wr.onDrag) || void 0 === Zr || Zr.call(Wr, or.x - Vr.x, or.y - Vr.y);
+                       else if (2 === mr.size && null !== Wr.onZoom) {
+                         const xr = Array.from(mr.entries()).find((Wr => {
+                           let [or] = Wr;
+                           return or !== rr.pointerId
+                         }));
+                         if (void 0 !== xr) {
+                           const [, rr] = xr, mr = Math.hypot(Vr.x - rr.x, Vr.y - rr.y), Zr = Math.hypot(or.x - rr.x, or.y - rr.y);
+                           mr > 0 && Wr.onZoom(Zr / mr, rr)
+                         }
+ ... (3 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17613-L17670` → after: `L7093-L7096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7093-L7096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7093-L7096) · [Before (L17613-L17670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17613-L17670)

```diff
-                   "aria-hidden": !0
-                 })]
-               }), Up.map((tt => Rh(tt, "overview", Ah(tt)))), (0, kt.jsx)("div", {
-                 className: "ReplayTimelineViewport",
-                 style: {
-                   left: `${sp}%`,
-                   width: `${Math.max(dp-sp,.5)}%`
-                 }
-               }), (0, kt.jsx)("button", {
-                 type: "button",
-                 className: bt()("ReplayTimelinePlayhead Overview", {
-                   Scrubbing: null !== Pt
-                 }),
-                 style: {
-                   left: `${Xp}%`
-                 },
- ... (42 more removed lines; see GitHub link above)
+                   onPointerUp: gr,
+                   onPointerCancel: gr,
+                   onPointerLeave: () => {
+                     Wr.onHover(null)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17679-L17709` → after: `L7099-L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7099-L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7099-L7216) · [Before (L17679-L17709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17679-L17709)

```diff
-               }), Hp && (0, kt.jsx)("div", {
-                 className: "ReplayTimelineMarkMarker In Detail",
-                 style: {
-                   left: `${wp}%`
-                 },
-                 "aria-label": `Play range start at tick ${Pp}`
-               }), Vp && (0, kt.jsx)("div", {
-                 className: "ReplayTimelineMarkMarker Out Detail",
-                 style: {
-                   left: `${xp}%`
-                 },
-                 "aria-label": `Play range end at tick ${gp}`
-               }), th && ap && (0, kt.jsx)("div", {
-                 className: "ReplayTimelineSelectionRegion Detail",
-                 style: {
-                   left: `${Ep}%`,
- ... (15 more removed lines; see GitHub link above)
+               }
+             }(lr, {
+               onDrag: Ur ? (rr, Wr) => {
+                 ar((or => {
+                   const mr = null !== or && void 0 !== or ? or : er;
+                   return {
+                     ...mr,
+                     x: mr.x + rr,
+                     y: mr.y + Wr
+                   }
+                 }))
+               } : null,
+               onZoom: zr ? (rr, Wr) => {
+                 ar((or => Gd(null !== or && void 0 !== or ? or : er, rr, Wr, Hr, ur)))
+               } : null,
+               onHover: rr => {
+ ... (102 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17711-L17715` → after: `L7218-L7220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7218-L7220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7218-L7220) · [Before (L17711-L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17711-L17715)

```diff
-                 onPointerDown: ip("detail"),
-                 onPointerMove: qp,
-                 onPointerUp: op,
-                 onPointerCancel: op,
-                 "aria-label": "Scrub playhead"
+                 children: (0, wr.jsx)(Kr.e, {
+                   name: "eye"
+                 })
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17752-L17788` → after: `L7224-L7295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7224-L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7224-L7295) · [Before (L17752-L17788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17752-L17788)

```diff
-         }), [pt]),
-         mt = (0, Rt.useCallback)((tt => {
-           ht.current && (ht.current = !1, Ut(!1), Lt.current = null, tt.currentTarget.releasePointerCapture(tt.pointerId))
-         }), []);
-       return pt ? (0, kt.jsx)("div", {
-         className: bt()("ReplayViewerCameraDragSurface", {
-           Dragging: At
-         }),
-         onPointerDown: Gt,
-         onPointerMove: et,
-         onPointerUp: mt,
-         onPointerCancel: mt,
-         "aria-hidden": !0
-       }) : null
-     }));
-     var MU = ht(41116),
- ... (21 more removed lines; see GitHub link above)
+         }
+ 
+         function bd(rr, Wr, or, mr) {
+           const xr = mr ? wd : 0,
+             Vr = mr ? fd : 0,
+             Zr = Math.max(1, or.width - xr - (mr ? fd : 0)),
+             dr = Math.max(1, or.height - 2 * Vr),
+             Rr = Math.min(Zr / Od(Wr), dr / kd(Wr));
+           return {
+             x: xr + (Zr - Od(Wr) * Rr) / 2 - (rr.maxX - Wr.maxX) * Rr,
+             y: Vr + (dr - kd(Wr) * Rr) / 2 - (Wr.minZ - rr.minZ) * Rr,
+             scale: Rr
+           }
+         }
+ 
+         function Gd(rr, Wr, or, mr, xr) {
+ ... (56 more added lines; see GitHub link above)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17790-L17866` → after: `L7297-L7342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7297-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7297-L7342) · [Before (L17790-L17866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17790-L17866)

```diff
-               of MU.d)(0, CU.i)(pt, tt);
-             rt((0, CU.b)())
-           }), []),
-           qt = mU(At);
-         return (0, bA.createPortal)((0, kt.jsxs)("div", {
-           ref: mt,
-           className: bt()("ReplayViewerPopover ReplayUiVisibilityPopover", {
-             Below: null !== (pt = null === Tt || void 0 === Tt ? void 0 : Tt.placeBelow) && void 0 !== pt && pt,
-             Positioned: null !== Tt
-           }),
-           style: {
-             left: `${null!==(ht=null===Tt||void 0===Tt?void 0:Tt.left)&&void 0!==ht?ht:qt.left}px`,
-             top: `${null!==(Lt=null===Tt||void 0===Tt?void 0:Tt.top)&&void 0!==Lt?Lt:qt.top}px`
-           },
-           onPointerDown: tt => {
-             tt.stopPropagation()
- ... (61 more removed lines; see GitHub link above)
+           }
+           const Xr = Rr.createImageData(Vr, Zr);
+           return gr.forEach(((rr, Wr) => {
+             const mr = rr > 0 ? or(rr) : null;
+             if (null === mr) return;
+             const [xr, Vr, Zr, dr] = mr;
+             Xr.data[4 * Wr] = xr, Xr.data[4 * Wr + 1] = Vr, Xr.data[4 * Wr + 2] = Zr, Xr.data[4 * Wr + 3] = Math.round(255 * dr)
+           })), Rr.putImageData(Xr, 0, 0), {
+             ...Wr,
+             canvas: dr
+           }
+         }
+ 
+         function Jd(rr) {
+           let {
+             categories: Wr,
+ ... (30 more added lines; see GitHub link above)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17868` → after: `L7344-L7345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7344-L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7344-L7345) · [Before (L17868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17868)

```diff
-                 children: "Hide UI elements"
+                 className: "StudioHeatmapTileLabel",
+                 children: or
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17870-L17913` → after: `L7347-L7355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7347-L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7347-L7355) · [Before (L17870-L17913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17870-L17913)

```diff
-             })
-           }), Lt && bt && (0, kt.jsx)(jU, {
-             anchorRect: bt,
-             anchorRef: ht,
-             onClose: et
-           })]
-         })
-       })),
-       XU = ["freeCamUp", "freeCamDown"];
- 
-     function sU(tt, pt) {
-       rt.gameBridge.send("holdReplayFreecamVertical", {
-         action: tt,
-         held: pt
-       })
-     }
- ... (28 more removed lines; see GitHub link above)
+             }), (0, wr.jsx)("div", {
+               className: "StudioHeatmapTileMap",
+               children: (0, wr.jsx)(cd, {
+                 grid: Vr,
+                 area: Zr,
+                 fitArea: dr,
+                 scale: Rr
+               })
+             })]
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17915-L17933` → after: `L7357-L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7357-L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7357-L7410) · [Before (L17915-L17933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17915-L17933)

```diff
-         }), (0, kt.jsxs)("div", {
-           className: "ReplayFreecamVerticalButtons",
-           children: [(0, kt.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam up",
-             ...pt("freeCamUp"),
-             children: (0, kt.jsx)(Ft.e, {
-               name: "angle-up",
-               className: "ReplayFreecamVerticalIcon"
-             })
-           }), (0, kt.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam down",
-             ...pt("freeCamDown"),
- ... (3 more removed lines; see GitHub link above)
+         }
+ 
+         function Hd(rr) {
+           let {
+             hasSchematic: Wr,
+             status: or,
+             onUpload: xr,
+             XM: Vr
+           } = rr;
+           const {
+             t: Zr
+           } = (0, Br.v)(), dr = (0, mr.useRef)(null);
+           return (0, wr.jsxs)(wr.Fragment, {
+             children: [null !== or && (0, wr.jsx)("span", {
+               className: "StudioHeatmapSchematicStatus SmallTextLight",
+               children: or
+ ... (38 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17935-L17997` → after: `L7412-L7414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7412-L7414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7412-L7414) · [Before (L17935-L17997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17935-L17997)

```diff
-           })]
-         })]
-       })
-     }));
-     var WU = ht(5502),
-       uU = ht(37607),
-       PU = ht(37567),
-       gU = ht(37590),
-       FU = ht(37603);
-     const nU = [],
-       vU = (0, Rt.memo)((function() {
-         const tt = (0, pp.k)(),
-           {
-             gameState: pt
-           } = (0, It.l)(["gameState"]),
-           ht = "inGame" === pt;
- ... (47 more removed lines; see GitHub link above)
+           }(rr, Wr) : function(rr, Wr) {
+             return 1 === Wr ? rr("studio:heatmapEventCountOne") : rr("studio:heatmapEventCount", {
+               count: (0, Rr.D)(Wr)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L17999-L18006` → after: `L7416-L7436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7416-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7416-L7436) · [Before (L17999-L18006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L17999-L18006)

```diff
-           }), []),
-           Jt = (0, Rt.useCallback)((() => {
-             rt.gameBridge.send("setReplayPlaying", !1)
-           }), []),
-           hp = (0, Rt.useCallback)(((tt, pt) => {
-             rt.gameBridge.send("moveReplayCameraKeyframe", {
-               from: tt,
-               to: pt
+           }(rr, Wr)
+         }
+ 
+         function Yd(rr) {
+           return String(Number(rr.toPrecision(2)))
+         }
+ 
+         function sd(rr, Wr) {
+           return (or, mr, xr) => {
+             var Vr, Zr;
+             if (null === Wr) return rr("studio:heatmapEventColumnReadout", {
+               x: or,
+               z: mr,
+               count: (0, Rr.D)(xr)
+             });
+             const dr = null !== (Vr = null === (Zr = Wr.values[or]) || void 0 === Zr ? void 0 : Zr[mr]) && void 0 !== Vr ? Vr : 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18008-L18015` → after: `L7438-L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7438-L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7438-L7456) · [Before (L18008-L18015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18008-L18015)

```diff
-           }), []),
-           Lp = (0, Rt.useCallback)((tt => {
-             rt.gameBridge.send("setReplayCameraKeyframe", tt)
-           }), []),
-           Rp = (0, Rt.useCallback)((tt => {
-             rt.gameBridge.send("deleteReplayCameraKeyframes", {
-               start: tt,
-               end: tt
+           }
+         }
+ 
+         function yd(rr, Wr) {
+           return (or, mr, xr, Vr) => {
+             var Zr, dr, gr;
+             if (null === Wr) return rr("studio:heatmapEventBlockReadout", {
+               x: or,
+               y: mr,
+               z: xr,
+               count: (0, Rr.D)(Vr)
+             });
+             const Xr = null !== (Zr = null === (dr = Wr.frequencies[or]) || void 0 === dr || null === (gr = dr[mr]) || void 0 === gr ? void 0 : gr[xr]) && void 0 !== Zr ? Zr : 0;
+             return rr("studio:heatmapEventBlockReadoutWithPlayers", {
+               x: or,
+               y: mr,
+ ... (3 more added lines; see GitHub link above)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18017-L18021` → after: `L7458-L7469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7458-L7469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7458-L7469) · [Before (L18017-L18021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18017-L18021)

```diff
-           }), []),
-           Ap = (0, Rt.useCallback)((tt => {
-             rt.gameBridge.send("deleteReplayCameraKeyframes", {
-               start: tt.startTick,
-               end: tt.endTick
+           }
+         }
+ 
+         function Pd(rr, Wr, or) {
+           return (mr, xr, Vr) => {
+             var Zr, dr, gr, Xr;
+             return rr("studio:heatmapPerPositionColumnReadout", {
+               x: mr,
+               z: xr,
+               share: Yd(Vr),
+               count: (0, Rr.D)(null !== (Zr = null === (dr = Wr.values[mr]) || void 0 === dr ? void 0 : dr[xr]) && void 0 !== Zr ? Zr : 0),
+               players: (0, Rr.D)(null !== (gr = null === (Xr = or.values[mr]) || void 0 === Xr ? void 0 : Xr[xr]) && void 0 !== gr ? gr : 0)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18023-L18031` → after: `L7471-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7471-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7471-L7483) · [Before (L18023-L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18023-L18031)

```diff
-           }), []),
-           bp = (0, Rt.useCallback)((() => rt.gameBridge.lookup("replayCamera", null)), []),
-           Up = (0, Rt.useCallback)((tt => {
-             Yt(tt)
-           }), []),
-           Gp = (0, Rt.useCallback)((tt => {
-             rt.gameBridge.send("setReplayPlaybackMark", {
-               inTick: tt.startTick,
-               outTick: tt.endTick
+           }
+         }
+ 
+         function jd(rr, Wr, or) {
+           return (mr, xr, Vr, Zr) => {
+             var dr, gr, Xr, nr, Sr, Er;
+             return rr("studio:heatmapPerPositionBlockReadout", {
+               x: mr,
+               y: xr,
+               z: Vr,
+               share: Yd(Zr),
+               count: (0, Rr.D)(null !== (dr = null === (gr = Wr.frequencies[mr]) || void 0 === gr || null === (Xr = gr[xr]) || void 0 === Xr ? void 0 : Xr[Vr]) && void 0 !== dr ? dr : 0),
+               players: (0, Rr.D)(null !== (nr = null === (Sr = or.frequencies[mr]) || void 0 === Sr || null === (Er = Sr[xr]) || void 0 === Er ? void 0 : Er[Vr]) && void 0 !== nr ? nr : 0)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18033-L18092` → after: `L7485-L7525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7485-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7485-L7525) · [Before (L18033-L18092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18033-L18092)

```diff
-           }), []),
-           ep = (0, Rt.useCallback)((() => {
-             rt.gameBridge.send("setReplayPlaybackMark", null)
-           }), []),
-           kp = (0, Rt.useCallback)((tt => {
-             const pt = rt.gameBridge.latest("replay");
-             if (null === pt || tt.endTick <= tt.startTick) return;
-             const ht = tt.startTick,
-               Lt = tt.endTick;
-             kh.NotificationProvider.showPromptPopup({
-               title: "Crop recording to the selected range? This cannot be undone.",
-               confirmText: "Crop",
-               destructive: !0,
-               cancelText: "Cancel"
-             }).getResult().then((tt => {
-               var Rt;
- ... (44 more removed lines; see GitHub link above)
+           }
+         }
+ 
+         function rR(rr, Wr) {
+           return null !== Wr && void 0 !== Wr ? Wr : rr("Positions per Block")
+         }
+ 
+         function WR(rr, Wr, or, mr, xr) {
+           return rr("studio:heatmapTimeSliderText", {
+             time: ud(Wr * or),
+             count: Td(rr, mr, xr)
+           })
+         }
+ 
+         function oR(rr) {
+           let {
+ ... (25 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18510-L18592` → after: `L7528-L7573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7528-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7528-L7573) · [Before (L18510-L18592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18510-L18592)

```diff
-           })]
-         })
-       }));
-     var yU = ht(1613);
- 
-     function NU() {
-       const [, tt] = (0, Rt.useState)(0);
-       return (0, Gt.e)("replayViewer|uiVisibilityChanged", (() => {
-           tt((tt => tt + 1))
-         })), (0, Gt.e)("replayViewer|replayLoaded", (() => {
-           tt((tt => tt + 1))
-         })),
-         function() {
-           if (!(0, yU.e)()) return {};
-           const tt = {
-               [MU.b]: "true"
- ... (67 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function mR() {
+           const {
+             t: rr
+           } = (0, Br.v)();
+           return (0, wr.jsxs)("div", {
+             className: "StudioHeatmapLegendKey StudioHeatmapPlayersKey",
+             children: [(0, wr.jsx)("span", {
+               className: "StudioHeatmapLegendTitle",
+               children: rr("Where players were")
+             }), (0, wr.jsx)("div", {
+               className: "StudioHeatmapLegendGradient",
+               style: {
+                 background: (0, rd.i)()
+ ... (30 more added lines; see GitHub link above)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18594-L18672` → after: `L7575-L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7575-L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7575-L7581) · [Before (L18594-L18672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18594-L18672)

```diff
-           return (0, kt.jsx)(SU, {
-             button: tt,
-             padGlyph: tt.id === et && null !== (pt = null === (ht = (0, Nt.g)()) || void 0 === ht ? void 0 : ht.getBoundButton("actionButton")) && void 0 !== pt ? pt : null
-           }, tt.id)
-         }))
-       })
-     }));
- 
-     function SU(tt) {
-       let {
-         button: pt,
-         padGlyph: ht
-       } = tt;
-       const Lt = (0, Rt.useRef)(null),
-         At = () => {
-           null !== Lt.current && (Lt.current = null, rt.gameBridge.send("pressCustomButton", {
- ... (63 more removed lines; see GitHub link above)
+           let {
+             timeline: xr,
+             eventName: Vr,
+             pickedInterval: dr,
+             onPick: Rr
+           } = rr;
+           const {
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18674-L18679` → after: `L7583-L7617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7583-L7617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7583-L7617) · [Before (L18674-L18679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18674-L18679)

```diff
-           } = (0, Bt.A)();
-         return tt ? (0, kt.jsx)("div", {
-           className: "SpectatorBannerLayer",
-           "data-spectator-view": hG(tt),
-           children: (0, kt.jsx)("div", {
-             className: "SpectatorRibbon",
+           } = (0, Br.v)(), Xr = (0, mr.useRef)(null), nr = (0, Ud.d)(Xr), Sr = (0, mr.useRef)(!1), {
+             intervalSeconds: Er,
+             lastInterval: Nr
+           } = xr, Ur = Nr + 1, zr = Ur * Er, Dr = (0, mr.useMemo)((() => function(rr) {
+             const Wr = [];
+             for (let xr = 0; xr <= rr.lastInterval; xr++) {
+               var or, mr;
+               Wr.push(null !== (or = null === (mr = rr.heatmapsByInterval[xr]) || void 0 === mr ? void 0 : mr.totalCount) && void 0 !== or ? or : 0)
+             }
+             return Wr
+           }(xr)), [xr]), pr = null === dr ? 0 : null !== (Wr = Dr[dr]) && void 0 !== Wr ? Wr : 0, Kr = rr => {
+             const Wr = Xr.current.getBoundingClientRect(),
+               or = Wr.width > 0 ? (rr - Wr.left) / Wr.width : 0;
+             return Math.min(Nr, Math.max(0, Math.floor(or * Ur)))
+           }, Lr = nr.width / zr, lr = null !== (or = ZR.find((rr => rr * Lr >= VR))) && void 0 !== or ? or : 3600 * Math.ceil(VR / Lr / 3600), Qr = [];
+           if (Lr > 0)
+ ... (19 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18681-L18684` → after: `L7619-L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7619-L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7619-L7663) · [Before (L18681-L18684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18681-L18684)

```diff
-               className: "SpectatorRibbonTitle FullyFancyText",
-               children: [(0, kt.jsx)(Ft.e, {
-                 name: "eye"
-               }), pt("sessionBasedGame:spectatingTitle")]
+               className: "StudioHeatmapTimeAxisTrack",
+               ref: Xr,
+               children: [(0, wr.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLine"
+               }), (0, wr.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisPicked",
+                 style: null === dr ? {
+                   left: "0%",
+                   right: "0%"
+                 } : {
+                   left: dr / Ur * 100 + "%",
+                   right: 100 * (1 - (dr + 1) / Ur) + "%"
+                 }
+               }), Qr.map((rr => (0, wr.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLabel SmallTextLight",
+                 style: {
+ ... (29 more added lines; see GitHub link above)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18687-L18692` → after: `L7666-L7695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7666-L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7666-L7695) · [Before (L18687-L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18687-L18692)

```diff
-         }) : null
-       })),
-       RG = (0, Rt.memo)((function() {
-         const tt = (0, Qt.j)("_spectatorHud"),
-           pt = (0, Qt.j)("customButtons"),
-           {
+         }
+         var gR = or(8657);
+         const XR = 500;
+         const nR = (0, mr.lazy)((() => Promise.all([or.e(299), or.e(300), or.e(292)]).then((() => or(41191)))));
+ 
+         function SR(rr) {
+           var Wr, or;
+           let {
+             category: xr,
+             eventName: Vr,
+             timelineState: dr,
+             timelineProgress: Rr,
+             playersTimeline: gr,
+             pickedInterval: Xr,
+             onPickInterval: nr,
+             is3D: Sr,
+ ... (14 more added lines; see GitHub link above)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18694-L18824` → after: `L7697-L7734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7697-L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7697-L7734) · [Before (L18694-L18824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18694-L18824)

```diff
-           } = (0, Bt.A)();
-         if (!tt) return null;
-         const Lt = (null !== pt && void 0 !== pt ? pt : []).filter((tt => void 0 !== JU[tt.id]));
-         return 0 === Lt.length ? null : (0, kt.jsx)(AG, {
-           children: Lt.map((tt => (0, kt.jsx)(bG, {
-             button: tt,
-             label: ht(JU[tt.id])
-           }, tt.id)))
-         })
-       }));
- 
-     function AG(tt) {
-       let {
-         children: pt
-       } = tt;
-       const ht = (0, Rt.useRef)(null),
- ... (115 more removed lines; see GitHub link above)
+           } = (0, Br.v)(), {
+             heatmap: Or,
+             players: kr
+           } = xr, hr = "loaded" === dr.status ? dr.data : null, {
+             isPlaying: cr,
+             togglePlaying: br
+           } = function(rr) {
+             let {
+               pickedInterval: Wr,
+               lastInterval: or,
+               progress: xr,
+               onPickInterval: Vr
+             } = rr;
+             const [Zr, dr] = (0, mr.useState)(!1), Rr = null !== or, gr = () => {
+               !Zr && Rr ? ((null === Wr || Wr >= or && "complete" === xr) && Vr(0), dr(!0)) : dr(!1)
+             }, Xr = null !== or, nr = null !== or && null !== Wr && Wr < or, Sr = "complete" === xr;
+ ... (22 more added lines; see GitHub link above)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18826-L18828` → after: `L7736-L7754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7736-L7754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7736-L7754) · [Before (L18826-L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18826-L18828)

```diff
-             tt.lastX = pt.clientX, tt.lastY = pt.clientY
-           },
-           bt = tt => {
+           }({
+             pickedInterval: Xr,
+             lastInterval: null !== (Wr = null === hr || void 0 === hr ? void 0 : hr.lastInterval) && void 0 !== Wr ? Wr : null,
+             progress: Rr,
+             onPickInterval: nr
+           }), Gr = () => {
+             nr(null)
+           }, tr = null !== kr && void 0 !== kr ? kr : Or, er = (0, mr.useMemo)((() => (0, rd.U)(Or)), [Or]), Ir = (0, mr.useMemo)((() => null === kr ? er : (0, rd.U)(kr)), [kr, er]), vr = (0, mr.useMemo)((() => {
+             const rr = Vd(tr);
+             return null === gr ? rr : Zd(rr, gr.area)
+           }), [tr, gr]), Jr = (0, mr.useMemo)((() => {
+             var rr, Wr;
+             const or = Math.min(tr.min[1], null !== (rr = null === gr || void 0 === gr ? void 0 : gr.xm) && void 0 !== rr ? rr : 1 / 0),
+               mr = Math.max(tr.max[1], null !== (Wr = null === gr || void 0 === gr ? void 0 : gr.Vm) && void 0 !== Wr ? Wr : -1 / 0);
+             return {
+               min: [vr.minX, or, vr.minZ],
+ ... (3 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18830-L18832` → after: `L7756-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7756-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7756-L7760) · [Before (L18830-L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18830-L18832)

```diff
-             (null === (pt = Lt) || void 0 === pt ? void 0 : pt.pointerId) === tt.pointerId && At(Lt, tt)
-           },
-           Ut = tt => {
+             return dd(null === Xr || null === hr ? er : null !== (rr = hr.allHeightsGrids[Xr]) && void 0 !== rr ? rr : {
+               ...vr,
+               values: {}
+             }, vr)
+           }), [er, hr, Xr, vr]), Hr = (0, mr.useMemo)((() => {
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18834-L18838` → after: `L7762-L7770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7762-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7762-L7770) · [Before (L18834-L18838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18834-L18838)

```diff
-             if ((null === (pt = Lt) || void 0 === pt ? void 0 : pt.pointerId) !== tt.pointerId) return;
-             const ht = Lt;
-             Lt = null, ht.dragging ? At(ht, tt) : ht.button === tt.button && Math.hypot(tt.clientX - ht.x, tt.clientY - ht.y) <= 12 && cU(2 === ht.button ? CR.r.previous : CR.r.view)
-           },
-           Gt = tt => {
+             if (null === Xr || null === hr) return Rd(Or, Jr);
+             return Rd(null !== (rr = hr.heatmapsByInterval[Xr]) && void 0 !== rr ? rr : {
+               min: Or.min,
+               max: Or.max,
+               frequencies: {},
+               totalCount: 0,
+               maxCount: 0
+             }, Jr)
+           }), [Or, hr, Xr, Jr]), ur = Nr && null !== kr && (null === Xr || null !== gr), Tr = (0, mr.useMemo)((() => {
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18840-L18897` → after: `L7772-L7776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7772-L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7772-L7776) · [Before (L18840-L18897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18840-L18897)

```diff
-             (null === (pt = Lt) || void 0 === pt ? void 0 : pt.pointerId) === tt.pointerId && (Lt = null)
-           };
-         return pt.addEventListener("pointerdown", Rt), pt.addEventListener("pointermove", bt), pt.addEventListener("pointerup", Ut), pt.addEventListener("pointercancel", Gt), pt.addEventListener("lostpointercapture", Gt), () => {
-           ht(), pt.removeEventListener("pointerdown", Rt), pt.removeEventListener("pointermove", bt), pt.removeEventListener("pointerup", Ut), pt.removeEventListener("pointercancel", Gt), pt.removeEventListener("lostpointercapture", Gt), (0, UG.i)()
-         }
-       }), []), (0, kt.jsx)("div", {
-         ref: tt,
-         className: "SpectatorViewCatcher"
-       })
-     }
-     var TG = ht(3925),
-       OG = ht(41127);
-     const rG = (0, ht(4142).e)() ? (0, Rt.lazy)((() => Promise.all([ht.e(287), ht.e(350), ht.e(261)]).then((() => ht(57296))))) : null,
-       fG = (0, Rt.memo)((function(tt) {
-         let {
-           shown: pt
- ... (42 more removed lines; see GitHub link above)
+             return null === Xr ? Ir : null !== (rr = null === gr || void 0 === gr ? void 0 : gr.allHeightsGrids[Xr]) && void 0 !== rr ? rr : {
+               ...vr,
+               values: {}
+             }
+           }), [Ir, gr, Xr, vr]), Yr = (0, mr.useMemo)((() => {
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18899-L18911` → after: `L7778-L7797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7778-L7797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7778-L7797) · [Before (L18899-L18911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18899-L18911)

```diff
-             null === (tt = Tt.current) || void 0 === tt || tt.classList.remove("PreMounted")
-           }))), [mt]), (0, kt.jsxs)(kt.Fragment, {
-             children: [(0, kt.jsxs)("div", {
-               ref: Tt,
-               className: bt()("InGameUi", {
-                 PreMounted: !mt.shown,
-                 Hidden: tt,
-                 HiddenByCamera: pt,
-                 HiddenByPostMatch: ht,
-                 ChatFoldedByPostMatch: Lt,
-                 HiddenByWorldPanel: null !== At,
-                 WorldPanelTouchControl: "touchControls" === At
-               }),
+             return null === Xr ? tr : null !== (rr = null === gr || void 0 === gr ? void 0 : gr.heatmapsByInterval[Xr]) && void 0 !== rr ? rr : {
+               min: tr.min,
+               max: tr.max,
+               frequencies: {},
+               totalCount: 0,
+               maxCount: 0
+             }
+           }), [tr, gr, Xr]), sr = (0, mr.useMemo)((() => ur ? function(rr, Wr) {
+             const or = {};
+             for (const [Vr, Zr] of Object.entries(rr.values)) {
+               const rr = Number(Vr),
+                 dr = {};
+               for (const [or, Vr] of Object.entries(Zr)) {
+                 var mr, xr;
+                 const Zr = Number(or);
+                 dr[Zr] = gd(Vr, null !== (mr = null === (xr = Wr.values[rr]) || void 0 === xr ? void 0 : xr[Zr]) && void 0 !== mr ? mr : 0)
+ ... (4 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18913-L18940` → after: `L7799-L7844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7799-L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7799-L7844) · [Before (L18913-L18940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18913-L18940)

```diff
-               children: [(0, kt.jsxs)(OG.g, {
-                 children: [(0, kt.jsx)(kG, {}), (0, kt.jsx)(pR.b, {}), (0, kt.jsx)(bR, {})]
-               }), (0, kt.jsx)(Kt.i, {
-                 children: (0, kt.jsx)(GR, {})
-               }), (0, kt.jsxs)(OG.g, {
-                 children: [(0, kt.jsx)(aA, {}), (0, kt.jsx)(Ab, {}), Ut && (0, kt.jsx)(Ub, {})]
-               }), (0, kt.jsxs)(OG.g, {
-                 children: [(0, kt.jsx)(Vh, {}), (0, kt.jsx)(YR.c, {}), (0, kt.jsx)(BR.b, {}), (0, kt.jsx)(MR, {}), (0, kt.jsx)(dR, {})]
-               }), (0, kt.jsx)(Kt.i, {
-                 children: (0, kt.jsx)(uL, {
-                   children: (0, kt.jsx)(WL, {})
-                 })
-               }), (0, kt.jsx)(Kt.i, {
-                 children: (0, kt.jsx)(cL, {})
-               }), (0, kt.jsx)(Kt.i, {
-                 children: (0, kt.jsx)(tR.e, {})
- ... (12 more removed lines; see GitHub link above)
+               values: or
+             }
+           }(qr, Tr) : qr), [ur, qr, Tr]), yr = (0, mr.useMemo)((() => ur ? function(rr, Wr) {
+             const or = {};
+             let mr = 0;
+             for (const [dr, Rr] of Object.entries(rr.frequencies)) {
+               const rr = Number(dr),
+                 gr = or[rr] = {};
+               for (const [or, dr] of Object.entries(Rr)) {
+                 const Rr = Number(or),
+                   Xr = gr[Rr] = {};
+                 for (const [or, gr] of Object.entries(dr)) {
+                   var xr, Vr, Zr;
+                   const dr = Number(or),
+                     nr = gd(gr, null !== (xr = null === (Vr = Wr.frequencies[rr]) || void 0 === Vr || null === (Zr = Vr[Rr]) || void 0 === Zr ? void 0 : Zr[dr]) && void 0 !== xr ? xr : 0);
+                   Xr[dr] = nr, mr = Math.max(mr, nr)
+ ... (30 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18942-L18984` → after: `L7846-L7861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7846-L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7846-L7861) · [Before (L18942-L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18942-L18984)

```diff
-                 className: bt()("RightElements", {
-                   RightElementsTouchscreen: Ut
-                 }),
-                 "data-camera-keeper-host": "",
-                 children: [(0, kt.jsxs)("div", {
-                   className: vR.i,
-                   "data-holds-camera-keeper": "",
-                   children: [(0, kt.jsxs)("div", {
-                     className: "TopRightElementsLeft",
-                     "data-holds-camera-keeper": "",
-                     children: [(0, kt.jsx)(OG.g, {
-                       children: (0, kt.jsx)(FA.b, {})
-                     }), (0, kt.jsx)(OG.g, {
-                       children: (0, kt.jsx)(nt, {})
-                     }), (0, kt.jsxs)("div", {
-                       className: vR.k,
- ... (27 more removed lines; see GitHub link above)
+                 className: "StudioHeatmapExpandedViews",
+                 children: [(0, wr.jsx)(pr.cb, {
+                   active: !Sr,
+                   onClick: () => {
+                     Er(!1)
+                   },
+                   children: fr("From above")
+                 }), (0, wr.jsx)(pr.cb, {
+                   active: Sr,
+                   onClick: () => {
+                     Er(!0)
+                   },
+                   children: fr("3D")
+                 }), (0, wr.jsx)(Rx, {
+                   isFullscreen: Pr.isFullscreen,
+                   onClick: Pr.toggleElementFullscreen
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18988-L18992` → after: `L7880-L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7880-L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7880-L7901) · [Before (L18988-L18992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18988-L18992)

```diff
-                 children: (0, kt.jsx)(rG, {})
-               }), (0, kt.jsx)("div", {
-                 className: "LeftCentre",
-                 children: (0, kt.jsx)(OG.g, {
-                   children: (0, kt.jsx)(EU, {})
+                 children: (0, wr.jsx)(nR, {
+                   heatmap: yr,
+                   scale: ir,
+                   fullyOpaqueFrom: zr,
+                   bounds: Jr,
+                   fitBounds: rW,
+                   schematic: Lr,
+                   controls: oW,
+                   onStepTime: rr => {
+                     null !== hr && nr(dR(Xr, rr, hr.lastInterval))
+                   },
+                   onShowAllTime: Gr,
+                   onTogglePlaying: br,
+                   getReadout: null === Vr ? null : ur ? jd(fr, Hr, Yr) : yd(fr, null === Xr ? kr : null)
+                 })
+               }), 0 === WW && (0, wr.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L18995-L19018` → after: `L7904-L7935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7904-L7935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7904-L7935) · [Before (L18995-L19018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L18995-L19018)

```diff
-                 className: "BottomCentre",
-                 "data-holds-camera-keeper": Ut ? "" : void 0,
-                 children: [(0, kt.jsxs)(Kt.i, {
-                   children: [(0, kt.jsx)(ot.g, {}), (0, kt.jsx)(Wt, {})]
-                 }), (0, kt.jsx)(OG.g, {
-                   children: (0, kt.jsx)(qG, {})
-                 }), (0, kt.jsxs)("div", {
-                   className: "BottomElements",
-                   "data-holds-camera-keeper": Ut ? "" : void 0,
-                   children: [(0, kt.jsx)("div", {
-                     className: bt()("BottomLeftElements", {
-                       Touch: Ut
-                     }),
-                     children: (0, kt.jsxs)(OG.g, {
-                       children: [(0, kt.jsx)(IA, {}), !Ut && (0, kt.jsx)(TG.b, {})]
-                     })
- ... (8 more removed lines; see GitHub link above)
+                 className: "StudioHeatmapExpandedKey SmallTextLight",
+                 style: Sr ? void 0 : {
+                   left: `calc(${wd}px + 0.5rem)`
+                 },
+                 children: [(0, wr.jsx)(oR, {
+                   title: rR(fr, Vr),
+                   scale: ir,
+                   kind: null === Vr ? "positions" : ur ? "perPosition" : "events"
+                 }), null !== kr && !Sr && (0, wr.jsx)(mR, {}), (0, wr.jsxs)("label", {
+                   className: "StudioHeatmapFadeSlider",
+                   children: [(0, wr.jsx)("span", {
+                     children: fr("Fade quiet blocks")
+                   }), (0, wr.jsx)("input", {
+                     type: "range",
+                     min: 0,
+                     max: rd.S,
+ ... (16 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19029-L19116` → after: `L7939-L7980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7939-L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7939-L7980) · [Before (L19029-L19116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19029-L19116)

```diff
-             }), (0, kt.jsx)(Kt.i, {
-               children: (0, kt.jsx)(Mb.b, {})
-             }), (0, kt.jsx)(Kt.i, {
-               children: (0, kt.jsx)(Kb, {})
-             }), (0, kt.jsx)(OG.g, {
-               first: !0,
-               children: (0, kt.jsx)(QA.e, {})
-             }), (0, kt.jsx)(OG.g, {
-               first: !0,
-               children: (0, kt.jsx)(sb, {})
-             }), (0, kt.jsx)(Kt.i, {
-               children: (0, kt.jsx)(iG, {})
-             })]
-           })
-       }));
- 
- ... (72 more removed lines; see GitHub link above)
+             }), (0, wr.jsxs)("div", {
+               className: "StudioHeatmapExpandedTimeline",
+               children: [(0, wr.jsx)(pr.cb, {
+                 active: null === Xr,
+                 onClick: Gr,
+                 children: fr("Show all")
+               }), null !== hr && (0, wr.jsxs)(wr.Fragment, {
+                 children: [(0, wr.jsx)(pr.cb, {
+                   className: "StudioHeatmapExpandedPlay",
+                   pressed: cr,
+                   onClick: br,
+                   children: (0, wr.jsx)(Kr.e, {
+                     name: cr ? "pause" : "play"
+                   })
+                 }), (0, wr.jsx)(RR, {
+                   timeline: hr,
+ ... (26 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19118-L19126` → after: `L7982-L7995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7982-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7982-L7995) · [Before (L19118-L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19118-L19126)

```diff
-             mt = new ResizeObserver((() => {
-               const {
-                 width: tt,
-                 height: pt
-               } = Lt.getBoundingClientRect();
-               tt === At && pt === bt || kt()
-             }));
-           return mt.observe(Lt), window.addEventListener("resize", kt), () => {
-             mt.disconnect(), window.removeEventListener("resize", kt), cancelAnimationFrame(et), Rt.style.removeProperty("zoom")
+             Rr = {
+               ...null === rr || void 0 === rr ? void 0 : rr.allHeightsGrids
+             };
+           let gr = null !== (mr = null === rr || void 0 === rr ? void 0 : rr.lastInterval) && void 0 !== mr ? mr : -1,
+             Xr = null !== (xr = null === rr || void 0 === rr ? void 0 : rr.area) && void 0 !== xr ? xr : null,
+             nr = null !== (Vr = null === rr || void 0 === rr ? void 0 : rr.xm) && void 0 !== Vr ? Vr : 1 / 0,
+             Sr = null !== (Zr = null === rr || void 0 === rr ? void 0 : rr.Vm) && void 0 !== Zr ? Zr : -1 / 0;
+           for (const [Er, Br] of Object.entries(Wr)) {
+             if (Br.totalCount <= 0) continue;
+             const rr = Number(Er),
+               Wr = (0, rd.U)(Br);
+             dr[rr] = Br, Rr[rr] = Wr, gr = Math.max(gr, rr);
+             const or = Vd(Br);
+             Xr = null === Xr ? or : Zd(Xr, or), nr = Math.min(nr, Br.min[1]), Sr = Math.max(Sr, Br.max[1])
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19128-L19195` → after: `L7997-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L7997-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L7997-L8004) · [Before (L19128-L19195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19128-L19195)

```diff
-         }), [tt, pt, ht, Lt])
-       }(bt, Ut, Lt, pt.content), (0, nh.f)(At && pt.hasText, Ut, pt.content), (0, kt.jsx)("div", {
-         ref: bt,
-         className: "MiddleTextFit",
-         children: (0, kt.jsx)(Ib, {
-           ref: Ut,
-           text: pt,
-           className: ht
-         })
-       })
-     }
-     const YG = (0, Rt.memo)((function(tt) {
-         let {
-           isTouchScreen: pt
-         } = tt;
-         const ht = (0, Gt.i)("aimingOverlay", "none");
- ... (52 more removed lines; see GitHub link above)
+           return null === Xr ? null : {
+             intervalSeconds: or,
+             lastInterval: gr,
+             heatmapsByInterval: dr,
+             allHeightsGrids: Rr,
+             area: Xr,
+             xm: nr,
+             Vm: Sr
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19197-L19451` → after: `L8006-L8035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8006-L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8006-L8035) · [Before (L19197-L19451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19197-L19451)

```diff
-         }), []), HR(lt), (0, kt.jsxs)(kt.Fragment, {
-           children: [(0, kt.jsxs)("div", {
-             className: bt()(vR.f, {
-               Touchscreen: Ut
-             }),
-             ref: lt,
-             children: [(0, kt.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, kt.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: tt => {
-                   tt.stopPropagation(), tt.preventDefault()
-                 },
-                 onClick: () => {
-                   It.b.set({
-                     openEverythingMenuName: CR.q.SETTINGS
- ... (239 more removed lines; see GitHub link above)
+         }
+ 
+         function BR(rr, Wr, or, mr) {
+           const xr = function(rr, Wr) {
+             return ER(null, rr, Wr)
+           }(rr, Wr);
+           if (null === or) return xr;
+           if (null === xr) return {
+             ...or,
+             heatmapsByInterval: {},
+             allHeightsGrids: {}
+           };
+           const Vr = Math.max(xr.lastInterval, or.lastInterval);
+           return {
+             ...xr,
+             lastInterval: null === mr ? Vr : Math.min(Vr, mr - 1),
+ ... (14 more added lines; see GitHub link above)
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19453-L19470` → after: `L8037-L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8037-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8037-L8112) · [Before (L19453-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19453-L19470)

```diff
-           return null !== (pt = tt.items[Gt]) && void 0 !== pt ? pt : null
-         })),
-         Ot = (0, ot.h)("hotbar", (tt => tt.ammo)),
-         [rt, Kt] = (0, Lt.useState)(!1),
-         it = (0, Lt.useRef)(null),
-         [Bt, Dt] = (0, Lt.useState)(null),
-         [Mt, Ct] = (0, Lt.useState)(null),
-         jt = (0, Ut.g)("maxAuraLevel"),
-         lt = (0, et.i)(),
-         Xt = (0, Rt.e)(),
-         st = (0, Lt.useCallback)((() => {
-           if (clearTimeout(it.current), mt) {
-             var tt, pt, ht, Lt;
-             const Ut = mt.displayName,
-               Gt = [],
-               et = Array.isArray(Ut) ? Ut : [Ut],
- ... (2 more removed lines; see GitHub link above)
+           let {
+             game: xr,
+             statRequest: Vr,
+             onStatRequestApplied: dr
+           } = rr;
+           const {
+             t: Rr
+           } = (0, Br.v)(), {
+             userContext: gr,
+             isUserContextUpdating: Xr
+           } = (0, Nr.d)(), [nr, Sr] = (0, mr.useState)(null), [Er, Ur] = (0, mr.useState)(null), zr = Zm((() => vr.c.getGamePlayerHeatmap(gr, xr.gameAnalyticsId).then((rr => rr.heatmapsByCategory))), [gr, xr.gameAnalyticsId], !Xr, "Failed to load player heatmaps"), Dr = Zm((() => … [truncated]
+             gameCategoryId: nr,
+             response: rr
+           })))), [gr, xr.gameAnalyticsId, nr], null !== nr && !Xr, "Failed to load event heatmaps"), pr = "loaded" === Dr.status && null !== Dr.data && Dr.data.gameCategoryId === nr ? Dr.data.response : null, {
+             timelineState: Kr,
+             progress: Lr,
+ ... (60 more added lines; see GitHub link above)
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19472-L19474` → after: `L8114-L8151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8114-L8151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8114-L8151) · [Before (L19472-L19474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19472-L19474)

```diff
-             for (const tt of et) tt.str ? Gt.push(tt) : Gt.push({
-               str: tt,
-               style: Tt
+               const {
+                 progress: rr,
+                 loadedUntil: or
+               } = Vr;
+               return null !== Vr.timeline ? {
+                 timelineState: {
+                   status: "loaded",
+                   data: Vr.timeline
+                 },
+                 progress: rr,
+                 loadedUntil: or
+               } : "loading" === rr ? {
+                 timelineState: {
+                   status: "loading"
+                 },
+                 progress: rr,
+ ... (22 more added lines; see GitHub link above)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19476-L19482` → after: `L8153-L8158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8153-L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8153-L8158) · [Before (L19476-L19482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19476-L19482)

```diff
-             if (null !== (pt = mt.attributes.customAttributes) && void 0 !== pt && pt.enchantments) {
-               Gt.push(" ");
-               const tt = Object.entries(mt.attributes.customAttributes.enchantments).sort(((tt, pt) => pt[1] - tt[1])),
-                 pt = mt.attributes.customAttributes.enchantmentData;
-               for (const [ht, Lt] of tt) {
-                 var Rt, At;
-                 const tt = null !== (Rt = null === pt || void 0 === pt || null === (At = pt[ht]) || void 0 === At ? void 0 : At.icon) && void 0 !== Rt ? Rt : `${ht} Enchantment`;
+             return Wr.sort(((rr, Wr) => rr.gameCategoryId.localeCompare(Wr.gameCategoryId)))
+           }(zr.data) : []), [zr]), ar = (0, mr.useMemo)((() => {
+             var rr;
+             return function(rr, Wr) {
+               const or = new Map;
+               for (const xr of rr) {
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19484-L19496` → after: `L8160-L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8160-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8160-L8161) · [Before (L19484-L19496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19484-L19496)

```diff
-                 if (Lt < 4)
-                   for (let pt = 0; pt < Lt; pt++) Gt.push({
-                     icon: tt,
-                     style: {
-                       fontSize: "1.5em"
-                     }
-                   });
-                 else Gt.push({
-                   icon: tt,
-                   style: {
-                     fontSize: "1.5em"
-                   }
-                 }), Gt.push(null !== (bt = (0, kt.P)(Lt)) && void 0 !== bt ? bt : Lt.toString())
+                 const rr = null !== (mr = or.get(xr.eventType)) && void 0 !== mr ? mr : [];
+                 rr.push(xr), or.set(xr.eventType, rr)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19499-L19597` → after: `L8203-L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8203-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8203-L8204) · [Before (L19499-L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19499-L19597)

```diff
-             Dt(Gt), Ct(null !== (ht = null === (Lt = mt.attributes.customAttributes) || void 0 === Lt ? void 0 : Lt.enchantmentTier) && void 0 !== ht ? ht : null)
-           } else Dt(null), Ct(null);
-           Kt(!0), Xt();
-           const Ut = null === mt || void 0 === mt ? void 0 : mt.attributes.customAttributes;
-           void 0 === (null === Ut || void 0 === Ut ? void 0 : Ut.shotsLeft) && (it.current = setTimeout((() => {
-             Kt(!1)
-           }), 2e3))
-         }), [null === mt || void 0 === mt ? void 0 : mt.name, Gt, null === mt || void 0 === mt ? void 0 : mt.instance, null === mt || void 0 === mt ? void 0 : mt.displayName]);
-       (0, Lt.useEffect)((() => (st(), () => {
-         clearTimeout(it.current), Kt(!1)
-       })), [null === mt || void 0 === mt ? void 0 : mt.name, Gt, null === mt || void 0 === mt ? void 0 : mt.instance, st]);
-       const dt = null === mt || void 0 === mt || null === (pt = mt.attributes.customAttributes) || void 0 === pt ? void 0 : pt.shotsLeft,
-         Wt = void 0 === dt ? null : (0, Yt.jsx)("div", {
-           className: "SelectedItemShotsLeft",
-           children: `${dt}|${mt.requiresAmmo?`${Ot}x${mt.clipSize}`:mt.clipSize}`
-         }),
- ... (83 more removed lines; see GitHub link above)
+           }(pr.events, Er)), [pr, Er]), Ar = null === Er || null === Cr ? null : function(rr, Wr) {
+             const or = rr.find((rr => rr.eventType === Wr.eventType));
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19599-L19712` → after: `L8206-L8215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8206-L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8206-L8215) · [Before (L19599-L19712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19599-L19712)

```diff
-             const Lt = tt && null !== (ht = pt.amount) && void 0 !== ht ? ht : 1;
-             Ct.gameBridge.send("removeInventoryItem", {
-               slot: vt,
-               amount: Lt,
-               drop: !0
-             })
-           }
-         }));
-         const St = tt => {
-             Ct.gameBridge.send("selectHotbarSlot", tt), pt(tt)
-           },
-           Jt = tt => {
-             wt || St((vt + tt + jt.o) % jt.o)
-           };
-         let tp, pp = null,
-           hp = null,
- ... (98 more removed lines; see GitHub link above)
+             if (void 0 === or || null === Wr.eventValue) return null !== (mr = null === or || void 0 === or ? void 0 : or.name) && void 0 !== mr ? mr : null;
+             const xr = or.values.find((rr => rr.eventValue === Wr.eventValue));
+             return void 0 === xr ? null : `${or.eventType}: ${xr.label}`
+           }(ar, Er), fr = (0, mr.useMemo)((() => {
+             if (null === Ar || null === Cr || null === pr) return Kr;
+             if ("loading" === Kr.status) return Kr;
+             const rr = "loaded" === Kr.status ? Kr.data : null;
+             return {
+               status: "loaded",
+               data: BR(Cr.heatmapsByInterval, pr.intervalSeconds, rr, lr)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19714-L19730` → after: `L8217-L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8217-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8217-L8221) · [Before (L19714-L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19714-L19730)

```diff
-           }), [tt, ht])
-         }(bt, Tt, ht), (0, gt.g)(bt, Tt, ht), (0, Yt.jsxs)("div", {
-           ref: bt,
-           className: ft()("TouchInventoryKeys", {
-             NoAuraBar: 0 === At,
-             InventoryOpen: ht
-           }),
-           children: [(0, Yt.jsx)(Ht, {
-             touchKey: !0
-           }), (0, Yt.jsx)("div", {
-             className: ft()("TouchInventoryKey BagKey", {
-               Hidden: !pt,
-               HiddenByDeathScreen: Rt
-             }),
-             ...Ft.h,
-             children: (0, Yt.jsx)(zt, {
- ... (1 more removed lines; see GitHub link above)
+           }), [Ar, Cr, pr, Kr, lr]), Or = fr !== Kr && "error" === Kr.status, [kr, hr] = (0, mr.useState)(null), [cr, br] = (0, mr.useState)(!1), [Gr, tr] = (0, mr.useState)(!1), [er, Ir] = (0, mr.useState)(rd.b), [Mr, Jr] = (0, mr.useState)({
+             status: "none"
+           }), qr = (0, mr.useRef)(0), Hr = () => {
+             qr.current++, Jr({
+               status: "none"
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19732-L19760` → after: `L8223-L8234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8223-L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8223-L8234) · [Before (L19732-L19760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19732-L19760)

```diff
-           })]
-         })
-       })),
-       Ht = (0, Lt.memo)((function(tt) {
-         var pt, ht;
-         let {
-           touchKey: Lt = !1,
-           holdingItem: Rt = !1
-         } = tt;
-         const At = (0, Gt.d)(),
-           Ut = (0, et.k)(),
-           Tt = (0, nt.h)(),
-           Ot = Lt && null !== (pt = null === Tt || void 0 === Tt ? void 0 : Tt.opens) && void 0 !== pt ? pt : null;
-         return (0, Yt.jsx)("div", {
-           className: Lt ? ft()("TouchInventoryKey ShopKey", {
-             Hidden: !At || Ut,
- ... (13 more removed lines; see GitHub link above)
+           }, ur = "loaded" === Mr.status ? Mr.schematic : null, Tr = "loading" === Mr.status ? Rr("Reading the schematic...") : "error" === Mr.status ? Mr.message : null;
+           (0, mr.useEffect)((() => {
+             const rr = qr;
+             return () => {
+               rr.current++
+             }
+           }), []);
+           const Yr = rr => {
+               Sr(rr), Ur(null), hr(null), Hr()
+             },
+             sr = rr => {
+               md(rr) !== md(Er) && (Ur(rr), hr(null))
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19762-L19765` → after: `L8236-L8329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8236-L8329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8236-L8329) · [Before (L19762-L19765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19762-L19765)

```diff
-             showTouchTutorialPubSubId: "showShopTouchTutorial",
-             showRedDotPubSubId: "showShopIconRedDot",
-             goldDot: null !== (ht = null === Tt || void 0 === Tt ? void 0 : Tt.goldDot) && void 0 !== ht ? ht : null,
-             touchIconPosition: "topleft"
+             yr = Fr.some((rr => rr.gameCategoryId === nr));
+           (0, mr.useEffect)((() => {
+             "ready" !== Qr || null === nr || yr || (Sr(null), Ur(null), hr(null), Hr())
+           }), [Qr, nr, yr]);
+           const ir = (0, mr.useRef)(null);
+           qZ(Vr, dr, (rr => {
+             var Wr;
+             if ("heatmap" !== rr.key || "loading" === Qr) return !1;
+             const or = function(rr, Wr) {
+                 const or = rr.gameCategory;
+                 return null !== or && Wr.includes(or) ? {
+                   gameCategoryId: or,
+                   event: null === rr.eventType ? null : {
+                     eventType: rr.eventType,
+                     eventValue: rr.eventValue
+                   }
+ ... (78 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19767-L19875` → after: `L8331-L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8331-L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8331-L8338) · [Before (L19767-L19875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19767-L19875)

```diff
-         })
-       }));
- 
-     function Vt(tt) {
-       let {
-         player: pt
-       } = tt;
-       return pt.some((tt => null !== tt && kt.kd.includes(tt.name)))
-     }
- 
-     function ct(tt) {
-       tt.creative || Ot.g.getItem("LogInInventoryRedDotTutorialComplete") || (Vt(tt) ? (mt.m.bm("RedDotOpenInventoryIcon", !0), mt.m.bm("TouchTutorialOpenInventoryIcon", !0)) : (mt.m.bm("RedDotOpenInventoryIcon", !1), mt.m.bm("TouchTutorialOpenInventoryIcon", !1)))
-     }
-     const zt = (0, Lt.memo)((function(tt) {
-       let {
-         touchKey: pt = !1
- ... (93 more removed lines; see GitHub link above)
+         }
+         var DR = or(37);
+ 
+         function pR(rr) {
+           return `studioEventFlow:${rr}`
+         }
+ 
+         function KR(rr) {
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19877-L19994` → after: `L8340-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8340-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8340-L8364) · [Before (L19877-L19994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19877-L19994)

```diff
-           Xt = lt.name, st = lt.icon, dt = null !== (ut = lt.amount) && void 0 !== ut ? ut : 0, Wt = lt.attributes
-         }
-         const Pt = null === (pt = Wt) || void 0 === pt || null === (ht = pt.customAttributes) || void 0 === ht ? void 0 : ht.enchantmentTier,
-           gt = (0, bt.k)(Wt),
-           {
-             displayedAmt: Ft,
-             shown: nt
-           } = rt(Rt, dt, [qt, ot, It]),
-           vt = Xt && nt,
-           Zt = void 0 !== Yt && function(tt, pt) {
-             const {
-               enchantable: ht,
-               salvageable: Lt
-             } = Gt.gameBridge.latest("stationItems");
-             return "Enchanting Table" === tt ? !0 === ht[pt] : "Salvaging Table" === tt && !0 === Lt[pt]
-           }(Yt, Xt);
- ... (102 more removed lines; see GitHub link above)
+           const or = DR.g.getItem(pR(rr));
+           if ("object" !== typeof or || null === or) return lx;
+           return null !== (Wr = wx(JSON.stringify(or), (rr => rr)).shape) && void 0 !== Wr ? Wr : lx
+         }
+ 
+         function LR(rr) {
+           const [Wr, or] = (0, mr.useState)((() => ({
+             gameAnalyticsId: rr,
+             shape: KR(rr)
+           })));
+           let xr = Wr;
+           Wr.gameAnalyticsId !== rr && (xr = {
+             gameAnalyticsId: rr,
+             shape: KR(rr)
+           }, or(xr)), (0, mr.useEffect)((() => {
+             ! function(rr, Wr) {
+ ... (9 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L19996-L20006` → after: `L8366-L8376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8366-L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8366-L8376) · [Before (L19996-L20006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L19996-L20006)

```diff
-               return 0
-             }));
-             for (const tt of Lt) {
-               var rt, ft, Kt;
-               const {
-                 name: Lt,
-                 ranks: Rt,
-                 cosmetics: At
-               } = pt.byId[tt], Ut = [], Gt = null !== (rt = null === (ft = ht[tt]) || void 0 === ft || null === (Kt = ft.tags) || void 0 === Kt ? void 0 : Kt.flatMap((tt => 0 === tt.length ? tt : [...tt, String.fromCharCode(8198)]))) && void 0 !== rt ? rt : [];
-               Ut.push(...Gt), Ut.push(...(0, It.x)(Rt, Lt, (null === At || void 0 === At ? void 0 : At.nameColour) === bt.e || null === At || void 0 === At ? void 0 : At.nameColour)), et[tt] ??= {}, et[tt].name = Ut
-             }
+             }))
+           }), []);
+           return [xr.shape, Vr]
+         }
+         const lR = "24h",
+           QR = {
+             "1h": "studio:ccuPeriod1h",
+             "24h": "studio:ccuPeriod24h",
+             "7d": "studio:ccuPeriod7d",
+             "30d": "studio:ccuPeriod30d"
+           };
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20008-L20023` → after: `L8378-L8510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8378-L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8378-L8510) · [Before (L20008-L20023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20008-L20023)

```diff
-             function it(tt, ht) {
-               if (et[tt] && void 0 !== et[tt][ht]) {
-                 if ("name" === ht) {
-                   const {
-                     name: Lt,
-                     cosmetics: Rt
-                   } = pt.byId[tt];
-                   return (0, Dt.jsxs)("div", {
-                     className: "PlayerPfpAndName",
-                     children: [Rt && (0, Dt.jsx)(ot.d, {
-                       cosmetics: Rt
-                     }), " ", (0, Dt.jsx)(At.c, {
-                       text: et[tt][ht],
-                       friendBadgeFor: (0, qt.e)(Lt, Ut) ? Lt : void 0
-                     })]
-                   })
+         function FR(rr) {
+           var Wr, or, xr, Vr;
+           let {
+             game: Zr,
+             statRequest: dr,
+             onStatRequestApplied: gr,
+             answerId: Xr
+           } = rr;
+           const {
+             t: nr
+           } = (0, Br.v)(), Sr = (0, mr.useCallback)((rr => ux(rr, nr)), [nr]), {
+             userContext: Er,
+             isUserContextUpdating: Ur
+           } = (0, Nr.d)(), zr = !Ur, [Dr, Kr] = (0, mr.useState)(lR), [Lr, lr] = (0, mr.useState)(Tx), [Qr, Fr] = (0, mr.useState)(Tx), [ar, Cr] = (0, mr.useState)(null), [Ar, fr] = (0, mr.useState)(null), [Or, kr] = LR(Zr.gameAnalyticsId), [hr, cr] = (0, mr.useState)(Tx), [Gr, t … [truncated]
+             absolute: mm(rr),
+             emptySeries: xm(rr)
+ ... (117 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20029-L20032` → after: `L8513-L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8513-L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8513-L8529) · [Before (L20029-L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20029-L20032)

```diff
-               return ""
-             }
-             const Yt = Object.keys(tt).filter((pt => !0 !== tt[pt].hidden)).map((pt => {
-               var ht;
+             }))), [RW, gW, nr]),
+             EW = "loaded" === WW.status ? WW.data : null,
+             BW = yZ(EW, Ar),
+             NW = ix({
+               events: EW,
+               picks: Qr,
+               onPicksChange: Fr,
+               keepMissingPick: !1,
+               addLabel: nr("Add line"),
+               canAdd: rr => iZ(BW, rr),
+               mw: rr => {
+                 fr(PZ(BW, rr))
+               }
+             }),
+             UW = (0, mr.useMemo)((() => BW.map((rr => {
+               var Wr, or, mr;
+ ... (1 more added lines; see GitHub link above)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20034-L20040` → after: `L8531-L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8531-L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8531-L8536) · [Before (L20034-L20040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20034-L20040)

```diff
-                 key: pt,
-                 header: (0, Dt.jsx)("div", {
-                   className: "LobbyLeaderboardHeaderText",
-                   children: (0, Dt.jsx)(At.c, {
-                     text: null !== (ht = tt[pt].displayName) && void 0 !== ht ? ht : ""
-                   })
-                 })
+                 label: sZ(rr, nr),
+                 colour: YZ(rr.colourIndex, oW.dropoff),
+                 curve: null === xr ? null : (0, xW.W)(xr.eventCounts, xr.maxBucketMinute),
+                 XM: () => {
+                   fr(jZ(BW, rr))
+                 }
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20042-L20059` → after: `L8538-L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8538-L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8538-L8642) · [Before (L20042-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20042-L20059)

```diff
-             }));
-             return (0, Dt.jsx)("div", {
-               ref: Gt,
-               className: "LobbyLeaderboard",
-               children: (0, Dt.jsx)(Qt.c, {
-                 columns: Yt,
-                 rows: Lt,
-                 getRowKey: tt => tt,
-                 renderRow: ht => {
-                   const Lt = ht !== pt.localId;
-                   return (0, Dt.jsx)(Ct, {
-                     playerId: ht,
-                     playerName: pt.byId[ht].name,
-                     isOtherPlayer: Lt,
-                     opensProfileCard: (0, Tt.k)(Lt, pt.byId[ht].name, Ut),
-                     lobbyLeaderboardInfo: tt,
- ... (2 more removed lines; see GitHub link above)
+             }))), [EW, BW, nr]);
+           return (0, wr.jsx)("div", {
+             className: "StudioMetricsTab AnimFadeIn",
+             children: (0, wr.jsxs)("div", {
+               className: "StudioMetricsTabBody",
+               children: [(0, wr.jsx)(nm, {
+                 gameAnalyticsId: Zr.gameAnalyticsId
+               }), zr && (0, wr.jsxs)(wr.Fragment, {
+                 children: [(0, wr.jsxs)(To, {
+                   title: nr("Event Count"),
+                   id: Lo.eventCount,
+                   children: [(0, wr.jsx)("p", {
+                     className: "StudioMetricsSectionNote",
+                     children: nr("Events are refreshed every few hours.")
+                   }), (0, wr.jsx)("div", {
+                     className: "StudioMetricsCharts",
+ ... (89 more added lines; see GitHub link above)
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20061-L20091` → after: `L8644-L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8644-L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8644-L8656) · [Before (L20061-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20061-L20091)

```diff
-                 }
-               })
-             })
-           }()
-         })
-       })
-     }));
- 
-     function Ct(tt) {
-       let {
-         playerId: pt,
-         playerName: ht,
-         isOtherPlayer: Rt,
-         opensProfileCard: At,
-         lobbyLeaderboardInfo: bt,
-         getPlayerValue: Gt,
- ... (15 more removed lines; see GitHub link above)
+                 }), (0, wr.jsx)(To, {
+                   title: nr("Heatmaps"),
+                   id: Lo.heatmaps,
+                   children: (0, wr.jsx)("div", {
+                     className: "StudioMetricsCharts",
+                     children: (0, wr.jsx)(UR, {
+                       game: Zr,
+                       statRequest: dr,
+                       onStatRequestApplied: gr
+                     })
+                   })
+                 })]
+               })]
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20094-L20107` → after: `L8716-L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8716-L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8716-L8721) · [Before (L20094-L20107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20094-L20107)

```diff
-         },
-         Qt = () => ({
-           ...(0, Tt.h)(pt, ht),
-           showLocation: !1,
-           status: null,
-           extraActions: [It],
-           moderationActions: null === ht ? [] : (0, Kt.e)(ht),
-           friendRequestSource: "leaderboard"
-         });
-       return (0, Dt.jsxs)("tr", {
-         ref: ot,
-         "data-pad-focusable": At || void 0,
-         [mt.f]: At || void 0,
-         onClick: At ? () => {
+         }
+         const kR = 3;
+ 
+         function hR(rr) {
+           const Wr = rr.trimEnd(),
+             or = /^ {0,3}(#{1,6})(?:\s+(.*))?$/.exec(Wr);
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20109-L20130` → after: `L8723-L8797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8723-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8723-L8797) · [Before (L20109-L20130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20109-L20130)

```diff
-           mt.e.toggle(ot, {
-             ...Qt(),
-             anchor: null !== (tt = ot.current.querySelector(".PlayerPfpAndName")) && void 0 !== tt ? tt : ot.current
-           })
-         } : void 0,
-         onContextMenu: At ? tt => {
-           (0, Ot.c)(ot, tt, Qt(), it.b.get("isTouchScreen"))
-         } : void 0,
-         onPointerDown: At ? tt => {
-           (0, rt.d)(tt, (() => (0, Tt.h)(pt, ht).playerSocialPreview))
-         } : void 0,
-         children: [Object.keys(bt).map((tt => !0 === bt[tt].hidden ? null : (0, Dt.jsxs)("td", {
-           className: et()("LobbyLeaderboardValue SmallTextBold", {
-             LobbyLeaderboardValueHighlighted: !Rt
-           }),
-           children: [(0, Dt.jsx)("div", {
- ... (6 more removed lines; see GitHub link above)
+           if (null !== or) return {
+             text: cR(null !== (mr = or[2]) && void 0 !== mr ? mr : ""),
+             isBold: !1,
+             style: or[1]
+           };
+           const xr = /^\s*(\*\*|__)(.+?)\1(?:\s*:)?$/.exec(Wr);
+           return null !== xr && (xr[2].trim().split(/\s+/).length <= kR || eR.has(tR(xr[2]))) ? {
+             text: xr[2],
+             isBold: !0,
+             style: "bold"
+           } : null
+         }
+ 
+         function cR(rr) {
+           let Wr = rr.length;
+           for (; Wr > 0 && "#" === rr[Wr - 1];) Wr--;
+ ... (59 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20132-L20163` → after: `L8799-L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8799-L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8799-L8805) · [Before (L20132-L20163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20132-L20163)

```diff
-           })]
-         }, tt))), Rt && !At && (0, Dt.jsx)(kt.d, {
-           className: "LobbyLeaderboardRowFloatingActions",
-           triggerElementRef: ot,
-           options: [{
-             icon: It.icon,
-             text: It.text,
-             onPointerDown: It.onClick
-           }, ...null === ht || Bt.featureFlags.useSocialFeatures ? [] : (0, ft.c)(null, ht)]
-         })]
-       })
-     }
-   },
-   40608: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => mt
- ... (16 more removed lines; see GitHub link above)
+           }
+           const Vr = (1 === or ? rr.slice(Wr, xr) : rr.slice(xr + 1, Wr + 1)).trim();
+           return "" === Vr || Vr.includes("\u2026") || 0 !== mr ? null : Vr
+         }
+         const jR = {
+             bigger: "bigger = lasts longer",
+             smaller: "smaller = ends sooner"
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20165-L20168` → after: `L8807-L8809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8807-L8809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8807-L8809) · [Before (L20165-L20168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20165-L20168)

```diff
-           next: null
-         } : pt.ok ? {
-           message: {
-             key: Ut[tt.type]
+           rg = {
+             bigger: "bigger = waits longer",
+             smaller: "smaller = waits less"
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20170-L20173` → after: `L8811-L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8811-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8811-L8813) · [Before (L20170-L20173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20170-L20173)

```diff
-           next: ht
-         } : {
-           message: {
-             fromServer: pt.message
+           Wg = {
+             bigger: "bigger = happens more often",
+             smaller: "smaller = happens less often"
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20175-L20208` → after: `L8815-L8872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8815-L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8815-L8872) · [Before (L20175-L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20175-L20208)

```diff
-           next: null
-         }
-       }(tt, await (0, At.h)(tt), pt())
-     }
- 
-     function et(tt) {
-       return {
-         kind: "act",
-         icon: "gavel",
-         text: "lobbyManageEntry:ban",
-         destructive: !0,
-         confirm: "lobbyManageEntry:banConfirm",
-         analyticsClick: {
-           id: "lobby_manage.ban",
-           value: "profile_card"
-         },
- ... (18 more removed lines; see GitHub link above)
+           og = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+         function mg(rr) {
+           return rr.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+         }
+ 
+         function xg(rr) {
+           const Wr = mg(rr);
+           return /^(?:cost|price)$/.test(Wr.at(-1)) ? {
+             bigger: "bigger = costs more",
+             smaller: "smaller = costs less"
+           } : /^(?:need|needed|required)$/.test(Wr[0]) || /^(?:needed|required)$/.test(Wr.at(-1)) ? {
+             bigger: "bigger = players need more",
+             smaller: "smaller = players need less"
+           } : null
+         }
+ ... (42 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20210-L20212` → after: `L8874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8874) · [Before (L20210-L20212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20210-L20212)

```diff
-         }(tt)))
-       }
-     }
+         }
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20214-L20249` → after: `L8876-L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8876-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8876-L8907) · [Before (L20214-L20249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20214-L20249)

```diff
-     function kt(tt, pt) {
-       if (null === tt) return [];
-       const ht = [],
-         Lt = function(tt, pt) {
-           var ht, Lt;
-           return null !== (ht = null !== (Lt = tt.here.find((tt => tt.name === pt))) && void 0 !== Lt ? Lt : tt.away.find((tt => tt.name === pt))) && void 0 !== ht ? ht : null
-         }(tt, pt);
-       var At, Ut;
-       null !== Lt && void 0 !== Lt && Lt.can.kick && ht.push((At = pt, Ut = Lt.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
-         destructive: !1,
-         confirm: null,
-         analyticsClick: {
-           id: "lobby_manage.kick",
- ... (20 more removed lines; see GitHub link above)
+         function gg(rr, Wr) {
+           const or = jV(rr);
+           if (function(rr, Wr) {
+               const or = new RegExp(`^\\s*${jV(rr)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+               return [...Wr.matchAll(/\bsetTimeout\s*\(/g)].some((rr => {
+                 const mr = function(rr, Wr) {
+                   let or = 0,
+                     mr = null,
+                     xr = -1;
+                   for (let Vr = Wr; Vr < rr.length; Vr++) {
+                     const Wr = rr[Vr];
+                     if (null !== mr) "\\" === Wr ? Vr++ : Wr === mr && (mr = null);
+                     else if ('"' === Wr || "'" === Wr || "`" === Wr) mr = Wr;
+                     else if ("([{".includes(Wr)) or++;
+                     else if (")]}".includes(Wr)) {
+                       if (0 === or) return -1 === xr ? null : rr.slice(xr + 1, Vr);
+ ... (16 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20251-L20305` → after: `L8909-L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8909-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8909-L8910) · [Before (L20251-L20305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20251-L20305)

```diff
-       }), ht
-     }
- 
-     function mt(tt) {
-       var pt;
-       return kt(null !== (pt = Lt.d.get("lobbyManage")) && void 0 !== pt ? pt : null, tt)
-     }
-   },
-   40610: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => kt,
-       h: () => Gt
-     });
-     var Lt = ht(1797),
-       Rt = ht(2419),
-       At = ht(2391);
- ... (39 more removed lines; see GitHub link above)
+ 
+         function Xg(rr, Wr) {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20307-L20333` → after: `L8912-L8953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8912-L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8912-L8953) · [Before (L20307-L20333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20307-L20333)

```diff
-           const Rt = null !== tt && void 0 !== tt ? tt : {
-               requestId: -1,
-               ok: !1,
-               message: et
-             },
-             At = (null !== (Lt = this.pending.get(pt)) && void 0 !== Lt ? Lt : 1) - 1;
-           At > 0 ? this.pending.set(pt, At) : this.pending.delete(pt);
-           const bt = !Rt.ok || Rt.message.length > 0 ? Rt.message : null === ht ? null : [ht];
-           return null !== bt && this.statuses.set(pt, {
-             ok: Rt.ok,
-             text: bt,
-             until: Date.now() + 4e3
-           }), this.onChange(), Rt
-         }))
-       }
-       show(tt, pt) {
- ... (11 more removed lines; see GitHub link above)
+           return null !== (or = function(rr, Wr, or) {
+             const mr = `${jV(rr)}(?![\\w$])`,
+               xr = rr => (0, yV.g)(rr, new RegExp(mr), yV.n).length > 0;
+             for (const Vr of (0, yV.g)(Wr, new RegExp(mr, "g"), yV.n)) {
+               const mr = Wr.slice(0, Vr.index),
+                 Zr = Wr.slice(Vr.index + rr.length),
+                 dr = (0, yV.g)(mr, HR, (0, yV.j)("<>=!"))[0];
+               if (void 0 !== dr && TR.test(Zr)) {
+                 const Vr = dr[1],
+                   Rr = PR(Wr, mr.length - dr[0].length - 1, -1);
+                 if (null !== Rr && !xr(Rr)) {
+                   const Wr = Vr.startsWith(">") && iR(rr) && yR.test(Rr);
+                   return Rg(rr, `${Rr} ${Vr} ${rr}`, Vr.startsWith("<"), Wr, Rr, or, Vg.test(Zr))
+                 }
+               }
+               const Rr = uR.exec(Zr);
+ ... (26 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20335` → after: `L8955-L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8955-L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8955-L8961) · [Before (L20335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20335)

```diff
-           tt = Math.min(null !== (pt = tt) && void 0 !== pt ? pt : 1 / 0, ht.until)
+           const or = rr.trim(),
+             mr = null === (Wr = /^\((.*)\)$/.exec(or)) || void 0 === Wr ? void 0 : Wr[1];
+           if (void 0 === mr) return or;
+           let xr = 0;
+           for (const Vr of mr)
+             if (xr += "(" === Vr ? 1 : ")" === Vr ? -1 : 0, xr < 0) return or;
+           return mr.trim()
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20337-L20343` → after: `L8963-L8972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8963-L8972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8963-L8972) · [Before (L20337-L20343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20337-L20343)

```diff
-         return tt
-       }
-       statusOf(tt, pt) {
-         const ht = this.statuses.get(tt);
-         return !ht || ht.until <= pt ? null : {
-           ok: ht.ok,
-           text: ht.text
+         const zg = {
+             sendMessage: 1,
+             broadcastMessage: 0,
+             sendFlyingMiddleMessage: 1,
+             sendTopRightHelper: 2
+           },
+           Dg = new Set(["giveItem", "applyEffect"]);
+ 
+         function pg(rr) {
+           return rr.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20395-L20560` → after: `L8975-L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8975-L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8975-L8988) · [Before (L20395-L20560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20395-L20560)

```diff
-     function Ut(tt, pt) {
-       const ht = tt.here.find((tt => tt.name === pt));
-       if (ht) return {
-         section: "here",
-         player: ht
-       };
-       const Lt = tt.banned.find((tt => tt.name === pt));
-       if (Lt) return {
-         section: "banned",
-         bannedAt: Lt.at
-       };
-       const Rt = tt.away.find((tt => tt.name === pt));
-       return Rt ? {
-         section: "away",
-         player: Rt
-       } : {
- ... (150 more removed lines; see GitHub link above)
+         function Kg(rr, Wr) {
+           const or = [];
+           let mr = 0,
+             xr = null,
+             Vr = Wr;
+           for (let Zr = Wr; Zr < rr.length; Zr++) {
+             const Wr = rr[Zr];
+             if (null !== xr) "\\" === Wr ? Zr++ : Wr === xr && (xr = null);
+             else if ('"' === Wr || "'" === Wr || "`" === Wr) xr = Wr;
+             else if ("([{".includes(Wr)) mr++;
+             else if (")]}".includes(Wr)) {
+               if (0 === mr) return or.push(rr.slice(Vr, Zr).trim()), or;
+               mr--
+             } else "," === Wr && 0 === mr && (or.push(rr.slice(Vr, Zr).trim()), Vr = Zr + 1)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20562-L20733` → after: `L8990-L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8990-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L8990-L9036) · [Before (L20562-L20733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20562-L20733)

```diff
-         }]
-       }));
-       return (0, qt.jsx)("div", {
-         className: Rt()("PostMatchScoreboard", {
-           SingleTable: 1 === ht.length
-         }),
-         children: ht.map((tt => (0, qt.jsx)(Dt, {
-           view: pt,
-           group: tt.group
-         }, tt.key)))
-       })
-     }
- 
-     function Dt(tt) {
-       var pt;
-       let {
- ... (156 more removed lines; see GitHub link above)
+           return null
+         }
+ 
+         function Lg(rr, Wr) {
+           var or, mr, xr, Vr;
+           const Zr = null !== (or = null !== (mr = null === (xr = /^\[\s*(.*?)\s*\]$/.exec(null !== rr && void 0 !== rr ? rr : "")) || void 0 === xr ? void 0 : xr[1]) && void 0 !== mr ? mr : rr) && void 0 !== or ? or : "",
+             dr = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(Zr);
+           return null !== dr ? dr[2] : null !== (Vr = Wr.get(Zr)) && void 0 !== Vr ? Vr : null
+         }
+ 
+         function lg(rr) {
+           const Wr = /\bapi\.\w+\s*\(/.exec(rr);
+           return null === Wr ? null : Kg(rr, Wr.index + Wr[0].length)
+         }
+ 
+         function Qg(rr, Wr, or, mr) {
+ ... (31 more added lines; see GitHub link above)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20735-L20922` → after: `L9038-L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9038-L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9038-L9056) · [Before (L20735-L20922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20735-L20922)

```diff
-             const tt = null !== (ht = Lt.team) && void 0 !== ht ? ht : "";
-             let Rt = pt.get(tt);
-             void 0 === Rt && (Rt = {
-               team: tt,
-               colour: Lt.colour,
-               won: !1,
-               rows: []
-             }, pt.set(tt, Rt)), Rt.won ||= Lt.won, Rt.rows.push(Lt)
-           }
-           return [...pt.values()]
-         }(bt) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: bt
-         }];
- ... (172 more removed lines; see GitHub link above)
+             const Wr = Sr[1],
+               xr = Kg(rr, Sr.index + Sr[0].length);
+             if (null === xr) continue;
+             const Vr = Object.hasOwn(zg, Wr) ? zg[Wr] : void 0;
+             if (void 0 !== Vr) {
+               var gr;
+               const rr = Lg(xr[Vr], dr),
+                 mr = null === rr ? void 0 : (null !== (gr = or.messages) && void 0 !== gr ? gr : []).find((or => {
+                   var mr;
+                   const xr = void 0 === or.line || null === (mr = /\bapi\.(\w+)/.exec(or.line)) || void 0 === mr ? void 0 : mr[1];
+                   return Bg(or.where) === Zr && !or.text.includes("\u2026") && pg(or.text) === pg(rr) && (void 0 === xr || xr === Wr)
+                 }));
+               var Xr;
+               if (void 0 !== mr) return {
+                 where: mr.where,
+                 line: null !== (Xr = mr.line) && void 0 !== Xr ? Xr : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20924-L20989` → after: `L9058-L9068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9058-L9068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9058-L9068) · [Before (L20924-L20989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L20924-L20989)

```diff
-           },
-           children: [(0, Ut.jsxs)("div", {
-             className: "QTETimedClickCircleContainer",
-             children: [(0, Ut.jsxs)("svg", {
-               className: "QTETimedClickCircularProgress",
-               viewBox: "0 0 200 200",
-               children: [(0, Ut.jsx)("circle", {
-                 className: "QTETimedClickProgressTrack",
-                 cx: "100",
-                 cy: "100",
-                 r: 90,
-                 fill: "none",
-                 strokeWidth: "12"
-               }), (0, Ut.jsx)("circle", {
-                 className: "QTETimedClickProgressArc",
-                 cx: "100",
- ... (50 more removed lines; see GitHub link above)
+             if (!Dg.has(Wr)) continue;
+             const Er = xr.flatMap((rr => {
+                 const Wr = Lg(rr, dr);
+                 return null === Wr ? [] : [Wr]
+               })),
+               Br = 0 === Er.length ? void 0 : (null !== (Rr = or.calls) && void 0 !== Rr ? Rr : []).find((rr => rr.name === Wr && Bg(rr.where) === Zr && rr.strings.join("\n") === Er.join("\n") && (void 0 === rr.line || Qg(xr[0], rr.line, Zr, or)) && (mr || void 0 === rr.line || k … [truncated]
+             var nr;
+             if (void 0 !== Br) return {
+               where: Br.where,
+               line: null !== (nr = Br.line) && void 0 !== nr ? nr : null,
+               text: Br.strings.join(", ")
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21055-L21127` → after: `L9071-L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9071-L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9071-L9093) · [Before (L21055-L21127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21055-L21127)

```diff
-         }), [ft]), (0, Ut.jsxs)("div", {
-           className: "QTEPrecisionBarWrapper",
-           style: {
-             ...!(0, rt.I)(kt) && {
-               "--scale": kt
-             },
-             ...!(0, rt.I)(mt) && {
-               "--rotation": `${mt}deg`
-             }
-           },
-           children: [et && (0, Ut.jsx)(At.c, {
-             text: [{
-               icon: et
-             }],
-             className: "QTEPrecisionBarIcon"
-           }), (0, Ut.jsxs)("div", {
- ... (57 more removed lines; see GitHub link above)
+           return null
+         }
+         const ag = /^\s*api\.\w+\s*\(/,
+           Cg = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+         function Ag(rr) {
+           const Wr = ag.exec(rr);
+           if (null === Wr) return !1;
+           const or = fg(rr, Wr[0].length);
+           return null !== or && /^\s*;?\s*(?:\/\/.*)?$/.test(rr.slice(or + 1))
+         }
+ 
+         function fg(rr, Wr) {
+           let or = 0,
+             mr = null;
+           for (let xr = Wr; xr < rr.length; xr++) {
+ ... (7 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21345-L21394` → after: `L9096-L9097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9096-L9097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9096-L9097) · [Before (L21345-L21394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21345-L21394)

```diff
-         })]
-       })
-     }
- 
-     function Tt(tt) {
-       let {
-         ownedSchematics: pt,
-         currentWorldSchematicId: ht,
-         onClose: Lt
-       } = tt;
-       Rt.NotificationProvider.showCustomPopup({
-         body: tt => (0, et.jsx)(mt, {
-           ownedSchematics: pt,
-           currentWorldSchematicId: ht,
-           onClose: tt
-         }),
- ... (34 more removed lines; see GitHub link above)
+           return null
+         }
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21396-L21399` → after: `L9099-L9102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9099-L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9099-L9102) · [Before (L21396-L21399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21396-L21399)

```diff
-       function Pt() {
-         const tt = null !== rt && void 0 !== rt ? rt : "Rested Speed";
-         et.gameBridge.send("wakeUp", jt ? tt : null), ut.current = null, ht(!1), Qt(null), Dt(1), Ct(!1), lt(!1)
-       }
+         function wg(rr) {
+           const Wr = rr.replace(/\/\/.*$/, "").trim();
+           return Cg.test(Wr) && !/[{;]$/.test(Wr)
+         }
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21401-L21627` → after: `L9104-L9120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9104-L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9104-L9120) · [Before (L21401-L21627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21401-L21627)

```diff
-       function gt() {
-         return !Mt && (Pt(), !0)
-       }
-       return (0, Rt.e)("PlayerPhysicsTypeUpdate", (tt => {
-         tt !== ut.current && (ut.current = tt, tt === bt.o.SLEEPING ? (dt.current || (Xt.current = et.gameBridge.lookup("cameraZoom", null), dt.current = !0), st.current = !0, et.gameBridge.send("setCameraZoom", 3), ht(!0), Dt(function() {
-           for (const tt of et.gameBridge.lookup("blocksStandingOn", null)) {
-             if (Ot.e.leafBeds.includes(tt)) return console.log(`Found leaf bed: ${tt}`), 1;
-             if (Ot.e.woolBeds.includes(tt)) return console.log(`Found woold bed: ${tt}`), 2;
-             if (Ot.e.strongBeds.includes(tt)) return console.log(`Found strong bed ${tt}`), 3
-           }
-           return 1
-         }())) : (dt.current = !1, ht(!1), Qt(null), Dt(1)))
-       })), (0, At.useEffect)((() => () => {
-         (0, Gt.u)(It)
-       }), []), (0, At.useEffect)((() => {
-         pt ? (0, Gt.x)(It) : ((0, Gt.u)(It), st.current && (et.gameBridge.send("setCameraZoom", Xt.current), st.current = !1))
- ... (211 more removed lines; see GitHub link above)
+         function Og(rr, Wr, or) {
+           var mr, xr;
+           if (!Dg.has(null !== (mr = ug(rr)) && void 0 !== mr ? mr : "") || null === Wr.line) return !0;
+           const Vr = lg(rr),
+             Zr = yg(null !== (xr = null === or || void 0 === or ? void 0 : or.constants) && void 0 !== xr ? xr : []);
+           return null !== Vr && kg(Vr, Wr.line, Zr)
+         }
+ 
+         function kg(rr, Wr, or) {
+           var mr, xr;
+           let Vr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           const Zr = lg(Wr);
+           if (null === Zr) return !1;
+           const dr = null !== (mr = hg[null !== (xr = ug(Wr)) && void 0 !== xr ? xr : ""]) && void 0 !== mr ? mr : [],
+             Rr = rr => {
+               var Wr;
+ ... (1 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21629-L21645` → after: `L9122-L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9122-L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9122-L9127) · [Before (L21629-L21645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21629-L21645)

```diff
-           let Lt = 0;
-           const Rt = () => {
-             cancelAnimationFrame(Lt), Lt = requestAnimationFrame((() => {
-               Lt = requestAnimationFrame(ht)
-             }))
-           };
-           ht(), Kt = ht, window.addEventListener("resize", Rt);
-           const At = (0, Gt.h)(ht),
-             bt = new ResizeObserver(ht);
-           return bt.observe(pt), () => {
-             bt.disconnect(), At(), window.removeEventListener("resize", Rt), cancelAnimationFrame(Lt), Kt = null, it = null, qt = []
-           }
-         }), []), (0, Lt.useEffect)((() => {
-           const tt = (0, At.h)("turnSoundCues", Mt),
-             pt = (0, Ut.b)(Bt);
-           return () => {
- ... (1 more removed lines; see GitHub link above)
+           for (let nr = 1; nr < Math.max(rr.length, Zr.length); nr++) {
+             var gr, Xr;
+             const Wr = null !== (gr = rr[nr]) && void 0 !== gr ? gr : dr[nr],
+               mr = null !== (Xr = Zr[nr]) && void 0 !== Xr ? Xr : dr[nr];
+             if (void 0 === Wr || void 0 === mr) return !1;
+             if ((!Vr || null === Lg(Wr, or)) && Rr(Wr) !== Rr(mr)) return !1
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21647-L21667` → after: `L9129-L9145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9129-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9129-L9145) · [Before (L21647-L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21647-L21667)

```diff
-         }), []), (0, mt.jsx)("div", {
-           ref: tt,
-           className: "SoundDirections",
-           children: ft.map(((tt, pt) => (0, mt.jsx)("div", {
-             ref: pt => {
-               tt.o_ = pt
-             },
-             className: "SoundCue SoundCueIdle"
-           }, pt)))
-         })
-       })),
-       jt = (0, Lt.memo)((function() {
-         const {
-           clientEscMenuOptions: tt
-         } = (0, Rt.l)(["clientEscMenuOptions"]);
-         return tt.showSoundDirections ? (0, mt.jsxs)(mt.Fragment, {
- ... (5 more removed lines; see GitHub link above)
+           return !0
+         }
+         const hg = {
+             giveItem: [void 0, void 0, "1"]
+           },
+           cg = {
+             giveItem: 1,
+             applyEffect: 1
+           },
+           bg = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+           Gg = /`([^`\n]+)`/g,
+           tg = 1e3;
+         const eg = 4,
+           Ig = 2,
+           vg = 50;
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21669-L21786` → after: `L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9147) · [Before (L21669-L21786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21669-L21786)

```diff
-           return null === (tt = et.gameBridge.latest("localPlayerAlive")) || void 0 === tt || tt
-         }));
-         return (0, kt.b)("localPlayerAliveSet", pt), (0, Gt.f)(!tt), null
-       }))
-   },
-   40765: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => ft,
-       g: () => rt,
-       k: () => ot,
-       l: () => it,
-       o: () => qt,
-       r: () => Kt,
-       v: () => Ot
-     });
-     var Lt = ht(64),
- ... (102 more removed lines; see GitHub link above)
+           return rr.length <= 1 ? null !== (Wr = rr[0]) && void 0 !== Wr ? Wr : "" : `${rr.slice(0,-1).join(", ")} and ${rr[rr.length-1]}`
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21788-L21979` → after: `L9149-L9223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9149-L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9149-L9223) · [Before (L21788-L21979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21788-L21979)

```diff
-       }
-     }
- 
-     function ot(tt, pt) {
-       return tt.filter((tt => null !== tt)).slice(0, pt.length).map(((tt, ht) => {
-         const Rt = pt[ht];
-         return (0, Tt.jsx)(Lt.Fragment, {
-           children: tt.render(Rt)
-         }, `${tt.id}:${Rt}`)
-       }))
-     }
-   },
-   7243: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Ut
-     });
- ... (176 more removed lines; see GitHub link above)
+         const Jg = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+         function qg(rr) {
+           return new Set(rr.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((rr => "" === rr || Jg.has(rr) ? [] : /^(?:minutes?|mins?)$/.test(rr) ? ["min"] : /^(?:seconds?|secs?)$/.test(rr) ? ["sec"] : [rr.length > 3 &&  … [truncated]
+         }
+ 
+         function Hg(rr, Wr) {
+           let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+           const mr = qg(rr),
+             xr = qg(Wr);
+           return mr.size >= 2 && mr.size >= or * xr.size && [...mr].every((rr => xr.has(rr)))
+         }
+ 
+         function ug(rr) {
+           var Wr, or;
+           return void 0 === rr ? null : null !== (Wr = null === (or = /\bapi\.(\w+)/.exec(rr)) || void 0 === or ? void 0 : or[1]) && void 0 !== Wr ? Wr : null
+ ... (59 more added lines; see GitHub link above)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L21981-L22023` → after: `L9225-L9235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9225-L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9225-L9235) · [Before (L21981-L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L21981-L22023)

```diff
-         })]
-       })
-     }
- 
-     function Yt(tt) {
-       let {
-         target: pt,
-         placement: ht,
-         boxRef: Lt,
-         className: Gt,
-         spotlight: kt = !0,
-         spotlightMargin: mt = It,
-         children: Tt
-       } = tt;
-       const {
-         getArrowProps: rt,
- ... (27 more removed lines; see GitHub link above)
+         }
+ 
+         function WX(rr) {
+           const Wr = new Map;
+           for (const {
+               name: Vr
+             }
+             of rr) {
+             var or, mr, xr;
+             const rr = null !== (or = null === (mr = rX(Vr)) || void 0 === mr ? void 0 : mr.key) && void 0 !== or ? or : Vr;
+             Wr.set(rr, (null !== (xr = Wr.get(rr)) && void 0 !== xr ? xr : 0) + 1)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L22025-L22152` → after: `L9237-L9238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9237-L9238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9237-L9238) · [Before (L22025-L22152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L22025-L22152)

```diff
-         }), [tt, pt]), ht
-       }(pt, kt);
-       (0, At.useEffect)((() => {
-         null === qt || void 0 === qt || qt()
-       }), [ot, qt]), (0, At.useEffect)((() => {
-         if (kt || !pt || !qt) return;
-         const tt = new ResizeObserver((() => {
-           qt()
-         }));
-         return tt.observe(pt), pt.parentElement && tt.observe(pt.parentElement), () => {
-           tt.disconnect()
-         }
-       }), [pt, kt, qt]), (0, At.useEffect)((() => {
-         kt && (null === pt || void 0 === pt || pt.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
- ... (112 more removed lines; see GitHub link above)
+           return Wr
+         }
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L22154-L22187` → after: `L9240-L9243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9240-L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9240-L9243) · [Before (L22154-L22187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L22154-L22187)

```diff
-     function et(tt) {
-       return At.add(tt), () => {
-         At.delete(tt)
-       }
-     }
-   },
-   40850: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => bt
-     });
-     var Lt = ht(11334),
-       Rt = ht(2444),
-       At = ht(1760);
- 
-     function bt(tt) {
-       (0, Rt.b)("shotDamageToShow", tt);
- ... (18 more removed lines; see GitHub link above)
+         function oX(rr, Wr) {
+           var or;
+           const mr = null === (or = rX(rr)) || void 0 === or ? void 0 : or.key;
+           return void 0 !== mr && 1 === Wr.get(mr) ? mr : null
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L22197-L22208` → after: `L9246-L9248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9246-L9248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9246-L9248) · [Before (L22197-L22208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L22197-L22208)

```diff
-     function bt(tt) {
-       let {
-         pressesOnPointerDown: pt = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const ht = (0, Lt.useRef)(tt);
-       ht.current = tt;
-       const At = (0, Lt.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: pt,
-         release: () => {
-           ht.current()
+         function mX(rr) {
+           const Wr = rr.trim();
+           return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Wr) ? Number(Wr.replace(/_/g, "")) : null
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L22210-L22258` → after: `L9250-L9258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9250-L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9250-L9258) · [Before (L22210-L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L22210-L22258)

```diff
-       });
-       (0, Lt.useEffect)((() => {
-         const tt = At.current;
-         return () => {
-           Rt.delete(tt), tt.ids.clear()
-         }
-       }), []);
-       const bt = tt => {
-         const pt = At.current;
-         for (const ht of Array.from(tt.changedTouches)) pt.ids.delete(ht.identifier);
-         0 === pt.ids.size && Rt.delete(pt)
-       };
-       return {
-         onTouchStart: tt => {
-           const pt = At.current;
-           pt.element = tt.currentTarget;
- ... (33 more removed lines; see GitHub link above)
+ 
+         function xX(rr) {
+           const {
+             name: Wr,
+             value: or,
+             declaredWith: mr,
+             isOwnLine: xr
+           } = rr;
+           if (void 0 === mr || !0 !== xr || or.includes("\u2026") || /^["'`]/.test(or)) return null;
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L22260-L22524` → after: `L9260-L9276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9260-L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9260-L9276) · [Before (L22260-L22524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L22260-L22524)

```diff
-           ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
-             endsAt: tt,
-             value: Lt
-           }))
-         }), 250);
-         return () => {
-           window.clearInterval(Lt)
-         }
-       }), [tt, pt]), pt(tt)
-     }
- 
-     function Gt(tt) {
-       return (tt - performance.now()) / 1e3
-     }
- 
-     function et(tt) {
- ... (249 more removed lines; see GitHub link above)
+           return null === Vr ? `${mr} ${Wr} = ${or}` : `${Vr.key}: ${or},`
+         }
+ 
+         function VX(rr) {
+           const Wr = xX(rr);
+           if (null === Wr) return null;
+           const or = rX(rr.name);
+           return `current line \`${Wr}\`${null===or?"":` inside \`${or.object}\``}`
+         }
+         const ZX = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
+           dX = 200;
+ 
+         function RX(rr) {
+           const Wr = rr.length > dX ? null : ZX.exec(rr.trim());
+           return null === Wr ? null : {
+             path: Wr[2],
+ ... (1 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L22585-L22748` → after: `L9279-L9286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9279-L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9279-L9286) · [Before (L22585-L22748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L22585-L22748)

```diff
-       }
-     }
- 
-     function Tt(tt) {
-       let {
-         player: pt,
-         isFriend: ht = !1,
-         status: Lt,
-         showLocation: Gt = void 0 === Lt,
-         Pm: mt,
-         onSendFriendRequest: Tt,
-         actions: Ot,
-         zIndex: rt
-       } = tt;
-       const {
-         t: ft
- ... (148 more removed lines; see GitHub link above)
+         const gX = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
+           XX = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
+           nX = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
+           SX = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
+           EX = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
+ 
+         function BX(rr, Wr) {
+           return rr === Wr || Wr.startsWith(`${rr}.`)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L22750-L22802` → after: `L9288-L9293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9288-L9293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9288-L9293) · [Before (L22750-L22802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L22750-L22802)

```diff
-       }
-     }
-   },
-   40870: (tt, pt, ht) => {
-     function Lt(tt, pt) {
-       const ht = pt.toLowerCase();
-       for (const Lt of tt)
-         if (Lt.toLowerCase() === ht) return !0;
-       return !1
-     }
- 
-     function Rt(tt, pt, ht) {
-       const Rt = [],
-         At = [],
-         bt = [];
-       for (const Ut of tt) !Ut.isError && Ut.name && ("inGame" === Ut.location.status && Ut.location.inLobbyName === pt || Lt(ht, Ut.name) ? At.push({
- ... (37 more removed lines; see GitHub link above)
+         const NX = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
+           UX = /[\u0000-\u001f\u007f-\u009f]/g;
+ 
+         function zX(rr, Wr) {
+           const or = rr.replace(NX, "").replace(UX, " ").replace(/\s+/g, " ").trim();
+           return or.length > Wr ? `${DX(or,Wr-1).trimEnd()}\u2026` : or
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L22804-L22989` → after: `L9295-L9298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9295-L9298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9295-L9298) · [Before (L22804-L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L22804-L22989)

```diff
-       }
-       return {
-         ...tt,
-         whitelist: tt.whitelist.filter((tt => !Lt(pt, tt)))
-       }
-     }
- 
-     function et(tt, pt) {
-       const ht = [];
-       for (let Lt = 0; Lt < tt.length; Lt += pt) ht.push(tt.slice(Lt, Lt + pt));
-       return ht
-     }
-     ht.d(pt, {
-       c: () => Ut,
-       e: () => At,
-       f: () => Rt,
- ... (170 more removed lines; see GitHub link above)
+ 
+         function DX(rr, Wr) {
+           const or = rr.charCodeAt(Wr - 1);
+           return rr.slice(0, or >= 55296 && or <= 56319 ? Wr - 1 : Wr)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L23002-L23212` → after: `L9301-L9348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9301-L9348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9301-L9348) · [Before (L23002-L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L23002-L23212)

```diff
-     function Gt(tt) {
-       return Ut = tt, () => {
-         Ut === tt && (Ut = null)
-       }
-     }
- 
-     function et() {
-       var tt;
-       null === (tt = Ut) || void 0 === tt || tt.hurry()
-     }
- 
-     function kt(tt) {
-       null !== Ut ? Ut.finish(tt) : tt()
-     }
-     const mt = (0, Lt.createContext)(null);
- 
- ... (195 more removed lines; see GitHub link above)
+         function pX(rr, Wr) {
+           return rr.length <= Wr ? rr : `${DX(rr,Math.max(0,Wr-1))}\u2026`
+         }
+         const KX = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
+           LX = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
+           lX = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
+ 
+         function QX(rr) {
+           var Wr, or, mr, xr;
+           const Vr = zX(rr, 1 / 0);
+           if ("" === Vr) return "empty";
+           const Zr = null !== (Wr = null === (or = Vr.match(KX)) || void 0 === or ? void 0 : or.length) && void 0 !== Wr ? Wr : 0,
+             dr = null !== (mr = null === (xr = Vr.match(lX)) || void 0 === xr ? void 0 : xr.length) && void 0 !== mr ? mr : 0;
+           return Zr > 0 && (LX.test(Vr) ? Zr >= dr : Zr >= 2 && Zr > dr) ? "updateNotes" : "description"
+         }
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L23214-L23216` → after: `L9350-L9353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9350-L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9350-L9353) · [Before (L23214-L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L23214-L23216)

```diff
-                     delayMs: 0
-                   });
-                   continue
+                     where: or,
+                     line: mr
+                   } = rr;
+                   return void 0 === mr ? `- ${or}: ${JSON.stringify(pX(Wr,OX))}` : `- ${or}, current line ${xr=mr,xr.includes("`")?`\`\` ${xr} \`\``: `\`${xr}\``
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L23218-L23229` → after: `L9355-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9355-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9355-L9357) · [Before (L23218-L23229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L23218-L23229)

```diff
-                 let Lt = !0;
-                 for (const Rt of null !== (ht = tt.match(Qt)) && void 0 !== ht ? ht : []) {
-                   var ht;
-                   const tt = pt.at(-1);
-                   Lt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || It.test(Rt) || /[\p{L}\p{N}]/u.test(Rt) ? (Lt || pt.push({
-                     kind: "space",
-                     text: "\u200b"
-                   }), pt.push({
-                     kind: "word",
-                     text: Rt,
-                     delayMs: 0
-                   }), Lt = !1) : tt.text += Rt
+                 `;var xr}))}const cX=/[<>*/%+]|-\s*[\w(]|[!=]==?/,bX=.2;function GX(rr){return rr>=1e3?Math.round(rr/100)/10+"k":String(rr)}function tX(rr,Wr){return rr.length>Wr?`
+                 $ {
+                   DX(rr, Wr - 2)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L23231-L23575` → after: `L9359-L29395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9359-L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L9359-L29395) · [Before (L23231-L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L23231-L23575)

```diff
-               } else pt.push({
-                 kind: "icon",
-                 text: Lt.icon,
-                 delayMs: 0
-               });
-           return pt
-         }(tt),
-         Yt = [];
-       let jt = [];
-       for (const Lt of ot) "space" !== Lt.kind && (jt.push(Lt), ft.test(Lt.text) && (Yt.push(jt), jt = []));
-       Yt.push(jt);
-       const lt = [];
-       let Xt = 0;
-       for (const Lt of Yt) {
-         var st, dt;
-         const tt = null !== (st = null === (dt = Lt.at(-1)) || void 0 === dt ? void 0 : dt.text) && void 0 !== st ? st : "",
- ... (329 more removed lines; see GitHub link above)
+                 \u2026.
+                 `:rr}function eX(rr,Wr,or){const mr=[];let xr=0;for(const[Vr,Zr]of rr.entries()){const dr=rr.length-Vr-1,Rr=dr>0?or(dr).length+1:0;if(xr+Zr.length+1+Rr>Wr){const xr=rr.length-Vr;return 0===mr.length&&or(xr).length>Wr?[]:[...mr,or(xr)]}mr.push(Zr),xr+=Zr.length+1}r … [truncated]
+                 $ {
+                   rr
+                 }($ {
+                   or.join(", ")
+                 })`}function HX(rr,Wr){let or=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const mr=new Map(rr.callbacks.map((rr=>{let{name:Wr,params:or}=rr;return[Wr,or]}))),xr=[...Wr,...mr.keys()].join(" "),Vr=vX.filter((rr=>{let{callback:Wr,pattern:Vr,isOnlyDefined: … [truncated]
+                   1 === xr.length ? "" : "s"
+                 }
+                 $ {
+                   xr.join(", ")
+                 }
+                 `:"";return`
+                 $ {
+                   Rr
+                 }($ {
+ ... (20021 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L23577-L23579` → after: `L29397-L29424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R29397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L29397-L29424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L29397-L29424) · [Before (L23577-L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L23577-L23579)

```diff
-     function Tt() {
-       return (0, Rt.e)() ? null : mt
-     }
+                             function fu(rr) {
+                               let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+                               const or = new TextEncoder,
+                                 mr = {
+                                   time: (xr = Wr).getHours() << 11 | xr.getMinutes() << 5 | Math.floor(xr.getSeconds() / 2),
+                                   date: Math.max(1980, xr.getFullYear()) - 1980 << 9 | xr.getMonth() + 1 << 5 | xr.getDate()
+                                 };
+                               var xr;
+                               const Vr = [],
+                                 Zr = [];
+                               let dr = 0;
+                               for (const Sr of rr) {
+                                 const rr = or.encode(Sr.name),
+                                   Wr = or.encode(Sr.text),
+                                   xr = Au(Wr),
+                                   Rr = new DataView(new ArrayBuffer(30));
+ ... (12 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L23581-L23718` → after: `L29426-L29518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R29426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L29426-L29518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L29426-L29518) · [Before (L23581-L23718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L23581-L23718)

```diff
-     function Ot(tt) {
-       return mt = tt, Lt.m.bm(kt), () => {
-         mt === tt && (mt = null, Lt.m.bm(kt))
-       }
-     }
-   },
-   41088: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Gh,
-       e: () => Uh
-     });
-     var Lt = ht(3658),
-       Rt = ht(723),
-       At = ht(3103),
-       bt = ht(3140),
-       Ut = ht.n(bt);
- ... (122 more removed lines; see GitHub link above)
+                             function wu(rr) {
+                               let {
+                                 title: Wr,
+                                 text: or,
+                                 renderText: xr,
+                                 loadingText: Vr,
+                                 isLoadingStopped: dr = !1,
+                                 loadingAction: Rr,
+                                 note: gr,
+                                 actions: Xr,
+                                 notice: nr,
+                                 isExpanded: Sr,
+                                 onExpandedChange: Er
+                               } = rr;
+                               const {
+                                 t: Nr
+ ... (77 more added lines; see GitHub link above)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L23720-L24429` → after: `L29520-L29525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R29520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L29520-L29525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L29520-L29525) · [Before (L23720-L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L23720-L24429)

```diff
-     function yt(tt, pt) {
-       return {
-         type: "record",
-         name: tt,
-         fields: [{
-           name: "x",
-           type: pt
-         }]
-       }
-     }
-     const Nt = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "OtherEntityDeltaEntry",
-           fields: [{
- ... (694 more removed lines; see GitHub link above)
+                             function Gu(rr) {
+                               return {
+                                 checkedNumbers: ED(rr),
+                                 numberFacts: Jb(rr)
+                               }
+                             }
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24431-L24509` → after: `L29527-L29529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R29527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L29527-L29529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L29527-L29529) · [Before (L24431-L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24431-L24509)

```diff
-             function At(tt) {
-               return typeof mp[tt] === Op[5] ? mp[tt] = Rt(Tp[tt]) : mp[tt]
-             }
-             pt = pt << Op[2] | ht[At(Op[18]) + At(Op[19])](tt * Op[23] + Lt)
-           }
-           return pt >>> Op[0]
-         })),
-         Rt = (tt, pt) => (function(tt) {
-           return typeof mp[tt] === Op[5] ? mp[tt] = function(tt) {
-             var pt, ht, Lt, Rt, At, bt, Ut;
-             for (Kp(pt = "" + (tt || ""), ht = pt.length, Lt = [], Rt = Op[0], At = Op[0], bt = -Op[1]), Ut = Op[0]; Ut < ht; Ut++) {
-               var Gt = '>"!18u],#`y7{+b~z_?T:)qZ^E(s;=[WgGnxlIf0hD$|Hd@JP.}5cXtp3*&9%ViR2QKS6mFMOvraNB4CjewAULo/kY<'.indexOf(pt[Ut]);
-               if (Gt !== -Op[1])
-                 if (bt < Op[0]) bt = Gt;
-                 else {
-                   Kp(bt += Gt * Op[12], Rt |= bt << At, At += (bt & Op[13]) > Op[14] ? Op[15] : Op[16]);
- ... (63 more removed lines; see GitHub link above)
+                             function tu(rr) {
+                               return `${rr.ageBand}|${rr.gameTier}`
+                             }
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24511-L24531` → after: `L29531-L29537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R29531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L29531-L29537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L29531-L29537) · [Before (L24511-L24531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24511-L24531)

```diff
-           function ft(tt) {
-             return typeof mp[tt] === Op[5] ? mp[tt] = rt(Tp[tt]) : mp[tt]
-           }
-           Kp(et[Op[10]] = Ot, kt[ft(137)](et));
-           for (let it = Op[0]; it < Op[29]; it++) {
-             function qt(tt) {
-               var pt, ht, Lt, Rt, At, bt, Ut;
-               for (Kp(pt = "" + (tt || ""), ht = pt.length, Lt = [], Rt = Op[0], At = Op[0], bt = -Op[1]), Ut = Op[0]; Ut < ht; Ut++) {
-                 var Gt = '27(gs^eA|TF1+_Jqldk9BHKnPSfM~Dt/rW3c4hz[xIaC*@:$<};6Y!&ENo."8u>]yV)?pibU05m{#`vZQLX=R,GwjO%'.indexOf(pt[Ut]);
-                 if (Gt !== -Op[1])
-                   if (bt < Op[0]) bt = Gt;
-                   else {
-                     Kp(bt += Gt * Op[12], Rt |= bt << At, At += (bt & Op[13]) > Op[14] ? Op[15] : Op[16]);
-                     do {
-                       Kp(Lt.push(Rt & Op[3]), Rt >>= Op[2], At -= Op[2])
-                     } while (At > Op[9]);
- ... (5 more removed lines; see GitHub link above)
+                             function eu(rr) {
+                               const [Wr, or] = rr.split("|");
+                               return {
+                                 ageBand: Wr,
+                                 gameTier: or
+                               }
+                             }
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24533-L24535` → after: `L29539-L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R29539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L29539-L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L29539-L29856) · [Before (L24533-L24535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24533-L24535)

```diff
-             function ot(tt) {
-               return typeof mp[tt] === Op[5] ? mp[tt] = qt(Tp[tt]) : mp[tt]
-             }
+                             function Iu(rr) {
+                               var Wr, or;
+                               let {
+                                 game: xr,
+                                 canOverride: Vr,
+                                 onOpenStat: Zr,
+                                 onAnswerShown: dr
+                               } = rr;
+                               const {
+                                 t: Rr
+                               } = (0, Br.v)(), {
+                                 userContext: gr,
+                                 isUserContextUpdating: Xr
+                               } = (0, Nr.d)(), [nr, Sr] = (0, mr.useState)(null), [Er, Ur] = (0, mr.useState)(null), [zr, Dr] = (0, mr.useState)(null), [Lr, lr] = (0, mr.useState)(null), [Qr, Fr] = (0, mr.useState)("asking"), [ar, Cr] = (0, mr.useState)(0), Ar = (0, mr.useRef)(nu … [truncated]
+                               (0, mr.useEffect)((() => {
+                                 if (Xr) return;
+ ... (302 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24537-L24633` → after: `L29858-L30000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R29858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L29858-L30000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L29858-L30000) · [Before (L24537-L24633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24537-L24633)

```diff
-             function It() {
-               console.log((function(tt) {
-                 var pt, ht, Lt, Rt, At = tt.length;
-                 for (Kp(pt = [], ht = Op[0], Lt = Op[0], tt.sort(((tt, pt) => tt - pt))), Rt = Op[0]; Rt < At; Rt++)
-                   if (!(Rt > Op[0] && tt[Rt] === tt[Rt - Op[1]]))
-                     for (Kp(ht = Rt + Op[1], Lt = At - Op[1]); ht < Lt;)
-                       if (tt[Rt] + tt[ht] + tt[Lt] < Op[0]) ht++;
-                       else if (tt[Rt] + tt[ht] + tt[Lt] > Op[0]) Lt--;
-                 else {
-                   for (pt.push([tt[Rt], tt[ht], tt[Lt]]); ht < Lt && tt[ht] === tt[ht + Op[1]];) ht++;
-                   for (; ht < Lt && tt[Lt] === tt[Lt - Op[1]];) Lt--;
-                   Kp(ht++, Lt--)
-                 }
-                 return pt
-               }))
-             }
- ... (81 more removed lines; see GitHub link above)
+                             function Tu(rr) {
+                               let {
+                                 selection: Wr,
+                                 onSelect: or,
+                                 excludeSchematicId: xr
+                               } = rr;
+                               const {
+                                 t: Vr
+                               } = (0, Br.v)(), {
+                                 userContext: Zr,
+                                 isUserContextUpdating: Rr
+                               } = (0, Nr.d)(), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(""), [zr, Dr] = (0, mr.useState)(""), [Qr, Fr] = (0, mr.useState)(null), [ar, Cr] = (0, mr.useState)(!1), fr = (0, mr.useRef)(null), Or = (0, mr.useRef)(null), kr = (0, mr. … [truncated]
+                               (0, vu.e)(fr, (() => {
+                                 Xr(!1)
+                               }), Or), (0, mr.useEffect)((() => {
+                                 const rr = setTimeout((() => {
+ ... (127 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24635-L24637` → after: `L30002-L30059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30002-L30059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30002-L30059) · [Before (L24635-L24637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24635-L24637)

```diff
-             function At(...tt) {
-               return tt[op[4]] = op[1], typeof ip[tt[op[0]]] === op[10] ? ip[tt[op[0]]] = Rt(qp[tt[op[0]]]) : ip[tt[op[0]]]
-             }
+                             function Yu(rr) {
+                               let {
+                                 selection: Wr,
+                                 onSelect: or,
+                                 excludeSchematicId: mr,
+                                 isUnavailable: xr,
+                                 platformScope: Vr,
+                                 onPlatformScopeChange: Zr
+                               } = rr;
+                               const {
+                                 t: dr
+                               } = (0, Br.v)(), Rr = function(rr) {
+                                 return Go.d.map((Wr => ({
+                                   value: Wr,
+                                   label: vo(Wr, rr)
+                                 })))
+ ... (42 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24639-L24896` → after: `L30061-L30065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30061-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30061-L30065) · [Before (L24639-L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24639-L24896)

```diff
-             function bt(...tt) {
-               tt[op[4]] = op[0]
-             }
-             throw tt(120) in Qp && bt(), new Error(tt(121) + At(122) + At(123) + pt[op[0]])
-           }
-           return [op[0], op[1], op[6], op[30], op[9], op[23], op[13], op[15]].map(((...tt) => (tt[op[4]] = op[1], parseInt(ht[function(...tt) {
-             return tt[op[4]] = op[1], typeof ip[tt[op[0]]] === op[10] ? ip[tt[op[0]]] = function(tt) {
-               var pt, ht, Lt, Rt, At, bt, Ut;
-               for (Yp(pt = "" + (tt || ""), ht = pt.length, Lt = [], Rt = op[0], At = op[0], bt = -op[1]), Ut = op[0]; Ut < ht; Ut++) {
-                 var Gt = 'cAHXMqPdLkiCBKs(|;vr1<8.4t5_lT{Jug>30`FWNfE,y@9}[%wn!?m=zD6YIhjGx2V#^aUS)b&p7OQZe$o*~":R]/+'.indexOf(pt[Ut]);
-                 if (Gt !== -op[1])
-                   if (bt < op[0]) bt = Gt;
-                   else {
-                     Yp(bt += Gt * op[22], Rt |= bt << At, At += (bt & op[25]) > op[26] ? op[27] : op[28]);
-                     do {
-                       Yp(Lt.push(Rt & op[3]), Rt >>= op[2], At -= op[2])
- ... (242 more removed lines; see GitHub link above)
+                             function Pu(rr) {
+                               const Wr = Math.ceil(Math.max(0, rr) / 36e5),
+                                 or = Math.floor(Wr / 24);
+                               return or >= 1 ? `${or} day${1===or?"":"s"}` : Wr >= 1 ? `${Wr} hour${1===Wr?"":"s"}` : "less than an hour"
+                             }
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24898-L24900` → after: `L30067-L30406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30067-L30406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30067-L30406) · [Before (L24898-L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24898-L24900)

```diff
-             function Lt(...tt) {
-               return tt[jp[13]] = jp[0], Gt(Ut(mt(tt[jp[1]]), mt(tt[jp[2]])))
-             }
+                             function ju(rr) {
+                               var Wr, or, xr;
+                               let {
+                                 schematicId: Vr,
+                                 published: dr,
+                                 approvalInfo: Rr,
+                                 userContext: gr
+                               } = rr;
+                               const {
+                                 t: Xr
+                               } = (0, Br.v)(), {
+                                 statusText: nr,
+                                 rowText: Sr
+                               } = (0, su.d)(), [Er, Nr] = (0, mr.useState)(null), [zr, Dr] = (0, mr.useState)(!1), [Lr, lr] = (0, mr.useState)(Date.now());
+                               (0, mr.useEffect)((() => {
+                                 let rr = !1;
+ ... (324 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24902-L24904` → after: `L30408-L30410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30408-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30408-L30410) · [Before (L24902-L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24902-L24904)

```diff
-             function Rt(...tt) {
-               return tt[jp[13]] = jp[0], et(Ut(mt(tt[jp[1]]), mt(tt[jp[2]])))
-             }
+                             function ST(rr, Wr) {
+                               return Wr.playerHasRank("developer") ? ["bloxd", "playerSchematic", rr.gameCategory] : ["playerSchematic", rr.gameCategory]
+                             }
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24906-L24908` → after: `L30412-L30417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30412-L30417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30412-L30417) · [Before (L24906-L24908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24906-L24908)

```diff
-             function At(...tt) {
-               return tt[jp[13]] = jp[14], kt(Ut(mt(tt[jp[1]]), mt(tt[jp[2]])), tt[jp[0]])
-             }
+                             function ET(rr, Wr) {
+                               return null === Wr ? {
+                                 ranks: null,
+                                 ranksByPlatform: {}
+                               } : rm(["bloxd", (0, Ju.h)(rr)], Wr)
+                             }
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24910-L24912` → after: `L30419-L30428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30419-L30428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30419-L30428) · [Before (L24910-L24912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24910-L24912)

```diff
-             function bt(...tt) {
-               return tt[jp[13]] = jp[2], Ot(Yt(Tt(tt[jp[1]]), tt[jp[1]].length * jp[11]))
-             }
+                             function BT(rr, Wr, or) {
+                               return {
+                                 gameAnalyticsId: (0, dr.f)(rr, !0),
+                                 name: (0, Ju.m)(rr, or),
+                                 ...ET(rr, Wr),
+                                 gameUpdatedAt: null,
+                                 gameBoostHistory: [],
+                                 schematicId: null
+                               }
+                             }
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24914-L24926` → after: `L30430-L30447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30430-L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30430-L30447) · [Before (L24914-L24926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24914-L24926)

```diff
-             function Ut(...tt) {
-               function pt(...tt) {
-                 for (dp(tt[jp[13]] = jp[2], tt[jp[44]] = 'wGFBaDYA!gUE:@R[HTM|*;I)PL}jr3e4vx~zW=/sofOnSJ9Z2kp`>dNy7muX<",l10?KbQ$_5V+tiC8%hc^q6(.{]&#', tt[-jp[45]] = "" + (tt[jp[1]] || ""), tt[-jp[48]] = tt[-jp[45]].length, tt[jp[39]] = [], tt[jp[46]] = jp[1], tt[jp[38]] = jp[1], … [truncated]
-                   if (tt[-jp[42]] = tt[jp[44]].indexOf(tt[-jp[45]][tt[-jp[47]]]), tt[-jp[42]] !== -jp[2])
-                     if (tt[-jp[49]] < jp[1]) tt[-jp[49]] = tt[-jp[42]];
-                     else {
-                       dp(tt[-jp[49]] += tt[-jp[42]] * jp[27], tt[jp[46]] |= tt[-jp[49]] << tt[jp[38]], tt[jp[38]] += (tt[-jp[49]] & jp[28]) > jp[29] ? jp[30] : jp[31]);
-                       do {
-                         dp(tt[jp[39]].push(tt[jp[46]] & jp[12]), tt[jp[46]] >>= jp[11], tt[jp[38]] -= jp[11])
-                       } while (tt[jp[38]] > jp[24]);
-                       tt[-jp[49]] = -jp[2]
-                     } return tt[-jp[49]] > -jp[2] && tt[jp[39]].push((tt[jp[46]] | tt[-jp[49]] << tt[jp[38]]) & jp[12]), lp(tt[jp[39]])
-               }
+                             function NT(rr) {
+                               let {
+                                 playUrl: Wr
+                               } = rr;
+                               const {
+                                 t: or
+                               } = (0, Br.v)(), mr = (0, kr.useNavigatePreserveSearch)();
+                               return (0, wr.jsxs)(pr.e, {
+                                 onClick: () => {
+                                   Dr.gameBridge.send("leaveGame", {
+                                     reloadPath: "/"
+                                   }), (0, zr.o)("studioLeaderboard"), mr(Wr)
+                                 },
+                                 children: [(0, wr.jsx)(Kr.e, {
+                                   name: "joystick"
+                                 }), " ", or("general:playGame")]
+ ... (2 more added lines; see GitHub link above)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24928-L24936` → after: `L30449-L30466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30449-L30466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30449-L30466) · [Before (L24928-L24936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24928-L24936)

```diff
-               function ht(...tt) {
-                 return tt[jp[13]] = jp[2], typeof Mp[tt[jp[1]]] === jp[16] ? Mp[tt[jp[1]]] = pt(Cp[tt[jp[1]]]) : Mp[tt[jp[1]]]
-               }
-               tt[jp[13]] = jp[0], tt[-jp[50]] = Tt(tt[jp[1]]), tt[-jp[50]].length > jp[51] && (tt[-jp[50]] = Yt(tt[-jp[50]], tt[jp[1]].length * jp[11]));
-               var Lt = Array(jp[51]),
-                 Rt = Array(jp[51]);
-               for (tt[jp[14]] = jp[1]; tt[jp[14]] < jp[51]; tt[jp[14]]++) dp(Lt[tt[jp[14]]] = 909522486 ^ tt[-jp[50]][tt[jp[14]]], Rt[tt[jp[14]]] = 1549556828 ^ tt[-jp[50]][tt[jp[14]]]);
-               return tt[jp[39]] = Yt(Lt.concat(Tt(tt[jp[2]])), jp[53] + tt[jp[2]].length * jp[11]), Ot(Yt(Rt.concat(tt[jp[39]]), Xp(ht(86) + jp[52], jp[53], 256)))
-             }
+                             function UT(rr) {
+                               let {
+                                 ccu: Wr
+                               } = rr;
+                               const {
+                                 t: or
+                               } = (0, Br.v)();
+                               return (0, wr.jsxs)("div", {
+                                 className: Zr()("StudioGamePageLiveCcu", {
+                                   StudioGamePageLiveCcuUnknown: null === Wr
+                                 }),
+                                 children: [(0, wr.jsx)("span", {
+                                   className: "StudioGamePageLiveCcuDot"
+                                 }), or("studio:liveCcu", {
+                                   players: null === Wr ? "-" : (0, Rr.D)(Wr)
+                                 })]
+ ... (2 more added lines; see GitHub link above)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24938-L24950` → after: `L30468-L30545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30468-L30545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30468-L30545) · [Before (L24938-L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24938-L24950)

```diff
-             function Gt(...pt) {
-               function ht(...tt) {
-                 for (dp(tt[jp[13]] = jp[2], tt[jp[5]] = '@c}?vtoH6b>!y,C~rDxaJ73i$]lGq[kMmZ5#f^zO)NeU=RF/gu%+X&2{.IpQs109PwndhB*ATjL4YV<8"_E(:;`|WSK', tt[jp[54]] = "" + (tt[jp[1]] || ""), tt[jp[55]] = tt[jp[54]].length, tt[jp[10]] = [], tt[-jp[56]] = jp[1], tt[jp[22]] = jp[1], tt … [truncated]
-                   if (tt[jp[42]] = tt[jp[5]].indexOf(tt[jp[54]][tt[jp[11]]]), tt[jp[42]] !== -jp[2])
-                     if (tt[jp[49]] < jp[1]) tt[jp[49]] = tt[jp[42]];
-                     else {
-                       dp(tt[jp[49]] += tt[jp[42]] * jp[27], tt[-jp[56]] |= tt[jp[49]] << tt[jp[22]], tt[jp[22]] += (tt[jp[49]] & jp[28]) > jp[29] ? jp[30] : jp[31]);
-                       do {
-                         dp(tt[jp[10]].push(tt[-jp[56]] & jp[12]), tt[-jp[56]] >>= jp[11], tt[jp[22]] -= jp[11])
-                       } while (tt[jp[22]] > jp[24]);
-                       tt[jp[49]] = -jp[2]
-                     } return tt[jp[49]] > -jp[2] && tt[jp[10]].push((tt[-jp[56]] | tt[jp[49]] << tt[jp[22]]) & jp[12]), lp(tt[jp[10]])
-               }
+                             function zT(rr) {
+                               let {
+                                 title: Wr,
+                                 thumbnail: or,
+                                 playUrl: mr,
+                                 category: xr,
+                                 ccu: Vr,
+                                 favourites: dr,
+                                 publishedAt: Xr,
+                                 gameUpdatedAt: nr,
+                                 status: Sr,
+                                 approvalChip: Er,
+                                 actions: Nr
+                               } = rr;
+                               const {
+                                 t: Ur
+ ... (62 more added lines; see GitHub link above)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24952-L24963` → after: `L30547-L30573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30547-L30573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30547-L30573) · [Before (L24952-L24963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24952-L24963)

```diff
-               function Lt(...tt) {
-                 return tt[jp[13]] = jp[2], typeof Mp[tt[jp[1]]] === jp[16] ? Mp[tt[jp[1]]] = ht(Cp[tt[jp[1]]]) : Mp[tt[jp[1]]]
-               }
-               pt[jp[13]] = jp[2];
-               try {
-                 tt[-jp[57]]
-               } catch (At) {
-                 tt[-jp[57]] = jp[1]
-               }
-               for (dp(pt[jp[5]] = tt[-jp[57]] ? Lt(jp[58]) + Lt(jp[29]) + Lt(89) : Lt(jp[58]) + Lt(jp[59]) + Lt(jp[27]), pt[jp[0]] = "", pt[jp[14]] = jp[17]), pt[jp[10]] = jp[1]; pt[jp[10]] < pt[jp[1]].length; pt[jp[10]]++) dp(pt[jp[14]] = pt[jp[1]].charCodeAt(pt[jp[10]]), pt[jp[ … [truncated]
-               return pt[jp[0]]
-             }
+                             function DT(rr) {
+                               let {
+                                 schematicId: Wr,
+                                 approvalInfo: or,
+                                 canOverride: mr,
+                                 onApprovalChanged: xr
+                               } = rr;
+                               const {
+                                 t: Vr
+                               } = (0, Br.v)(), dr = or.overallPassed, Rr = (0, su.b)(or);
+                               return (0, wr.jsxs)("button", {
+                                 type: "button",
+                                 className: Zr()("StudioGamePageApprovalChip", {
+                                   StudioGamePageApprovalChipPassed: dr
+                                 }),
+                                 onClick: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24965-L24977` → after: `L30575-L30595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30575-L30595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30575-L30595) · [Before (L24965-L24977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24965-L24977)

```diff
-             function et(...ht) {
-               function Lt(...tt) {
-                 for (dp(tt[jp[13]] = jp[2], tt[jp[61]] = '_x.|;@zeB$TW}muD%`YJdr]91PC0#AKjSHb!O&?8oE:>27V*gyNU~tqnk3MXi4I<h,F/fvQpl"cR6G^wL)=+Z5sa{[(', tt[jp[33]] = "" + (tt[jp[1]] || ""), tt[jp[14]] = tt[jp[33]].length, tt[jp[39]] = [], tt[jp[8]] = jp[1], tt[-jp[63]] = jp[1], tt … [truncated]
-                   if (tt[jp[36]] = tt[jp[61]].indexOf(tt[jp[33]][tt[jp[3]]]), tt[jp[36]] !== -jp[2])
-                     if (tt[jp[62]] < jp[1]) tt[jp[62]] = tt[jp[36]];
-                     else {
-                       dp(tt[jp[62]] += tt[jp[36]] * jp[27], tt[jp[8]] |= tt[jp[62]] << tt[-jp[63]], tt[-jp[63]] += (tt[jp[62]] & jp[28]) > jp[29] ? jp[30] : jp[31]);
-                       do {
-                         dp(tt[jp[39]].push(tt[jp[8]] & jp[12]), tt[jp[8]] >>= jp[11], tt[-jp[63]] -= jp[11])
-                       } while (tt[-jp[63]] > jp[24]);
-                       tt[jp[62]] = -jp[2]
-                     } return tt[jp[62]] > -jp[2] && tt[jp[39]].push((tt[jp[8]] | tt[jp[62]] << tt[-jp[63]]) & jp[12]), lp(tt[jp[39]])
-               }
+                             function pT(rr) {
+                               let {
+                                 selectedTab: Wr,
+                                 setSelectedTab: or,
+                                 statRequests: xr,
+                                 gameAnalyticsId: Vr,
+                                 aiGame: Zr,
+                                 isDeveloper: dr
+                               } = rr;
+                               const Rr = HZ(or, xr.onRequest),
+                                 gr = JSON.stringify([Zr.name, Zr.genre, Zr.description]),
+                                 [Xr, nr] = (0, mr.useState)(gr);
+                               return (0, mr.useEffect)((() => {
+                                 "manage" !== Wr && nr(gr)
+                               }), [Wr, gr]), (0, wr.jsx)(Iu, {
+                                 game: Zr,
+ ... (5 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24979-L24991` → after: `L30597-L30745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30597-L30745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30597-L30745) · [Before (L24979-L24991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24979-L24991)

```diff
-               function Rt(...tt) {
-                 return tt[jp[13]] = jp[2], typeof Mp[tt[jp[1]]] === jp[16] ? Mp[tt[jp[1]]] = Lt(Cp[tt[jp[1]]]) : Mp[tt[jp[1]]]
-               }
-               ht[jp[13]] = jp[2];
-               try {
-                 tt[-jp[59]]
-               } catch (At) {
-                 tt[-jp[59]] = ""
-               }
-               for (dp(ht[jp[2]] = pt(92) + pt(jp[54]) + Rt(94) + Rt(95), ht[-jp[64]] = "", ht[jp[4]] = ht[jp[1]].length), ht[jp[61]] = jp[1]; ht[jp[61]] < ht[jp[4]]; ht[jp[61]] += jp[14])
-                 for (ht[-jp[65]] = ht[jp[1]].charCodeAt(ht[jp[61]]) << jp[51] | (ht[jp[61]] + jp[2] < ht[jp[4]] ? ht[jp[1]].charCodeAt(ht[jp[61]] + jp[2]) << jp[11] : jp[1]) | (ht[jp[61]] + jp[0] < ht[jp[4]] ? ht[jp[1]].charCodeAt(ht[jp[61]] + jp[0]) : jp[1]), ht[jp[22]] = jp[1]; … [truncated]
-               return ht[-jp[64]]
-             }
+                             function KT(rr) {
+                               let {
+                                 game: Wr,
+                                 canManage: or,
+                                 isOwner: xr,
+                                 userContext: Vr
+                               } = rr;
+                               const {
+                                 t: Zr
+                               } = (0, Br.v)(), Rr = (0, ar.b)(Wr, {
+                                 canManage: or
+                               }), nr = Vr.playerHasRank("developer"), Er = JZ(Wr.schematicId), Nr = function(rr, Wr) {
+                                 const [or, xr] = (0, mr.useState)({
+                                   ccu: rr.ccu,
+                                   favourites: rr.favourites,
+                                   publishedAt: rr.publishedAt,
+ ... (133 more added lines; see GitHub link above)
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24993-L25003` → after: `L30747-L30933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30747-L30933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30747-L30933) · [Before (L24993-L25003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L24993-L25003)

```diff
-             function kt(...tt) {
-               var pt, ht, Lt, Rt;
-               for (dp(tt[jp[13]] = jp[0], tt[jp[5]] = tt[jp[2]].length, tt[jp[66]] = Array()), tt[jp[39]] = Array(Math.ceil(tt[jp[1]].length / jp[0])), pt = jp[1]; pt < tt[jp[39]].length; pt++) tt[jp[39]][pt] = tt[jp[1]].charCodeAt(pt * jp[0]) << jp[11] | tt[jp[1]].charCodeAt(pt  … [truncated]
-               for (; tt[jp[39]].length > jp[1];) {
-                 for (dp(Rt = Array(), Lt = jp[1]), pt = jp[1]; pt < tt[jp[39]].length; pt++) dp(Lt = (Lt << jp[51]) + tt[jp[39]][pt], ht = Math.floor(Lt / tt[jp[5]]), Lt -= ht * tt[jp[5]]), (Rt.length > jp[1] || ht > jp[1]) && (Rt[Rt.length] = ht);
-                 dp(tt[jp[66]][tt[jp[66]].length] = Lt, tt[jp[39]] = Rt)
-               }
-               for (tt[jp[44]] = "", pt = tt[jp[66]].length - jp[2]; pt >= jp[1]; pt--) tt[jp[44]] += tt[jp[2]].charAt(tt[jp[66]][pt]);
-               for (tt[jp[67]] = Math.ceil(tt[jp[1]].length * jp[11] / (Math.log(tt[jp[2]].length) / Math.log(jp[0]))), pt = tt[jp[44]].length; pt < tt[jp[67]]; pt++) tt[jp[44]] = tt[jp[2]][jp[1]] + tt[jp[44]];
-               return tt[jp[44]]
-             }
+                             function LT() {
+                               const {
+                                 t: rr
+                               } = (0, Br.v)(), {
+                                 gameAnalyticsId: Wr
+                               } = (0, xr.q)(), or = (0, kr.useNavigatePreserveSearch)(), {
+                                 userContext: Vr,
+                                 isUserContextUpdating: Zr
+                               } = (0, Nr.d)();
+                               (0, cr.j)();
+                               const Rr = (0, cr.o)(),
+                                 [gr, Xr] = (0, mr.useState)({
+                                   status: "loading"
+                                 }),
+                                 [Sr, zr] = function() {
+                                   const [rr, Wr] = (0, hr.r)();
+ ... (171 more added lines; see GitHub link above)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L25005-L25009` → after: `L30935-L30972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30935-L30972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30935-L30972) · [Before (L25005-L25009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L25005-L25009)

```diff
-             function mt(...tt) {
-               var pt, ht;
-               for (dp(tt[jp[13]] = jp[2], tt[-jp[70]] = "", tt[jp[0]] = -jp[2]); ++tt[jp[0]] < tt[jp[1]].length;) dp(pt = tt[jp[1]].charCodeAt(tt[jp[0]]), ht = tt[jp[0]] + jp[2] < tt[jp[1]].length ? tt[jp[1]].charCodeAt(tt[jp[0]] + jp[2]) : jp[1]), 55296 <= pt && pt <= 56319 && 5 … [truncated]
-               return tt[-jp[70]]
-             }
+                             function Zr(rr) {
+                               let {
+                                 game: Wr
+                               } = rr;
+                               return (0, xr.jsx)("img", {
+                                 className: "StudioTableThumbnailImage",
+                                 src: (0, mr.l)(Wr),
+                                 alt: ""
+                               })
+                             }
+                           }, 8720: (rr, Wr, or) => {
+                             or.d(Wr, {
+                               B: () => fr,
+                               C: () => hr,
+                               E: () => Er,
+                               I: () => Lr,
+ ... (22 more added lines; see GitHub link above)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L25011-L25016` → after: `L30974-L31004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30974-L31004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/115.js#L30974-L31004) · [Before (L25011-L25016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/115.js#L25011-L25016)

```diff
-             function Tt(tt) {
-               var pt, ht = Array(tt.length >> jp[0]);
-               for (pt = jp[1]; pt < ht.length; pt++) ht[pt] = jp[1];
-               for (pt = jp[1]; pt < tt.length * jp[11]; pt += jp[11]) ht[pt >> jp[37]] |= (tt.charCodeAt(pt / jp[11]) & jp[12]) << jp[76] - pt % jp[75];
-               return ht
-             }
+                             function Rr(rr) {
+                               switch (dr(rr)) {
+                                 case "mobile":
+                                 case "tablet":
+                                   return "coarse";
+                                 case "desktop":
+                                   return "fine";
+                                 default:
+                                   return null
+                               }
+                             }
+                             const gr = (0, mr.p)("game_playable"),
+                               Xr = (0, mr.p)("first_move"),
+                               nr = {
+                                 newPlayers: rr => !0 === rr.tags.new_player,
+                                 quickQuits: rr => rr.inGameDurationMs < xr.u,
+ ... (15 more added lines; see GitHub link above)
```
