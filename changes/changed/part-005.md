# Changed — Bundle Modifications Report (Part 005 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `5 / 73` (**232** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (422 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 185. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13026-L13027` → after: `L4164-L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4164-L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4164-L4174) · [Before (L13026-L13027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13026-L13027)

```diff
-             const ss = Fw(us.target);
-             ss && ks.land(ss, us)
+             const rr = fx(Xr);
+             if (null === rr) return or(Wr("This file isn't an event flow layout: an event is missing its category, type or value."));
+             if (Fx(rr)) return or(Wr("studioEventFlow:importNameTooLong"));
+             const mr = Xr.alias;
+             if (void 0 !== mr && "string" !== typeof mr) return or(Wr("This file isn't an event flow layout: an event's alias isn't text."));
+             const xr = am(rr);
+             if (dr.has(xr)) return or(Wr("This file isn't an event flow layout: it holds the same event twice."));
+             dr.add(xr), Zr.push("string" === typeof mr ? {
+               ...rr,
+               alias: mr
+             } : rr)
```

#### 186. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13029-L13048` → after: `L4176-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4176-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4176-L4233) · [Before (L13029-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13029-L13048)

```diff
-           const Gs = ws.find((ss => null === Fw(ss.target)));
-           Gs && null === xs.current && (xs.current = Gs.identifier, Xs(Gs), As(ss))
-         },
-         onTouchMove: As,
-         children: [(0, Zs.jsx)("div", {
-           ref: bs,
-           className: "JoystickTouchLayer"
-         }), (0, Zs.jsxs)("div", {
-           ref: os,
-           className: "Joystick",
-           style: {
-             width: 2 * hs + "px",
-             height: 2 * hs + "px",
-             transform: "pinned" === Gs ? "translate(4vw, calc(50vh - 50%))" : void 0
-           },
-           children: [(0, Zs.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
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
+ ... (42 more added lines; see GitHub link above)
```

#### 187. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13050-L13059` → after: `L4235-L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4235-L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4235-L4286) · [Before (L13050-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13050-L13059)

```diff
-           }), cs && (0, Zs.jsxs)(Zs.Fragment, {
-             children: [(0, Zs.jsx)("svg", {
-               className: "AutorunRing",
-               viewBox: "0 0 100 100",
-               children: (0, Zs.jsx)("circle", {
-                 ref: Qs,
-                 cx: "50",
-                 cy: "50",
-                 r: "48",
-                 pathLength: 1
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
+               }
+             },
+             gr = (rr, or) => {
+               const mr = Wr[rr],
+ ... (36 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13075-L13103` → after: `L4289-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4289-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4289-L4313) · [Before (L13075-L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13075-L13103)

```diff
-           })]
-         }), Es]
-       })
-     }
-     var pw = Gs(890);
-     const vw = {
-         deadZone: .1,
-         creepEnd: .35,
-         fullSpeedAt: .85,
-         creepMin: .06,
-         creepMax: .22
-       },
-       Yw = {
-         short_creep: {
-           ...vw,
-           creepEnd: .25,
- ... (13 more removed lines; see GitHub link above)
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
+ ... (9 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13105-L13208` → after: `L4315-L4320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4315-L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4315-L4320) · [Before (L13105-L13208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13105-L13208)

```diff
-     function aw(ss) {
-       return function(ss, ws) {
-         const {
-           deadZone: Gs,
-           creepEnd: us,
-           fullSpeedAt: ns,
-           creepMin: cs,
-           creepMax: Es
-         } = ss;
-         if (ws < Gs) return 0;
-         if (ws < us) {
-           const ss = (ws - Gs) / (us - Gs);
-           return cs + (Es - cs) * ss * ss
-         }
-         return ws < ns ? Es + (1 - Es) * (ws - us) / (ns - us) : 1
-       }(Yw[pw.b.mobile_walk_curve_v1], ss)
- ... (88 more removed lines; see GitHub link above)
+         function hx(rr) {
+           const Wr = ("" === rr.event_value ? rr.event_type : `${rr.event_type}_${rr.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
+             or = Wr.lastIndexOf("_");
+           return or <= 0 || or === Wr.length - 1 ? null : {
+             start: Wr.slice(0, or),
+             last: Wr.slice(or + 1)
```

#### 190. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13210-L13245` → after: `L4322-L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4322-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4322-L4333) · [Before (L13210-L13245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13210-L13245)

```diff
-         }),
-         Qs = ss => {
-           var ws;
-           bs.current = null, null === (ws = ks.current) || void 0 === ws || ws.cancel(), qs(ss)
-         },
-         Ms = (0, Aw.c)((() => {
-           Qs()
-         })),
-         ls = ss => {
-           const ws = bs.current;
-           var Gs;
-           return null === ws ? null !== (Gs = ks.current) && void 0 !== Gs && Gs.locked ? null : "lifted" : dw(ss, ws) ? "lifted" : (0, Nw.f)(ss.nativeEvent.touches, ws.id) ? null : "dropped"
-         };
-       return (0, Zs.jsxs)(fw.e, {
-         ref: cs,
-         slot: fw.f.Jump,
- ... (20 more removed lines; see GitHub link above)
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
```

#### 191. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13247-L13328` → after: `L4335-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4335-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4335-L4349) · [Before (L13247-L13328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13247-L13328)

```diff
-           ws.x = Gs.clientX, ws.y = Gs.clientY
-         },
-         onTouchEnd: ss => {
-           var ws;
-           Ms.onTouchEnd(ss);
-           const Gs = ls(ss);
-           null !== Gs && ("dropped" !== Gs ? (bs.current = null, null !== (ws = ks.current) && void 0 !== ws && ws.lift() ? (0, Dw.k)(ss.currentTarget, !1) : qs(ss.nativeEvent)) : Qs(ss.nativeEvent))
-         },
-         onTouchCancel: ss => {
-           Ms.onTouchCancel(ss), null !== ls(ss) && Qs(ss.nativeEvent)
-         },
-         children: [(0, Zs.jsx)(Rs.e, {
-           name: "arrow-up-from-line"
-         }), ws && (0, Zs.jsxs)(Zs.Fragment, {
-           children: [(0, Zs.jsx)("span", {
-             className: "JumpLockBadge",
- ... (66 more removed lines; see GitHub link above)
+         }
+ 
+         function bx(rr, Wr, or) {
+           var mr, xr;
+           return Math.max(0, null !== (mr = null === (xr = rr[Wr]) || void 0 === xr ? void 0 : xr[or]) && void 0 !== mr ? mr : 0)
+         }
+ 
+         function Gx(rr, Wr, or) {
+           const mr = new Set([Wr]),
+             xr = [Wr];
+           for (; xr.length > 0;) {
+             const Wr = xr.pop();
+             if (Wr === or) return !0;
+             rr[Wr].forEach((rr => {
+               mr.has(rr) || (mr.add(rr), xr.push(rr))
```

#### 192. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13331-L13435` → after: `L4352-L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4352-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4352-L4388) · [Before (L13331-L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13331-L13435)

```diff
-           const {
-             isTrusted: cs
-           } = ws;
-           Ks.current = {
-             pointerId: Gs,
-             ring: lw(Es.current),
-             stopWatching: () => {
-               window.removeEventListener("pointerdown", us, {
-                 capture: !0
-               }), ns()
-             },
-             timer: setTimeout((() => {
-               bs(), (0, Ew.k)(nw.C.DropStack, {
-                 isTrusted: cs,
-                 timeStamp: performance.now()
-               }) && Uw.e.play("lockLocked")
- ... (89 more removed lines; see GitHub link above)
+           return !1
+         }
+ 
+         function tx(rr, Wr, or) {
+           const mr = rr.map(((Wr, or) => function(rr, Wr) {
+               const or = new Set,
+                 mr = [Wr];
+               for (; mr.length > 0;) rr[mr.pop()].forEach((rr => {
+                 or.has(rr) || (or.add(rr), mr.push(rr))
+               }));
+               return or
+             }(rr, or))),
+             xr = rr.map((rr => {
+               const Wr = Array.from(rr);
+               return new Set(Wr.filter((rr => !Wr.some((Wr => Wr !== rr && mr[Wr].has(rr))))))
+             }));
+ ... (21 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13437-L13440` → after: `L4390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4390) · [Before (L13437-L13440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13437-L13440)

```diff
-         }, this.onEnd = ss => {
-           for (let ws = 0; ws < ss.changedTouches.length; ws++) this.release(ss.changedTouches[ws].identifier)
-         }, this.onVisibilityChange = () => {
-           document.hidden && this.releaseAll()
+           return null === Vr ? null : Vr.arrow
```

#### 194. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13442-L13448` → after: `L4392-L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4392-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4392-L4429) · [Before (L13442-L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13442-L13448)

```diff
-       }
-       start() {
-         const ss = {
-           passive: !0
-         };
-         return document.addEventListener("touchstart", this.onStart, ss), document.addEventListener("touchmove", this.onMove, ss), document.addEventListener("touchend", this.onEnd, ss), document.addEventListener("touchcancel", this.onEnd, ss), document.addEventListener("visibilit … [truncated]
-           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+ 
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
+ ... (22 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13450-L13582` → after: `L4431-L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4431-L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4431-L4444) · [Before (L13450-L13582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13450-L13582)

```diff
-       }
-       releaseMissing(ss) {
-         for (const ws of [...this.followed.keys()])(0, Nw.f)(ss, ws) || this.release(ws)
-       }
-       releaseAll() {
-         for (const ss of [...this.followed.keys()]) this.release(ss)
-       }
-       release(ss) {
-         const ws = this.followed.get(ss);
-         if (!ws) return;
-         this.followed.delete(ss);
-         for (const ns of this.followed.values())
-           if (ns.key === ws.key) return;
-         (0, Dw.k)(ws.hit, !1);
-         const {
-           key: Gs
- ... (117 more removed lines; see GitHub link above)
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

#### 196. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13584-L13831` → after: `L4446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4446) · [Before (L13584-L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13584-L13831)

```diff
-           })
-         })
-       })),
-       CG = (0, ns.memo)((function() {
-         const ss = QG(),
-           ws = (0, uG.d)(),
-           Gs = ss || ws,
-           {
-             clientEscMenuOptions: us
-           } = (0, ms.t)(["clientEscMenuOptions"]),
-           cs = us.touchActionButtons;
-         (0, ns.useEffect)((() => new JG(Jw.i).start()), []), (0, ns.useEffect)((() => {
-           xs.j.bo(ew.d)
-         }), [Gs]);
-         const Ks = (0, ns.useRef)(null),
-           bs = (0, cG.g)(cs, Ks);
- ... (232 more removed lines; see GitHub link above)
+           })), or
```

#### 197. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13838-L13871` → after: `L4449-L4455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4449-L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4449-L4455) · [Before (L13838-L13871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13838-L13871)

```diff
-     function vG(ss) {
-       return "string" === typeof ss ? "" : {
-         ...ss,
-         str: ""
-       }
-     }
- 
-     function YG(ss, ws) {
-       const Gs = pG(ss),
-         us = pG(ws);
-       if (null === Gs || null === us || ss.length !== ws.length || Gs.part !== us.part || Gs.before !== us.before) return null;
-       if (!ss.every(((ss, us) => us === Gs.part ? VG()(vG(ss), vG(ws[us])) : VG()(ss, ws[us])))) return null;
-       const ns = Math.max(Gs.decimals, us.decimals);
-       if (ns > 20) return null;
-       const cs = (Gs.amount + us.amount).toFixed(ns);
-       if (Number(cs) > Number.MAX_SAFE_INTEGER) return null;
- ... (18 more removed lines; see GitHub link above)
+         function vx(rr, Wr) {
+           const or = new Set(rr.resultKeys);
+           return Array.from(Wr.keys()).every((rr => or.has(rr))) ? Wr : new Map(Array.from(Wr).filter((rr => {
+             let [Wr] = rr;
+             return or.has(Wr)
+           })))
+         }
```

#### 198. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13873-L13875` → after: `L4457-L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4457-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4457-L4471) · [Before (L13873-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13873-L13875)

```diff
-       function Ks(ws) {
-         ss.current = ss.current.filter((ss => ss.id !== ws))
-       }
+         function Mx(rr, Wr, or) {
+           const mr = new Map;
+           return rr.nodeKeys.forEach(((xr, Vr) => {
+             const Zr = Wr.get(rr.resultKeys[Vr]);
+             if (void 0 !== Zr) return void mr.set(xr, {
+               ...Zr,
+               isStale: !1
+             });
+             const dr = or.get(xr);
+             void 0 !== dr && mr.set(xr, {
+               ...dr,
+               isStale: !0
+             })
+           })), mr
+         }
```

#### 199. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13877-L13912` → after: `L4473-L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4473-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4473-L4477) · [Before (L13877-L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13877-L13912)

```diff
-       function Us(Gs, us, ns, cs, Es) {
-         if (Es && aG(Gs)) {
-           const ws = ss.current.filter((ss => ss.isMessage && aG(ss.content)));
-           ws.length >= 6 && (clearTimeout(ws[0].removeTimeout), Ks(ws[0].id))
-         }
-         const bs = (0, tG.e)(),
-           os = setTimeout((() => {
-             Ks(bs), ws()
-           }), cs);
-         qs.gameBridge.send("recordFlyingMiddleText", {
-           content: Gs,
-           Sc: us,
-           angle: ns,
-           tc: cs
-         }), ss.current.push({
-           id: bs,
- ... (20 more removed lines; see GitHub link above)
+         function Jx(rr) {
+           const Wr = new Set(rr.nodes.map((rr => rr.game_category_id)));
+           return rr => {
+             const or = fm(rr);
+             return Wr.size > 1 ? `${rr.game_category_id} / ${or}` : or
```

#### 200. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13914-L13947` → after: `L4479-L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4479-L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4479-L4491) · [Before (L13914-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13914-L13947)

```diff
-         }] : [ws.toString()], us, ns, 1e3, !1)
-       })), (0, bs.i)("flyingMiddleMessage", (ss => {
-         let {
-           content: ws,
-           Sc: ns,
-           tc: Ks
-         } = ss, bs = !1;
-         for (let Gs = cs.current.length - 1; Gs >= 0 && !bs; Gs--) {
-           const ss = cs.current[Gs],
-             us = ss.Sc === ns && ss.tc === Ks ? YG(ss.content, ws) : null;
-           null !== us && (ss.content = us, bs = !0)
-         }
-         bs || cs.current.push({
-           content: ws,
-           Sc: ns,
-           tc: Ks
- ... (18 more removed lines; see GitHub link above)
+         }
+ 
+         function qx(rr, Wr) {
+           const or = rr => {
+             const or = Wr.get(Um(rr));
+             return void 0 === or || or.isStale ? null : or
+           };
+           return rr.edges.map((rr => {
+             var Wr, mr;
+             return {
+               edge: rr,
+               fromCounts: or(rr.from),
+               edgeCounts: null !== (Wr = null === (mr = or(rr.to)) || void 0 === mr ? void 0 : mr.incomingEdges.get(Um(rr.from))) && void 0 !== Wr ? Wr : null
```

#### 201. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13949-L13951` → after: `L4493-L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4493-L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4493-L4503) · [Before (L13949-L13951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13949-L13951)

```diff
-             return Es
-           }(us.current);
-           us.current = Es, Gs.current = Date.now(), Us(ss, ws, Es, ns, !0)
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
```

#### 202. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13953-L13957` → after: `L4505-L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4505-L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4505-L4518) · [Before (L13953-L13957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13953-L13957)

```diff
-         if (!Es.current) {
-           const ss = () => {
-             cs.current.length > 0 && os(), 0 === cs.current.length && (clearInterval(Es.current), Es.current = null)
-           };
-           Es.current = setInterval(ss, 200), Gs.current + 200 < Date.now() && ss()
+ 
+         function Yx(rr, Wr) {
+           const or = (rr, Wr) => null !== Wr && Object.hasOwn(rr, Wr) ? Wr : Object.keys(rr).sort()[0];
+           if (null === rr) return null;
+           const mr = or(rr, Wr.gameCategory);
+           if (void 0 === mr) return null;
+           const xr = or(rr[mr], Wr.eventType);
+           if (void 0 === xr) return null;
+           const Vr = or(rr[mr][xr], Wr.eventValue);
+           return void 0 === Vr ? null : {
+             gameCategory: mr,
+             eventType: xr,
+             eventValue: Vr
+           }
```

#### 203. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13959-L13979` → after: `L4520-L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4520-L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4520-L4549) · [Before (L13959-L13979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13959-L13979)

```diff
-         for (; cs.current.length > 4;) os()
-       })), (0, bs.i)("forceFlyingMiddleMessage", (ss => {
-         let {
-           content: ws,
-           Sc: Gs,
-           angle: us,
-           tc: ns
-         } = ss;
-         Us(ws, Gs, us, ns, !0)
-       })), (0, ns.useEffect)((() => () => {
-         clearInterval(Es.current), Es.current = null;
-         for (const ws of ss.current) clearTimeout(ws.removeTimeout)
-       }), []), (0, RG.g)(ss.current.some((ss => ss.isMessage))), (0, Zs.jsx)("div", {
-         className: "FlyingMiddleTextWrapper",
-         children: ss.current.map((ss => {
-           const {
- ... (5 more removed lines; see GitHub link above)
+ 
+         function sx(rr, Wr) {
+           return null === rr ? [] : Object.keys(rr).sort().map((rr => ({
+             value: rr,
+             label: Wr(rr)
+           })))
+         }
+ 
+         function yx(rr, Wr, or, mr) {
+           var xr;
+           const Vr = rr.find((rr => rr.value === Wr));
+           return void 0 !== Vr ? Vr : or && null !== Wr ? {
+             value: Wr,
+             label: mr(Wr)
+           } : null !== (xr = rr[0]) && void 0 !== xr ? xr : null
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L13981-L14252` → after: `L4551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4551) · [Before (L13981-L14252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L13981-L14252)

```diff
-           return ss.pos || (ss.pos = function(ss, ws) {
-             const Gs = 50 / (ss ** .7 * .35);
-             return {
-               x: Gs * Math.sin(ws),
-               y: -Gs * Math.cos(ws)
-             }
-           }(us, cs)), (0, Zs.jsx)(NG, {
-             className: "FlyingMiddleText",
-             classNames: "FlyingMiddleText",
-             timeout: ns,
-             enterActiveStyle: {
-               transform: `translate(${ss.pos.x}vw, ${ss.pos.y}vh)`,
-               transition: `transform ${ns}ms ease-out`
-             },
-             children: (0, Zs.jsx)("div", {
-               children: (0, Zs.jsx)(os.b, {
- ... (256 more removed lines; see GitHub link above)
+           const {
```

#### 205. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14254-L14361` → after: `L4553-L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4553-L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4553-L4560) · [Before (L14254-L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14254-L14361)

```diff
-           } = (0, Ds.B)(),
-           {
-             loadingOverlayVisible: Ks
-           } = (0, ms.t)(["loadingOverlayVisible"]),
-           os = (0, uw.E)(),
-           [Us, Ps] = (0, ns.useState)(!1),
-           [xs, Qs] = (0, ns.useState)(!0),
-           [Ms, ls] = (0, ns.useState)(null),
-           Cs = (0, SG.d)();
-         (0, bs.i)(Iu.d, Cs);
-         const rs = (0, Iu.B)(),
-           ys = (0, Iu.u)(),
-           Fs = (0, eu.e)(),
-           zs = (0, gs.i)("respawnButtonText"),
-           Is = (0, gs.i)("usePlayAgainButton"),
-           es = (0, gs.i)("useRespawnButton"),
- ... (92 more removed lines; see GitHub link above)
+           } = (0, Br.v)(), Ur = Nr("general:default"), zr = (0, mr.useCallback)((rr => "" === rr ? Ur : rr), [Ur]), Dr = (0, mr.useCallback)((rr => ux(rr, Nr)), [Nr]);
+           let Kr = Vr;
+           if (null !== Er) {
+             const rr = Vr.gameCategory === Er.gameCategory && Vr.eventType === Er.eventType;
+             Kr = {
+               gameCategory: Er.gameCategory,
+               eventType: Er.eventType,
+               eventValue: rr ? Vr.eventValue : null
```

#### 206. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14383-L14398` → after: `L4563-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4563-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4563-L4576) · [Before (L14383-L14398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14383-L14398)

```diff
-         }), [jw]);
-         const Uw = Ew || jw && !Us,
-           Pw = (Us && xs || Uw) && !Ks,
-           xw = os && As && null !== (ss = null === (ws = (0, vs.d)()) || void 0 === ws ? void 0 : ws.getBoundButton("menuConfirm")) && void 0 !== ss ? ss : null,
-           qw = ss => Gw ? ss : cs("respawnPage:actionInSeconds", {
-             action: ss,
-             seconds: Hs.current
-           }),
-           kw = (0, Zs.jsxs)(Zs.Fragment, {
-             children: [null === xw && (Ts.current ? cs("respawnPage:pressAnywhereToContinue") : Gw ? cs("respawnPage:respawning") : qw(cs("general:respawn"))), null !== xw && (0, Zs.jsx)(Du.e, {
-               text: cs("controller:screensPressToContinue", {
-                 button: Du.f
-               }),
-               glyph: xw,
-               className: "AutoRespawnContinueGlyph"
-             })]
+           const Lr = dr || null !== Er,
+             lr = (0, mr.useMemo)((() => sx(xr, Dr)), [xr, Dr]),
+             Qr = (0, mr.useMemo)((() => yx(lr, Kr.gameCategory, Lr, Dr)), [lr, Kr.gameCategory, Lr, Dr]),
+             Fr = null === Qr ? null : null !== (Wr = null === xr || void 0 === xr ? void 0 : xr[Qr.value]) && void 0 !== Wr ? Wr : null,
+             ar = (0, mr.useMemo)((() => sx(Fr, zr)), [Fr, zr]),
+             Cr = (0, mr.useMemo)((() => yx(ar, Kr.eventType, Lr, zr)), [ar, Kr.eventType, Lr, zr]),
+             Ar = null === Cr ? null : null !== (or = null === Fr || void 0 === Fr ? void 0 : Fr[Cr.value]) && void 0 !== or ? or : null,
+             fr = (0, mr.useMemo)((() => sx(Ar, zr)), [Ar, zr]),
+             Or = (0, mr.useMemo)((() => yx(fr, Kr.eventValue, dr, zr)), [fr, Kr.eventValue, dr, zr]);
+           let kr = null;
+           null !== Qr && null !== Cr && null !== Or && (kr = {
+             gameCategory: Qr.value,
+             eventType: Cr.value,
+             eventValue: Or.value
```

#### 207. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14400-L14409` → after: `L4578-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4578-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4578-L4590) · [Before (L14400-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14400-L14409)

```diff
-         return (0, Zs.jsx)(iG.e, {
-           showing: Us,
-           globallyUniqueKey: "RespawnComponent",
-           alwaysMountChildren: !0,
-           children: (0, Zs.jsx)(cu.b, {
-             show: Us || Uw,
-             className: Es()({
-               RespawnFramingPostMatch: Uw,
-               RespawnBannerTail: Uw && !Ew,
-               RespawnOverGameResults: Jw
+           const hr = null === Qr || null === Cr ? [] : fr.map((rr => ({
+               gameCategory: Qr.value,
+               eventType: Cr.value,
+               eventValue: rr.value
+             }))).filter(gr),
+             cr = (rr, Wr, or) => rr.length > 0 || or && null !== Wr;
+           if (!cr(lr, Kr.gameCategory, Lr)) return;
+           const br = rr => (0, wr.jsx)(Mr.e, {
+             delayShow: 0,
+             hideTooltip: null === Er,
+             tooltipInner: (0, wr.jsx)("div", {
+               className: "CircleInfoTooltip",
+               children: null === Er || void 0 === Er ? void 0 : Er.hoverInfo
```

#### 208. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14411-L14617` → after: `L4592-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4592-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4592-L4594) · [Before (L14411-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14411-L14617)

```diff
-             "data-holds-camera-keeper": "",
-             children: (0, Zs.jsxs)(su.b, {
-               close: () => {
-                 Ps(!1)
-               },
-               togglePointerLock: !1,
-               closeOnPressBackground: !1,
-               className: "RespawnBackgroundScreen",
-               padLayerKind: Ss.current || Ks ? null : "death",
-               padBackCloses: !1,
-               cameraKeeper: !0,
-               children: [(0, ou.is99NightsCrazyGamesBundle)() && (0, Zs.jsx)(uu.d, {
-                 onClick: Ku.i,
-                 children: cs("homePage:backToGames")
-               }), (0, Zs.jsxs)("div", {
-                 className: "RespawnContainer",
- ... (191 more removed lines; see GitHub link above)
+             children: (0, wr.jsx)("div", {
+               className: "StudioEventPickerDropdown",
+               children: rr
```

#### 209. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14693-L14764` → after: `L4597-L4609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4597-L4609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4597-L4609) · [Before (L14693-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14693-L14764)

```diff
-         return null !== os && Us.current.key !== os && (Us.current = {
-           key: os,
-           at: performance.now()
-         }), (0, ns.useEffect)((() => {
-           null === os ? (0, zu.f)() : (0, zu.c)(os)
-         }), [os]), (0, Yu.p)(bs), (0, Yu.e)(bs), (0, Zs.jsx)(iG.e, {
-           showing: bs,
-           globallyUniqueKey: "PostMatchScreen",
-           children: bs && null !== ws && (0, Zs.jsx)(Xu, {
-             Qo: ws,
-             arrivedAt: Us.current.at,
-             close: () => {
-               Es(ws.matchKey)
-             }
-           }, ws.matchKey)
-         })
- ... (56 more removed lines; see GitHub link above)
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
```

#### 210. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14766-L14782` → after: `L4611-L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4611-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4611-L4646) · [Before (L14766-L14782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14766-L14782)

```diff
-               }), (0, Zs.jsx)(sn, {
-                 enabled: Us,
-                 close: us,
-                 advancedToggle: qs ? {
-                   open: Ps,
-                   toggle: () => {
-                     xs(!Ps)
-                   }
-                 } : null
-               })]
-             })]
-           }), (0, Zs.jsxs)("div", {
-             className: "PostMatchBody",
-             children: [Ps && (0, Zs.jsx)(pu, {
-               view: Ks
-             }), !Ps && ws.columns.length > 0 && (0, Zs.jsx)(Ru.e, {
- ... (1 more removed lines; see GitHub link above)
+               }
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
+ ... (20 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14850-L14955` → after: `L4649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4649) · [Before (L14850-L14955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14850-L14955)

```diff
-         });
-         if (ns.length < 2) return null
-       }
-       return null !== us && ns.length > 2 && (0, tu.j)(ws.Qo) ? (0, Zs.jsxs)("span", {
-         children: [Gs("postMatch:yourPlace", {
-           place: String((0, tu.l)(us)),
-           count: String(ws.rows.length)
-         }), !us.won && void 0 !== cs && ` \xb7 ${Gs("postMatch:playerWins",{name:cs.name})}`]
-       }) : void 0 !== cs ? (0, Zs.jsx)("span", {
-         children: Gs("postMatch:playerWins", {
-           name: cs.name
-         })
-       }) : null
-     }
- 
-     function sn(ss) {
- ... (90 more removed lines; see GitHub link above)
+         }
```

#### 212. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14958-L14967` → after: `L4652-L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4652-L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4652-L4655) · [Before (L14958-L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14958-L14967)

```diff
-           var us;
-           let {
-             Cs: ns,
-             screenPos: cs
-           } = Gs;
-           const Es = ss.current;
-           null === (us = ws.current) || void 0 === us || us.cancel(), Es.classList.remove("HitmarkerCrit"), cs ? (Es.style.left = `${cs.x}%`, Es.style.top = `${cs.y}%`) : (Es.style.left = "50%", Es.style.top = "50%"), Es.style.rotate = 16 * (Math.random() - .5) + "deg", ns && Es. … [truncated]
-           const Ks = Es.animate(ns ? nn : un, ns ? En : cn);
-           ws.current = Ks, Ks.onfinish = () => {
-             Es.classList.remove("HitmarkerCrit")
+           return {
+             game_category_id: rr.gameCategory,
+             event_type: rr.eventType,
+             event_value: rr.eventValue
```

#### 213. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L14970-L14993` → after: `L4658-L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4658-L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4658-L4664) · [Before (L14970-L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L14970-L14993)

```diff
-         return (0, bs.i)("localGunHitmarker", (ss => {
-           let {
-             Cs: ws
-           } = ss;
-           Gs({
-             Cs: ws
-           })
-         })), (0, bs.i)("yourAttackHit", (ss => {
-           let {
-             Cs: ws,
-             screenPos: us
-           } = ss;
-           Gs({
-             Cs: ws,
-             screenPos: ms.e.get("isTouchScreen") ? us : void 0
-           })
- ... (8 more removed lines; see GitHub link above)
+         const jx = .01,
+           rV = .1;
+ 
+         function WV(rr) {
+           return Math.min(1, rr).toLocaleString(void 0, {
+             style: "percent",
+             maximumFractionDigits: 0
```

#### 214. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15106-L15111` → after: `L4667-L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4667-L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4667-L4668) · [Before (L15106-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15106-L15111)

```diff
-       }), []);
-       const us = (0, kn.g)();
-       return (0, Zs.jsx)("div", {
-         className: "Killfeed",
-         children: ws.current.map((ss => {
-           var ws, Gs, ns;
+ 
+         function oV(rr) {
```

#### 215. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15113-L15127` → after: `L4670-L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4670-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4670-L4680) · [Before (L15113-L15127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15113-L15127)

```diff
-             kill: cs,
-             arrivedAt: Ks,
-             deadName: bs,
-             killerName: os,
-             withItem: Us,
-             wasHeadshot: Ps,
-             killstreak: xs,
-             killstreakLabel: qs,
-             isLocal: ks,
-             killerBackground: Qs,
-             deadBackground: Ms,
-             killerColour: ls,
-             deadColour: Cs,
-             reactId: ms,
-             isFriend: gs
+             gameName: Wr,
+             gameAnalyticsId: or,
+             enabled: xr,
+             playerTotalsState: Vr,
+             includesPlayersFromBeforeTracking: Zr,
+             setIncludesPlayersFromBeforeTracking: dr,
+             shape: gr,
+             setShape: Xr,
+             picks: nr,
+             onPicksChange: Sr,
+             openedEvent: Er = null
```

#### 216. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15129-L15150` → after: `L4682-L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4682-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4682-L4730) · [Before (L15129-L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15129-L15150)

```diff
-           const rs = null !== (ws = null === us || void 0 === us || null === (Gs = us.mark) || void 0 === Gs ? void 0 : Gs.call(us, cs, Ks)) && void 0 !== ws ? ws : null;
-           return (0, Zs.jsxs)("div", {
-             className: Es()("IndividualKillWrapper SmallTextLight", null === rs || void 0 === rs ? void 0 : rs.className, {
-               Local: ks
-             }),
-             style: {
-               "--killfeedBackground": `linear-gradient(90deg, ${Qs} calc(100% - 10rem), ${Ms} 100%)`,
-               "--killfeedKillerColour": null !== ls && void 0 !== ls ? ls : void 0,
-               "--killfeedDeadColour": null !== Cs && void 0 !== Cs ? Cs : void 0
-             },
-             children: [xs >= 2 && null === qs && (0, Zs.jsx)("div", {
-               className: "KillfeedKillstreak",
-               children: (0, Zu.S)(xs)
-             }), (0, Zs.jsx)("div", {
-               className: "KillfeedKillerName",
-               children: os
- ... (6 more removed lines; see GitHub link above)
+           const {
+             t: Ur
+           } = (0, Br.v)(), {
+             userContext: zr
+           } = (0, Nr.d)(), Dr = function(rr) {
+             let {
+               gameAnalyticsId: Wr,
+               shape: or,
+               includesPlayersFromBeforeTracking: xr,
+               enabled: Vr
+             } = rr;
+             const {
+               userContext: Zr
+             } = (0, Nr.d)(), dr = (0, mr.useMemo)((() => ex(Wr, or, xr)), [Wr, or, xr]), [Rr, gr] = (0, mr.useState)(new Map), [Xr, nr] = (0, mr.useState)(null), Sr = (0, mr.useRef)(new Set), [Er, Br] = (0, mr.useState)(0), Ur = (0, mr.useRef)(dr), zr = (0, mr.useRef)(null);
+             (0, mr.useEffect)((() => {
+               if (Ur.current = dr, gr((rr => vx(dr, rr))), !Vr || Xr === dr) return;
+ ... (33 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15152-L15267` → after: `L4732-L4782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4732-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4732-L4782) · [Before (L15152-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15152-L15267)

```diff
-               children: (0, Zs.jsx)(hs.e, {
-                 itemName: Us,
-                 amount: 0,
-                 gunTransform: "scaleX(-1)",
-                 itemMarginTop: 0
-               })
-             }), Ps ? (0, Zs.jsx)(Rs.e, {
-               name: "crosshairs",
-               className: "3x KillfeedHeadshotIcon"
-             }) : null, (null === rs || void 0 === rs ? void 0 : rs.tag) && (0, Zs.jsx)("div", {
-               className: "KillfeedTag",
-               children: rs.tag
-             }), (0, Zs.jsx)("div", {
-               className: "KillfeedDeadName",
-               children: null !== (ns = null === rs || void 0 === rs ? void 0 : rs.victimName) && void 0 !== ns ? ns : bs
-             }), gs.dead && (0, Zs.jsx)(Pn.c, {})]
- ... (100 more removed lines; see GitHub link above)
+               pr = (0, mr.useMemo)((() => {
+                 const rr = Dr.current.gameAnalyticsId === Wr ? Dr.current.shown : new Map;
+                 return Mx(dr, Rr, rr)
+               }), [dr, Rr, Wr]);
+             return (0, mr.useEffect)((() => {
+               Dr.current = {
+                 gameAnalyticsId: Wr,
+                 shown: pr
+               }
+             }), [Wr, pr]), {
+               shown: pr,
+               hasFailed: Xr === dr,
+               retry: () => {
+                 nr(null)
+               }
+             }
+ ... (35 more added lines; see GitHub link above)
```

#### 218. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15269-L15272` → after: `L4784-L4786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4784-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4784-L4786) · [Before (L15269-L15272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15269-L15272)

```diff
-               className: "DirectionArrow",
-               style: {
-                 fontSize: ns.style.fontSize,
-                 opacity: ns.style.opacity
+               addAllLabel: Ur("studioEventFlow:addAll"),
+               onAddAll: rr => {
+                 Xr((Wr => ax(Wr, rr.map(Px))))
```

#### 219. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15274-L15277` → after: `L4788-L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4788-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4788-L4904) · [Before (L15274-L15277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15274-L15277)

```diff
-               children: [(0, Zs.jsxs)("div", {
-                 className: "DirectionArrowChevron",
-                 ref: ss => {
-                   Gs[us] && (Gs[us].chevronElement = ss)
+               lockedTo: Cr
+             }),
+             kr = Cx(gr).length,
+             hr = gr.nodes.length >= Em,
+             cr = (0, wr.jsxs)(wr.Fragment, {
+               children: [Or, (0, wr.jsxs)(yW, {
+                 children: [hr && (0, wr.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: Ur("studioEventFlow:full", {
+                     maxNodes: Em
+                   })
+                 }), "done" === Lr.status && Lr.shape === gr && (0, wr.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: Lr.message
+                 }), (0, wr.jsx)(pr.cb, {
+                   disabled: gr.nodes.length < 2 || "connecting" === Lr.status,
+ ... (101 more added lines; see GitHub link above)
```

#### 220. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15279-L15291` → after: `L4906-L4933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4906-L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4906-L4933) · [Before (L15279-L15291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15279-L15291)

```diff
-                 children: [(0, Zs.jsxs)("div", {
-                   className: "DirectionArrowShadowLayer",
-                   children: [(0, Zs.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   }), (0, Zs.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   })]
-                 }), (0, Zs.jsxs)("div", {
-                   className: "DirectionArrowBarLayer",
-                   children: [(0, Zs.jsx)("div", {
-                     className: "DirectionArrowBar",
-                     style: {
-                       background: cs
+                 nodeTooltip: (Wr, or) => {
+                   if (null === Wr) return;
+                   const mr = rr(Wr.playerCount, Wr.relativeError, or ? "studioEventFlow:nodePlayersAfter" : "studioEventFlow:nodePlayers", or ? "studioEventFlow:nodePlayersAfterApproximate" : "studioEventFlow:nodePlayersApproximate");
+                   return null === Wr.medianFirstPlaytimeMs ? mr : `${mr} ${Ur("studioEventFlow:nodeTime",{time:(0,xW.u)(Wr.medianFirstPlaytimeMs)})}`
+                 },
+                 edgeLabel: rr => null === rr ? "\u2026" : null === rr.medianDeltaMs ? "\u2013" : (0, xW.u)(rr.medianDeltaMs),
+                 edgeTooltip: (Wr, or) => {
+                   if (null === Wr) return;
+                   let mr = rr(Wr.playerCount, Wr.relativeError, "studioEventFlow:edgePlayers", "studioEventFlow:edgePlayersApproximate");
+                   return null !== or && !or.isStale && or.playerCount > 0 && (mr = `${mr} ${Ur("studioEventFlow:edgeShare",{share:WV(Wr.playerCount/or.playerCount)})}`), null === Wr.medianDeltaMs ? mr : `${mr} ${Ur("studioEventFlow:edgeTime",{time:(0,xW.u)(Wr.medianDeltaMs)})}`
+                 }
+               }
+             }), [Ur]),
+             Gr = (0, mr.useMemo)((() => {
+               const rr = function(rr, Wr, or) {
+                 const mr = rr => {
+ ... (12 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15293-L15296` → after: `L4935-L4945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4935-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4935-L4945) · [Before (L15293-L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15293-L15296)

```diff
-                   }), (0, Zs.jsx)("div", {
-                     className: "DirectionArrowBar",
-                     style: {
-                       background: cs
+                   })),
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
```

#### 222. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15298` → after: `L4947-L4976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4947-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4947-L4976) · [Before (L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15298)

```diff
-                   })]
+                   }))
+                 }
+               }(gr, Dr.shown, br);
+               return null === Er ? rr : {
+                 ...rr,
+                 nodes: rr.nodes.map((rr => rr.event_type === Er.eventType && rr.event_value === Er.eventValue ? {
+                   ...rr,
+                   isOpened: !0
+                 } : rr))
+               }
+             }), [gr, Dr.shown, br, Er]);
+           return (0, wr.jsx)(Lx, {
+             title: Ur("Event Flow"),
+             hoverInfo: Ur("studioEventFlow:hoverInfo"),
+             status: dm(Vr),
+             graph: Gr,
+ ... (14 more added lines; see GitHub link above)
```

#### 223. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15300-L15304` → after: `L4978-L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4978-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L4978-L5039) · [Before (L15300-L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15300-L15304)

```diff
-               }), (0, Zs.jsx)("div", {
-                 className: "DirectionArrowMarker",
-                 style: {
-                   background: cs,
-                   boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${cs}`
+               }), Ar && (0, wr.jsxs)("div", {
+                 className: "SmallTextLight",
+                 children: [(0, wr.jsx)(Kr.e, {
+                   name: "triangle-exclamation"
+                 }), " ", Ur("studioEventFlow:mixedEvents")]
+               }), fr && (0, wr.jsxs)("div", {
+                 className: "SmallTextLight",
+                 children: [(0, wr.jsx)(Kr.e, {
+                   name: "triangle-exclamation"
+                 }), " ", Ur("studioEventFlow:allGameCategoriesEvents")]
+               }), Dr.hasFailed && (0, wr.jsxs)(wr.Fragment, {
+                 children: [(0, wr.jsxs)("div", {
+                   className: "SmallTextLight",
+                   children: [(0, wr.jsx)(Kr.e, {
+                     name: "triangle-exclamation"
+                   }), " ", Ur("studioEventFlow:countsFailed")]
+ ... (46 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15306-L15324` → after: `L5041-L5047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5041-L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5041-L5047) · [Before (L15306-L15324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15306-L15324)

```diff
-               }), ns.text && (0, Zs.jsx)("div", {
-                 className: "DirectionArrowLabel SmallTextLight",
-                 style: {
-                   color: cs,
-                   fontWeight: ns.style.fontWeight,
-                   fontStyle: ns.style.fontStyle
-                 },
-                 children: (0, Zs.jsx)(os.b, {
-                   text: ns.text
-                 })
-               }), ns.shouldShowDistance && (0, Zs.jsx)("div", {
-                 className: "DirectionArrowDistance SmallTextLight",
-                 ref: ss => {
-                   Gs[us] && (Gs[us].distanceElement = ss)
-                 },
-                 style: {
- ... (3 more removed lines; see GitHub link above)
+               }(or, rr, Wr)))
+             },
+             onRemoveEdge: (rr, Wr) => {
+               Xr((or => function(rr, Wr, or) {
+                 return {
+                   ...rr,
+                   edges: rr.edges.filter((rr => !Cm(rr.from, Wr) || !Cm(rr.to, or)))
```

#### 225. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15326-L15485` → after: `L5049-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5049-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5049-L5057) · [Before (L15326-L15485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15326-L15485)

```diff
-               })]
-             }, us)
-           }))
-         })
-       })),
-       hn = .5;
-     const Sn = (0, ns.memo)((function(ss) {
-         let {
-           isTouchScreen: ws
-         } = ss;
-         return (0, Zs.jsxs)("div", {
-           className: "BottomRightElements",
-           "data-camera-keeper-host": "",
-           children: [(0, Zs.jsx)(Vn, {}), ws && (0, Zs.jsx)(CG, {})]
-         })
-       })),
- ... (144 more removed lines; see GitHub link above)
+               }(or, rr, Wr)))
+             },
+             onRemoveNode: rr => {
+               Xr((Wr => function(rr, Wr) {
+                 return {
+                   nodes: rr.nodes.filter((rr => !Cm(rr, Wr))),
+                   edges: rr.edges.filter((rr => !Cm(rr.from, Wr) && !Cm(rr.to, Wr)))
+                 }
+               }(Wr, rr)))
```

#### 226. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15487-L15501` → after: `L5059-L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5059-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5059-L5074) · [Before (L15487-L15501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15487-L15501)

```diff
-           },
-           cs = () => us.querySelector(".TopRightIconsContainer"),
-           Es = cs();
-         let Ks;
-         if (Es) Ks = ns(Es);
-         else {
-           const ss = new MutationObserver((() => {
-             const ws = cs();
-             ws && (ss.disconnect(), Ks = ns(ws))
-           }));
-           ss.observe(us, {
-             childList: !0,
-             subtree: !0
-           }), Ks = () => {
-             ss.disconnect()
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
```

#### 227. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15504-L15678` → after: `L5077-L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5077-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5077-L5088) · [Before (L15504-L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15504-L15678)

```diff
-         return () => {
-           Ks(), Gs.style.removeProperty("--InGameHeaderMaxWidth")
-         }
-       }), [ws, ss])
-     }
-     var Xn = Gs(2973),
-       An = Gs(5963),
-       dn = Gs(1935),
-       sc = Gs(1798),
-       wc = Gs(1941),
-       Gc = Gs(1945),
-       uc = Gs(1315),
-       nc = Gs(2818),
-       cc = Gs(1622);
-     const Ec = 2e4,
-       Jc = 6e5,
- ... (159 more removed lines; see GitHub link above)
+         const dV = [
+           [1e9, 1e9, "B"],
+           [1e6, 1e6, "M"],
+           [1e4, 1e3, "K"]
+         ];
+ 
+         function RV(rr) {
+           const Wr = Number(rr.toPrecision(3));
+           for (const [or, mr, xr] of dV)
+             if (Math.abs(Wr) >= or) return `${Number((Wr/mr).toPrecision(3)).toLocaleString("en-GB")}${xr}`;
+           return Wr.toLocaleString("en-GB", {
+             maximumSignificantDigits: 3
```

#### 228. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15680-L15816` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5090) · [Before (L15680-L15816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15680-L15816)

```diff
-         })]
-       });
-       return ns ? (0, bc.createPortal)(cs, document.body) : cs
-     }
-     var mc = Gs(2426);
-     const gc = (0, ns.memo)((function(ss) {
-         let {
-           durationMs: ws,
-           endsAtMs: Gs
-         } = ss;
-         const [, us] = (0, ns.useReducer)((ss => ss + 1), 0), cs = null === Gs ? ws : Math.max(Gs - Date.now(), 0);
-         return (0, ns.useEffect)((() => {
-           if (null === Gs || cs <= 0) return;
-           const ss = setTimeout(us, cs - 1e3 * (Math.ceil(cs / 1e3) - 1));
-           return () => {
-             clearTimeout(ss)
- ... (121 more removed lines; see GitHub link above)
+         }
```

#### 229. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15818-L15821` → after: `L5092-L5093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5092-L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5092-L5093) · [Before (L15818-L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15818-L15821)

```diff
-         function Us() {
-           const ss = performance.now() - cs,
-             Gs = 1e3 * ws / ss;
-           os && !Zs && (null === bs && (bs = Gs), zc.d.setFps(Gs, bs)), ws = 0, cs = performance.now()
+         function gV(rr, Wr) {
+           return Wr >= 60 ? `${rr} min-${Wr/60} h` : `${rr}-${Wr} min`
```

#### 230. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15823` → after: `L5095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5095) · [Before (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15823)

```diff
-         let Ps = setInterval(Us, Oc.e);
+         const XV = oW.plays;
```

#### 231. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15825-L15826` → after: `L5097-L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5097-L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5097-L5098) · [Before (L15825-L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15825-L15826)

```diff
-         function ks() {
-           ws = 0, cs = performance.now(), clearInterval(Ps), Ps = setInterval(Us, Oc.e)
+         function nV(rr) {
+           return rr.toLocaleString("en-GB")
```

#### 232. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L15829-L15854` → after: `L5101-L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5101-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5101-L5118) · [Before (L15829-L15854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L15829-L15854)

```diff
-         function Qs() {
-           const ss = os;
-           os = !document.hidden, !ss && os && ks()
-         }
-         document.addEventListener("visibilitychange", Qs);
-         const Ms = (0, xs.n)(Eu.t, (ss => {
-           const ws = Zs;
-           Zs = (0, Eu.x)(ss), ws && !Zs && ks()
-         }));
-         return () => {
-           ns(), document.removeEventListener("visibilitychange", Qs), Ms(), clearInterval(Ps)
-         }
-       }))), [bs]), (0, Ic.d)((() => {
-         var ss;
-         if (Gs) {
-           const ss = document.createTextNode("");
- ... (10 more removed lines; see GitHub link above)
+         function SV(rr, Wr, or) {
+           return `${rr} / ${""===Wr?or:Wr}`
+         }
+         const EV = {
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
+ ... (2 more added lines; see GitHub link above)
```

#### 233. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16026-L16031` → after: `L5121-L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5121-L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5121-L5148) · [Before (L16026-L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16026-L16031)

```diff
-       function Cs() {
-         clearTimeout(Ms.current), clearTimeout(Qs.current), Ms.current = null, Qs.current = null, xs.current = [], ks.current = {
-           width: 0,
-           level: 0
-         }, ls.current = !0, Es(void 0), bs(0)
-       }
+         function UV(rr) {
+           let {
+             legend: Wr,
+             notes: or = [],
+             reading: mr
+           } = rr;
+           return (0, wr.jsxs)("div", {
+             className: "StudioEventValuesFooter",
+             children: [(Wr.length > 0 || or.length > 0) && (0, wr.jsxs)("div", {
+               className: "StudioStatsChartLegend SmallTextLight",
+               children: [Wr.map((rr => (0, wr.jsxs)("span", {
+                 className: "StudioStatsChartLegendEntry",
+                 children: [(0, wr.jsx)("span", {
+                   className: Zr()("StudioStatsChartLegendSwatch", EV[rr.kind]),
+                   style: {
+                     color: rr.colour
+ ... (12 more added lines; see GitHub link above)
```

#### 234. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16033-L16058` → after: `L5150-L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5150-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5150-L5165) · [Before (L16033-L16058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16033-L16058)

```diff
-       function ms(ss) {
-         Ms.current && clearTimeout(Ms.current), Ms.current = setTimeout((() => {
-           const Gs = ls.current ? void 0 : cs;
-           ls.current = !1;
-           const ns = us.current,
-             Ks = (0, Nc.i)(ss, ns);
-           if (null === Ks) return Ms.current = null, void Es(ss);
-           const bs = Math.floor(Gs / ns),
-             os = (0, Nc.e)(ss, ns, ws);
-           ss > Gs && Yc.c.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), Ks > bs ? (Ks % 5 === 0 && Yc.c.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), Us(), xs.current.push({
-             width: 100,
-             level: bs
-           })) : Ks < bs && xs.current.push({
-             width: 0,
-             level: bs
-           }), ss === Gs && Ks === bs || xs.current.push({
- ... (10 more removed lines; see GitHub link above)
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
+           })
+         }
```

#### 235. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16060-L16079` → after: `L5167-L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5167-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5167-L5176) · [Before (L16060-L16079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16060-L16079)

```diff
-       function Ds() {
-         if (null !== Qs.current) return;
-         if (0 === xs.current.length) return;
-         const {
-           width: ss,
-           level: ws
-         } = xs.current.shift();
-         let Gs;
-         if (ws !== ks.current.level && ws > ks.current.level !== ss > ks.current.width) {
-           const us = ws > ks.current.level;
-           Gs = us ? ss : 100 - ss, Ps.current.style.transition = "none", Ps.current.style.width = us ? "0%" : "100%", Ps.current.offsetWidth
-         } else Gs = Math.abs(ss - ks.current.width);
-         const us = 100 * Gs / 20;
-         Ps.current.style.transition = `width ${us}ms linear`, bs(ss), ks.current = {
-           width: ss,
-           level: ws
- ... (4 more removed lines; see GitHub link above)
+         function DV(rr) {
+           const {
+             t: Wr
+           } = (0, Br.v)();
+           return {
+             short: rr.map((rr => NW(rr, !0))),
+             long: rr.map(((or, mr) => (Wr => Wr === rr.length - 1)(mr) ? Wr("Today, so far") : NW(or, !0)))
+           }
+         }
+         var pV = or(8428);
```

#### 236. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16081-L16114` → after: `L5178-L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5178-L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5178-L5207) · [Before (L16081-L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16081-L16114)

```diff
-       function ys() {
-         clearTimeout(Qs.current), Qs.current = null, xs.current = []
-       }
-       rs.current = ms, (0, ns.useEffect)((() => (0, Kn.h)((() => {
-         Cs();
-         const ss = qs.gameBridge.latest("aura");
-         null !== ss && rs.current(ss)
-       }))), []);
-       const Fs = (0, Nc.i)(cs, Gs),
-         zs = null !== Fs;
-       return (0, ns.useLayoutEffect)((() => {
-         if (ys(), !zs) return;
-         const ss = (0, Nc.e)(cs, Gs, ws);
-         ks.current = {
-           width: ss,
-           level: Fs
- ... (18 more removed lines; see GitHub link above)
+         function KV(rr) {
+           return rr
+         }
+         const LV = {
+             toPlot: KV,
+             fromPlot: KV,
+             isLog: !1
+           },
+           lV = Array.from({
+             length: 13
+           }, ((rr, Wr) => 0 === Wr ? 0 : 10 ** (Wr - 1)));
+         const QV = .25,
+           FV = .5,
+           aV = 5,
+           CV = {
+             top: 8,
+ ... (14 more added lines; see GitHub link above)
```

#### 237. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16116-L16122` → after: `L5209-L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5209-L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5209-L5235) · [Before (L16116-L16122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16116-L16122)

```diff
-         }), (0, Zs.jsx)("div", {
-           className: "AuraBar",
-           children: (0, Zs.jsx)("div", {
-             ref: Ps,
-             className: "AuraBarBackground",
-             style: {
-               width: `${Ks}%`
+         }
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
+ ... (11 more added lines; see GitHub link above)
```

#### 238. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16124-L16361` → after: `L5237-L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5237-L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5237-L5265) · [Before (L16124-L16361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16124-L16361)

```diff
-           })
-         })]
-       }) : null
-     }
-     var dc = Gs(4768);
- 
-     function ic(ss) {
-       ss.timed && (ss.endedAnimation = ss.timed.animation, ss.timed = null)
-     }
-     const sE = (0, ns.memo)((function() {
-       const ss = (0, ns.useRef)(null),
-         ws = (0, ns.useRef)(null),
-         Gs = (0, ns.useRef)({
-           timed: null,
-           endedAnimation: null
-         });
- ... (222 more removed lines; see GitHub link above)
+           }(Wr.map((rr => rr.median)), Wr.flatMap((rr => [rr.p25, rr.p75])))
+         }
+ 
+         function kV(rr) {
+           var Wr;
+           let {
+             points: or,
+             scale: mr,
+             partialLabel: xr
+           } = rr;
+           const {
+             t: Vr
+           } = (0, Br.v)(), Zr = [{
+             label: Vr("Median"),
+             kind: "line",
+             colour: XV
+ ... (13 more added lines; see GitHub link above)
```

#### 239. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16363-L16507` → after: `L5267-L5293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5267-L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5267-L5293) · [Before (L16363-L16507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16363-L16507)

```diff
-         },
-         qs = ws => {
-           console.error("Screenshot mode: the photo wasn't saved", ws), Ps(ss(ws instanceof UE.c ? "screenshotMode:blank" : "screenshotMode:failed"))
-         };
-       return (0, Zs.jsxs)("div", {
-         className: "ScreenshotModeOverlay",
-         children: [(0, Zs.jsx)("div", {
-           className: "ScreenshotModeViewfinder",
-           "aria-hidden": !0
-         }), (0, Zs.jsx)("div", {
-           className: "ScreenshotModeCentre",
-           "aria-hidden": !0
-         }), us > 0 && (0, Zs.jsx)("div", {
-           className: "ScreenshotModeFlash"
-         }, us), (0, Zs.jsx)("button", {
-           type: "button",
- ... (129 more removed lines; see GitHub link above)
+         }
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
+ ... (11 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16509-L16566` → after: `L5295-L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5295-L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5295-L5417) · [Before (L16509-L16566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16509-L16566)

```diff
-           })
-         })
-       })
-     }));
-     var OE = Gs(11320),
-       IE = Gs(3681),
-       eE = Gs(40517),
-       BE = Gs(11358);
-     Gs(40504);
-     const HE = Object.entries(IE.g);
- 
-     function TE() {
-       const [ss, ws] = (0, ns.useState)(null), Gs = (0, BE.i)("chat effect", (ss => {
-         const Gs = (0, BE.h)(Object.values(eE.e), 3e4, {
-           lowPriority: !0
-         });
- ... (42 more removed lines; see GitHub link above)
+           })), gr = Rr.findLastIndex((rr => null !== rr.median && !rr.isPartial)), Xr = rr => !rr.isPartial, nr = rr => rr.isPartial || rr.index === gr;
+           return (0, wr.jsx)(Jr.c, {
+             width: "100%",
+             height: "100%",
+             children: (0, wr.jsxs)(qr.d, {
+               data: Rr,
+               margin: CV,
+               children: [(0, wr.jsx)(Hr.e, {
+                 stroke: oW.grid,
+                 strokeOpacity: .3,
+                 strokeDasharray: "3 3",
+                 vertical: !1
+               }), (0, wr.jsx)(ur.e, {
+                 dataKey: "label",
+                 stroke: oW.axis,
+                 yn: {
+ ... (107 more added lines; see GitHub link above)
```

#### 241. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16568-L16590` → after: `L5419-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5419-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5419-L5433) · [Before (L16568-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16568-L16590)

```diff
-           })]
-         })
-       }), document.body)
-     }
-     var hE = Gs(37492),
-       SE = Gs(40941),
-       tE = Gs(37283),
-       RE = Gs(40947),
-       WE = Gs(11531);
-     let VE = !1;
-     async function LE(ss, ws) {
-       var Gs, us;
-       const {
-         files: ns
-       } = ws, cs = ns.replayKey();
-       if (null === cs) return "none";
- ... (7 more removed lines; see GitHub link above)
+           })
+         }
+         const cV = {
+           minute: 5,
+           fiveMinutes: 3
+         };
+ 
+         function bV(rr) {
+           let {
+             stats: Wr,
+             eventLabel: or,
+             isPerPlayer: xr,
+             includesPlayersFromBeforeTracking: Vr,
+             setIncludesPlayersFromBeforeTracking: Zr
+           } = rr;
```

#### 242. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16592-L16601` → after: `L5435-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5435-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5435-L5453) · [Before (L16592-L16601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16592-L16601)

```diff
-             files: us
-           } = ws, ns = () => us.replayKey() === Gs, cs = (ss, ws) => {
-             ns() && us.markSaved(ss, ws)
-           };
-           let Es = null;
-           if (ws.pickerSupported()) {
-             try {
-               if (Es = await ws.chooseFile(ss ? null : us.fileHandle()), null === Es) return "Kc"
-             } catch (bs) {
-               ws.onFallback(bs)
+             t: dr
+           } = (0, Br.v)(), [Rr, gr] = (0, mr.useState)("minute"), Xr = AV(xr), {
+             stepMinutes: nr
+           } = tr[Rr], Sr = (Vr ? Wr.byPlaytimeIncludingPlayersFromBeforeTracking : Wr.byPlaytime)[Rr], Er = Sr.map(((rr, Wr) => gV(Wr * nr, (Wr + 1) * nr))), Nr = Sr.map(((rr, Wr) => ({
+             label: Wr * nr + " min",
+             tooltipTitle: Er[Wr],
+             point: rr,
+             tooltipNotes: null === rr ? [] : Xr(rr)
+           }))), Ur = OV(Nr), {
+             legend: zr,
+             notes: Dr
+           } = kV({
+             points: Nr,
+             scale: Ur
+           }), Kr = function(rr) {
+             const Wr = rr.flatMap(((rr, Wr) => null !== rr && rr.playerCount >= mV ? [Wr] : []));
+ ... (3 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16603-L16750` → after: `L5455-L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5455-L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5455-L5464) · [Before (L16603-L16750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16603-L16750)

```diff
-             if (!ns()) throw new Error(WE.e.saveClosed.text)
-           }
-           const Ks = await us.encode();
-           if (null === Ks) {
-             if (null !== Es) throw new Error(WE.e.saveClosed.text);
-             return "none"
-           }
-           if (null !== Es) try {
-             return await ws.write(Es, Ks), cs(Es), "written"
-           } catch (bs) {
-             ws.onFallback(bs)
-           }
-           return cs(null, ws.download(Ks)), "downloaded"
-         }(ss, ws, cs)
-       } finally {
-         VE = !1
- ... (132 more removed lines; see GitHub link above)
+           }(Sr);
+           let Lr = dr("Too few players in each band of playtime to compare them yet.");
+           if (null !== Kr) {
+             const [rr, Wr] = [Sr[Kr.first], Sr[Kr.last]];
+             null !== rr && null !== Wr && (Lr = dr("studioEventValues:playtime", {
+               from: RV(rr.median),
+               fromBand: Er[Kr.first],
+               to: RV(Wr.median),
+               toBand: Er[Kr.last]
+             }))
```

#### 244. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16752-L16754` → after: `L5466-L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5466-L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5466-L5468) · [Before (L16752-L16754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16752-L16754)

```diff
-           Gs.stroke();
-           const qs = (ss, ws, us) => {
-             Gs.beginPath(), Gs.arc(ss, ws, us ? 6 : 5, 0, 2 * Math.PI), Gs.fillStyle = us ? "#ffb914" : "#fcd373", Gs.fill(), Gs.strokeStyle = "#1a1f2e", Gs.lineWidth = 1.5, Gs.stroke()
+           const lr = {
+             fileNameParts: [dr("As players play on"), or, dr(xr ? "Per player" : "Overall"), dr("minute" === Rr ? "20 min" : "1 hour")],
+             getTable: () => [fV(dr, dr("Playtime (min)")), ...Sr.map(((rr, Wr) => [Wr * nr, ...wV(rr)]))]
```

#### 245. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16756-L16969` → after: `L5470-L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5470-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5470-L5498) · [Before (L16756-L16969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16756-L16969)

```diff
-           qs(Ps.cx, Ps.cy, "p1" === Es), qs(xs.cx, xs.cy, "p2" === Es)
-         }), [Es, ws]);
-       (0, ns.useEffect)((() => {
-         bs()
-       }), [bs]);
-       const os = (0, ns.useCallback)(((ss, ns) => {
-           const Es = us.current,
-             Ks = cs.current;
-           if (!Es || !Ks) return;
-           const bs = Es.getBoundingClientRect(),
-             {
-               x: os,
-               y: Zs
-             } = jJ(ss, ns, bs);
-           Gs("p1" === Ks ? [os, Zs, ws[2], ws[3]] : [ws[0], ws[1], os, Zs])
-         }), [Gs, ws]),
- ... (198 more removed lines; see GitHub link above)
+           return (0, wr.jsx)(wW, {
+             title: dr("As players play on"),
+             hoverInfo: dr(xr ? "The median of players' latest values by how long they had played your game in all when they got it, with the middle half shaded. Only players who stay reach the later bands, so those come from fewer, keener players." : "The median for players by ho … [truncated]
+             status: "ready",
+             hasData: Sr.some((rr => null !== rr)),
+             csvExport: lr,
+             className: "StudioEventValuesChart",
+             headerActions: (0, wr.jsxs)(wr.Fragment, {
+               children: [(0, wr.jsx)(pr.cb, {
+                 active: "minute" === Rr,
+                 onClick: () => {
+                   gr("minute")
+                 },
+                 children: dr("20 min")
+               }), (0, wr.jsx)(pr.cb, {
+                 active: "fiveMinutes" === Rr,
+ ... (13 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16971-L17073` → after: `L5500-L5516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5500-L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5500-L5516) · [Before (L16971-L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L16971-L17073)

```diff
-                   children: ss.label
-                 }, ss.label)
-               }))
-             }), (0, Zs.jsx)(oJ, {
-               value: ms,
-               onChange: gs
-             })]
-           }), (0, Zs.jsxs)("div", {
-             className: "ReplayKeyframePopoverActions",
-             children: [(0, Zs.jsx)(uu.h, {
-               className: "ReplayViewerCompactButton",
-               onClick: ys,
-               children: "Use current view"
-             }), (0, Zs.jsx)(uu.q, {
-               className: "ReplayViewerCompactButton",
-               onClick: rs,
- ... (87 more removed lines; see GitHub link above)
+                   disabled: !1
+                 }), dr("Include players from before tracking")]
+               }), (0, wr.jsx)(Mr.c, {
+                 hoverInfo: dr("studioEventValues:includesPlayersFromBeforeTrackingInfo"),
+                 placement: "top"
+               })]
+             }),
+             legend: (0, wr.jsx)(UV, {
+               legend: zr,
+               notes: Dr,
+               reading: Lr
+             }),
+             children: (0, wr.jsx)(hV, {
+               points: Nr,
+               scale: Ur,
+               labelEvery: cV[Rr]
+ ... (1 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17075-L17148` → after: `L5518-L5524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5518-L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5518-L5524) · [Before (L17075-L17148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17075-L17148)

```diff
-         })
-       }));
-     var CJ = Gs(4546);
- 
-     function mJ(ss) {
-       ss.stopPropagation()
-     }
- 
-     function gJ(ss) {
-       let {
-         cluster: ws,
-         bk: Gs,
-         onSeek: us
-       } = ss;
-       const [ns] = ws.markers, cs = ws.markers.length, Es = ws.markers.every((ss => ss.tone === ns.tone));
-       return (0, Zs.jsx)(ts.e, {
- ... (58 more removed lines; see GitHub link above)
+         }
+ 
+         function GV(rr) {
+           return Number(rr.toPrecision(12))
+         }
+ 
+         function tV(rr, Wr) {
```

#### 248. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17150-L17358` → after: `L5526-L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5526-L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5526-L5567) · [Before (L17150-L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17150-L17358)

```diff
-           for (const Es of ss) {
-             const ss = NE(Es.vo, ws, Gs),
-               Ks = cs[cs.length - 1];
-             void 0 !== Ks && (ss - Ks.left) / 100 * us < ns ? Ks.markers.push(Es) : cs.push({
-               left: ss,
-               markers: [Es]
-             })
-           }
-           return cs.flatMap((ss => {
-             const us = ss.markers.filter((ss => ss.vo >= ws)),
-               ns = 0 === us.length ? -1 : NE(us[0].vo, ws, Gs);
-             return ns >= 0 && ns <= 100 ? [{
-               left: ns,
-               markers: us
-             }] : []
-           }))
- ... (193 more removed lines; see GitHub link above)
+           for (let mr = Math.floor(Math.log10(rr)); mr <= Math.ceil(Math.log10(Wr)); mr++)
+             for (const rr of [1, 2, 5]) or.push(GV(rr * 10 ** mr));
+           return or
+         }
+ 
+         function eV(rr) {
+           let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return tV(rr, 10 * rr).find((or => Wr ? or >= rr : or > rr))
+         }
+ 
+         function IV(rr, Wr) {
+           const or = rr.findIndex((rr => rr.isTop));
+           if (-1 !== or && Wr > rr[or].from) return or;
+           const mr = -1 === or ? rr.length : or,
+             xr = rr.slice(0, mr).findIndex((rr => Wr < rr.to));
+           return -1 === xr ? mr - 1 : xr
+ ... (26 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17360-L17391` → after: `L5569-L5570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5569-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5569-L5570) · [Before (L17360-L17391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17360-L17391)

```diff
-               previewTick: Gs
-             })
-           }), [Vs, Jw, Kw]),
-           xw = (0, ns.useCallback)((ss => {
-             if (!Vs) return;
-             ss.stopPropagation();
-             const ws = Bs.current,
-               Gs = "detail" === Vs.track ? Jw(ss.clientX) : Kw(ss.clientX);
-             ws && !ws.didDrag ? Zw(ws.fromTick, ss.currentTarget) : Gs !== Vs.fromTick && ks(Vs.fromTick, Gs), Ls(null), Bs.current = null, ss.currentTarget.releasePointerCapture(ss.pointerId)
-           }), [Vs, ks, Zw, Jw, Kw]),
-           qw = (0, ns.useCallback)((ss => {
-             if (0 !== ss.button) return;
-             vs(null), xs();
-             const ws = Jw(ss.clientX);
-             Hs.current = {
-               pointerId: ss.pointerId,
- ... (16 more removed lines; see GitHub link above)
+               index: Wr,
+               label: or
```

#### 250. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17393-L17485` → after: `L5572-L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5572-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5572-L5592) · [Before (L17393-L17485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17393-L17485)

```diff
-             const us = Math.min(ws.startTick, Gs),
-               ns = Math.max(ws.startTick, Gs);
-             as({
-               startTick: us,
-               endTick: ns
-             })
-           }), [Jw]),
-           Qw = (0, ns.useCallback)((ss => {
-             const ws = Hs.current;
-             if (!ws || ws.pointerId !== ss.pointerId) return;
-             if (Hs.current = null, ss.currentTarget.releasePointerCapture(ss.pointerId), !ws.didSelect) return Ew(), void Gw(ws.startTick, !0);
-             const Gs = Jw(ss.clientX),
-               us = Math.min(ws.startTick, Gs),
-               ns = Math.max(ws.startTick, Gs),
-               cs = {
-                 startTick: us,
- ... (77 more removed lines; see GitHub link above)
+           })), Er = Sr.find((rr => rr.isTop)), Ur = function(rr) {
+             const Wr = rr <= 4 ? 1 : eV(rr / 4);
+             return Array.from({
+               length: Math.ceil(rr / Wr) + 1
+             }, ((rr, or) => or * Wr))
+           }(Math.max(0, ...Sr.map((rr => rr.players))));
+           let zr = "";
+           null !== nr && 1 === nr.playerCount ? zr = Zr(Vr ? "studioEventValues:spreadOnePlayerLatest" : "studioEventValues:spreadOnePlayerTotal", {
+             event: xr,
+             value: RV(nr.median)
+           }) : null !== nr && (zr = Zr(Vr ? "studioEventValues:spreadLatest" : "studioEventValues:spreadTotal", {
+             players: nV(nr.playerCount),
+             event: xr,
+             median: RV(nr.median),
+             p90: RV(nr.p90)
+           })), void 0 !== Er && (zr += ` ${Zr("studioEventValues:spreadTop",{from:RV(Er.from),to:RV(Er.to)})}`);
+ ... (5 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17487-L17567` → after: `L5594-L5603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5594-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5594-L5603) · [Before (L17487-L17567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17487-L17567)

```diff
-           return ss.addEventListener("wheel", ws, {
-             passive: !1
-           }), () => {
-             ss.removeEventListener("wheel", ws)
-           }
-         }), [us, ys, is, ds, Ds]);
-         const Iw = NE(As, ds, is),
-           ew = wJ(As, us),
-           Bw = wJ(ds, us),
-           Hw = us > 0 ? wJ(is, us) : 100,
-           Tw = null !== os,
-           hw = null !== (ws = null === os || void 0 === os ? void 0 : os.inTick) && void 0 !== ws ? ws : 0,
-           Sw = null !== (Gs = null === os || void 0 === os ? void 0 : os.outTick) && void 0 !== Gs ? Gs : us,
-           tw = wJ(hw, us),
-           Rw = Math.max(wJ(Sw, us) - tw, 0),
-           Ww = NE(Math.max(hw, ds), ds, is),
- ... (65 more removed lines; see GitHub link above)
+           return (0, wr.jsx)(wW, {
+             title: Zr("Spread"),
+             hoverInfo: Zr(Vr ? "How players' latest values are spread out: each bar counts the players whose latest value is in that range." : "How players' totals are spread out: each bar counts the players whose values add up to a total in that range."),
+             status: dm(Xr),
+             hasData: Sr.length > 0,
+             csvExport: Dr,
+             className: "StudioEventValuesChart",
+             legend: (0, wr.jsx)(UV, {
+               legend: [],
+               reading: zr
```

#### 252. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17569-L17603` → after: `L5605-L5627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5605-L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5605-L5627) · [Before (L17569-L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17569-L17603)

```diff
-             children: [(0, Zs.jsx)("div", {
-               className: "ReplayTimelineSectionLabel",
-               children: "Overview"
-             }), (0, Zs.jsxs)("div", {
-               ref: zs,
-               className: "ReplayTimelineOverviewTrack",
-               onPointerDown: mw,
-               onPointerMove: gw,
-               onPointerUp: rw,
-               onPointerCancel: rw,
-               role: "slider",
-               "aria-label": "Recording overview",
-               "aria-valuemin": 0,
-               "aria-valuemax": us,
-               "aria-valuenow": As,
-               tabIndex: 0,
- ... (19 more removed lines; see GitHub link above)
+             children: null !== nr && (0, wr.jsx)(Jr.c, {
+               width: "100%",
+               height: "100%",
+               children: (0, wr.jsxs)(jr.e, {
+                 data: Sr,
+                 margin: {
+                   top: 18,
+                   right: 8,
+                   bottom: 0,
+                   left: 0
+                 },
+                 barCategoryGap: "8%",
+                 children: [(0, wr.jsx)(Hr.e, {
+                   stroke: oW.grid,
+                   strokeOpacity: .3,
+                   strokeDasharray: "3 3",
+ ... (7 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17605-L17609` → after: `L5629-L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5629-L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5629-L5646) · [Before (L17605-L17609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17605-L17609)

```diff
-                   "aria-hidden": !0
-                 }), (0, Zs.jsx)("div", {
-                   className: "ReplayTimelineMarkMarker Out Overview",
-                   style: {
-                     left: `${Xw}%`
+                   tickFormatter: rr => {
+                     var Wr, or;
+                     return null !== (Wr = null === (or = Sr[rr]) || void 0 === or ? void 0 : or.label) && void 0 !== Wr ? Wr : ""
+                   },
+                   minTickGap: 6
+                 }), (0, wr.jsx)(Tr.b, {
+                   stroke: oW.axis,
+                   yn: {
+                     fontSize: 11
+                   },
+                   ticks: Ur,
+                   domain: [0, Ur[Ur.length - 1]],
+                   tickFormatter: rr => RV(rr),
+                   width: 40
+                 }), (0, wr.jsx)(Yr.e, {
+                   cursor: {
+ ... (2 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17611` → after: `L5648-L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5648-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5648-L5687) · [Before (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17611)

```diff
-                   "aria-hidden": !0
+                   content: rr => {
+                     var Wr;
+                     let {
+                       active: or,
+                       payload: mr
+                     } = rr;
+                     const xr = null === mr || void 0 === mr || null === (Wr = mr[0]) || void 0 === Wr ? void 0 : Wr.payload;
+                     if (!or || void 0 === xr) return null;
+                     const Vr = Math.round(xr.players / nr.playerCount * 1e3) / 10 + "%";
+                     return (0, wr.jsx)(zV, {
+                       title: xr.label,
+                       rows: [1 === xr.players ? Zr("studioEventValues:tooltipSpreadOnePlayer", {
+                         share: Vr
+                       }) : Zr("studioEventValues:tooltipSpreadPlayers", {
+                         players: nV(xr.players),
+                         share: Vr
+ ... (24 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17613-L17622` → after: `L5689-L5756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5689-L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5689-L5756) · [Before (L17613-L17622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17613-L17622)

```diff
-               }), jw.map((ss => cG(ss, "overview", EG(ss)))), (0, Zs.jsx)("div", {
-                 className: "ReplayTimelineViewport",
-                 style: {
-                   left: `${Bw}%`,
-                   width: `${Math.max(Hw-Bw,.5)}%`
-                 }
-               }), (0, Zs.jsx)("button", {
-                 type: "button",
-                 className: Es()("ReplayTimelinePlayhead Overview", {
-                   Scrubbing: null !== Ss
+               })
+             })
+           })
+         }
+         const MV = 1.5;
+ 
+         function JV(rr, Wr) {
+           const or = er(rr.summary, Wr),
+             mr = ZV(rr.summary, Wr),
+             xr = [];
+           or.playerCount < mV && xr.push({
+             kind: "fewPlayers",
+             players: or.playerCount
+           }), or.max > mr.above && xr.push({
+             kind: "biggest",
+             biggest: or.max,
+ ... (52 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17624-L17675` → after: `L5758-L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5758-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5758-L5763) · [Before (L17624-L17675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17624-L17675)

```diff
-                 style: {
-                   left: `${ew}%`
-                 },
-                 onPointerDown: Mw("overview"),
-                 onPointerMove: lw,
-                 onPointerUp: Cw,
-                 onPointerCancel: Cw,
-                 "aria-label": "Scrub playhead"
-               })]
-             })]
-           }), (0, Zs.jsxs)("div", {
-             className: "ReplayTimelineDetailSection",
-             children: [(0, Zs.jsxs)("div", {
-               className: "ReplayTimelineDetailHeader",
-               children: [(0, Zs.jsx)("span", {
-                 className: "ReplayTimelineSectionLabel",
- ... (36 more removed lines; see GitHub link above)
+                 onClick: () => {
+                   Vr({
+                     gameCategory: xr.gameCategory,
+                     eventType: Wr,
+                     eventValue: or
+                   })
```

#### 257. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17677-L17680` → after: `L5765-L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5765-L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5765-L5869) · [Before (L17677-L17680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17677-L17680)

```diff
-               }), aw && (0, Zs.jsx)("div", {
-                 className: "ReplayTimelineMarkMarker In Detail",
-                 style: {
-                   left: `${vw}%`
+               }, (0, wr.jsx)(Kr.e, {
+                 name: "triangle-exclamation"
+               }), function(rr, Wr, or) {
+                 switch (rr.kind) {
+                   case "fewPlayers":
+                     return 1 === rr.players ? or("studioEventValues:flagOnePlayer", {
+                       event: Wr
+                     }) : or("studioEventValues:flagFewPlayers", {
+                       event: Wr,
+                       players: nV(rr.players)
+                     });
+                   case "biggest":
+                     return or("studioEventValues:flagBiggest", {
+                       event: Wr
+                     });
+                   case "smallest":
+ ... (89 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17682-L17686` → after: `L5871-L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5871-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5871-L5876) · [Before (L17682-L17686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17682-L17686)

```diff
-                 "aria-label": `Play range start at tick ${hw}`
-               }), fw && (0, Zs.jsx)("div", {
-                 className: "ReplayTimelineMarkMarker Out Detail",
-                 style: {
-                   left: `${Yw}%`
+                 interval: "preserveStartEnd",
+                 minTickGap: 6
+               }), (0, wr.jsx)(Tr.b, {
+                 stroke: oW.axis,
+                 yn: {
+                   fontSize: 11
```

#### 259. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17688-L17707` → after: `L5878-L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5878-L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5878-L5883) · [Before (L17688-L17707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17688-L17707)

```diff
-                 "aria-label": `Play range end at tick ${Sw}`
-               }), wG && Aw && (0, Zs.jsx)("div", {
-                 className: "ReplayTimelineSelectionRegion Detail",
-                 style: {
-                   left: `${dw}%`,
-                   width: `${sG}%`
-                 }
-               }), Us && (0, Zs.jsx)(rJ, {
-                 moments: Us,
-                 viewStart: ds,
-                 viewEnd: is,
-                 bk: Ks,
-                 onSeekMoment: ww
-               }), nG.map((ss => cG(ss, "detail", EG(ss)))), (0, Zs.jsx)("button", {
-                 type: "button",
-                 className: Es()("ReplayTimelinePlayhead Detail", {
- ... (4 more removed lines; see GitHub link above)
+                 tickFormatter: rr => RV(rr),
+                 width: NV(or)
+               }), (0, wr.jsx)(Yr.e, {
+                 cursor: {
+                   stroke: oW.axis,
+                   strokeDasharray: "3 3"
```

#### 260. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17709-L17819` → after: `L5885-L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5885-L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5885-L5895) · [Before (L17709-L17819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17709-L17819)

```diff
-                 onPointerDown: Mw("detail"),
-                 onPointerMove: lw,
-                 onPointerUp: Cw,
-                 onPointerCancel: Cw,
-                 "aria-label": "Scrub playhead"
-               })]
-             }), (0, Zs.jsxs)("div", {
-               className: "ReplayTimelineWheelHint",
-               children: [(0, Zs.jsx)("span", {
-                 className: "Select",
-                 children: "Drag timeline to select"
-               }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
-             })]
-           })]
-         })
-       }));
- ... (95 more removed lines; see GitHub link above)
+                 content: rr => {
+                   var Wr;
+                   let {
+                     active: or,
+                     payload: mr
+                   } = rr;
+                   const xr = null === mr || void 0 === mr || null === (Wr = mr[0]) || void 0 === Wr ? void 0 : Wr.payload;
+                   return or && void 0 !== xr && null !== xr.total ? (0, wr.jsx)(zV, {
+                     title: xr.tooltipTitle,
+                     rows: [RV(xr.total), ...xr.tooltipNotes]
+                   }) : null
```

#### 261. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17821-L17822` → after: `L5897-L5921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5897-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5897-L5921) · [Before (L17821-L17822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17821-L17822)

```diff
-               }), (0, Zs.jsx)("span", {
-                 children: "SELECT ALL"
+               }), (0, wr.jsx)(yr.d, {
+                 dataKey: "todayTotal",
+                 stroke: XV,
+                 strokeOpacity: FV,
+                 strokeWidth: 2,
+                 strokeDasharray: "4 4",
+                 dot: TV,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+               }), (0, wr.jsx)(yr.d, {
+                 dataKey: "solidTotal",
+                 stroke: XV,
+                 strokeWidth: 2,
+                 dot: {
+                   r: 3,
+ ... (9 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17913-L18029` → after: `L5925-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5925-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5925-L5977) · [Before (L17913-L18029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L17913-L18029)

```diff
-         }), (0, Zs.jsxs)("div", {
-           className: "ReplayFreecamVerticalButtons",
-           children: [(0, Zs.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam up",
-             ...ws("freeCamUp"),
-             children: (0, Zs.jsx)(Rs.e, {
-               name: "angle-up",
-               className: "ReplayFreecamVerticalIcon"
-             })
-           }), (0, Zs.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam down",
-             ...ws("freeCamDown"),
- ... (101 more removed lines; see GitHub link above)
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
+           const {
+             t: Rr
+           } = (0, Br.v)(), [gr, Xr] = (0, mr.useState)(!1), nr = DV(xr), Sr = AV(dr), Er = or.byDay.length - 1, Nr = or.byDay.map(((rr, Wr) => ({
+             label: nr.short[Wr],
+             tooltipTitle: nr.long[Wr],
+ ... (37 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18031-L18045` → after: `L5979-L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5979-L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5979-L5987) · [Before (L18031-L18045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18031-L18045)

```diff
-           }), []),
-           ow = (0, ns.useCallback)((() => {
-             qs.gameBridge.send("setReplayPlaybackMark", null)
-           }), []),
-           Zw = (0, ns.useCallback)((ss => {
-             const ws = qs.gameBridge.latest("replay");
-             if (null === ws || ss.endTick <= ss.startTick) return;
-             const Gs = ss.startTick,
-               us = ss.endTick;
-             oG.NotificationProvider.showPromptPopup({
-               title: "Crop recording to the selected range? This cannot be undone.",
-               confirmText: "Crop",
-               destructive: !0,
-               cancelText: "Cancel"
-             }).getResult().then((ss => {
+           } else dr ? Ar = Rr("studioEventValues:weekTotalPerPlayer", {
+             total: RV(or.summary.sum)
+           }) : null !== Cr && (Ar = Rr("studioEventValues:weekTotal", {
+             total: RV(or.summary.sum),
+             perDay: RV(Cr)
+           }));
+           const fr = {
+             fileNameParts: [Rr("Over the week"), Zr, Rr(dr ? "Per player" : "Overall"), Rr(gr ? "Spread" : "Total")],
+             getTable: () => gr ? [fV(Rr, Rr("Date")), ...xr.map(((rr, Wr) => {
```

#### 264. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18047-L18163` → after: `L5989-L6014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R5989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L5989-L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L5989-L6014) · [Before (L18047-L18163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18047-L18163)

```diff
-               if (!0 !== ss) return;
-               if ((null === (ns = qs.gameBridge.latest("replay")) || void 0 === ns ? void 0 : ns.id) !== ws.id) return;
-               qs.gameBridge.send("cropReplay", {
-                 start: Gs,
-                 end: us
-               }) && ((0, FJ.b)(ws.id, Gs, us), rs(null), Cs(1))
-             }))
-           }), []),
-           Uw = (0, ns.useCallback)(((ss, ws) => {
-             Cs(1), rs(null), (0, FJ.f)(ss, ws).catch(tJ.h)
-           }), []),
-           Pw = (0, ns.useCallback)(((ss, ws) => {
-             (0, WJ.c)().then((Gs => {
-               Gs && Uw(ss, ws)
-             }))
-           }), [Uw]),
- ... (101 more removed lines; see GitHub link above)
+               return [dW(rr, "1d"), ...wV(null !== (mr = or.byDay[Wr]) && void 0 !== mr ? mr : null)]
+             }))] : [
+               [Rr("Date"), Rr("Total")], ...xr.map(((rr, Wr) => [dW(rr, "1d"), Kr[Wr]]))
+             ]
+           };
+           return (0, wr.jsxs)(wW, {
+             title: Rr("Over the week"),
+             hoverInfo: Rr(dr ? "Each player's latest value that day, added up, or their spread: the median, the middle value with half below and half above, with the middle half shaded. Days are in UTC, and today isn't over yet, so its line is dashed." : "Each day's values added  … [truncated]
+             status: "ready",
+             hasData: -1 !== Dr,
+             csvExport: fr,
+             className: "StudioEventValuesChart",
+             headerActions: (0, wr.jsxs)(wr.Fragment, {
+               children: [(0, wr.jsx)(pr.cb, {
+                 active: !gr,
+                 onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18165-L18506` → after: `L6016-L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6016-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6016-L6026) · [Before (L18165-L18506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18165-L18506)

```diff
-             children: [(0, Zs.jsx)("button", {
-               type: "button",
-               className: "ReplayViewerCollapseTab",
-               onClick: () => {
-                 Ds ? ys(!1) : Is ? ys(!0) : (0, Gw.c)()
-               },
-               "aria-expanded": !Ds,
-               "aria-label": Ds ? "Expand replay viewer" : "Collapse replay viewer",
-               children: (0, Zs.jsx)(Rs.e, {
-                 name: Ds ? "angle-up" : "angle-down"
-               })
-             }), !Ds && (0, Zs.jsxs)("div", {
-               className: "ReplayViewerBarBody",
-               children: [Is && Bs > 0 && (0, Zs.jsx)(yJ, {
-                 maxTick: Hs,
-                 displayTick: Ws,
- ... (326 more removed lines; see GitHub link above)
+             legend: (0, wr.jsx)(UV, {
+               legend: gr ? zr.legend : Fr,
+               notes: gr ? zr.notes : [],
+               reading: Ar
+             }),
+             children: [gr && (0, wr.jsx)(hV, {
+               points: Nr,
+               scale: Ur,
+               isLastPartial: !0
+             }), !gr && (0, wr.jsx)(YV, {
+               data: Qr
```

#### 266. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18508-L18528` → after: `L6028-L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6028-L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6028-L6114) · [Before (L18508-L18528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18508-L18528)

```diff
-           })]
-         })
-       }));
-     var YJ = Gs(1593);
- 
-     function aJ() {
-       const [, ss] = (0, ns.useState)(0);
-       return (0, bs.i)("replayViewer|uiVisibilityChanged", (() => {
-           ss((ss => ss + 1))
-         })), (0, bs.i)("replayViewer|replayLoaded", (() => {
-           ss((ss => ss + 1))
-         })),
-         function() {
-           if (!(0, YJ.c)()) return {};
-           const ss = {
-               [OJ.d]: "true"
- ... (5 more removed lines; see GitHub link above)
+           })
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
+ ... (71 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18530-L18590` → after: `L6116-L6173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6116-L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6116-L6173) · [Before (L18530-L18590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18530-L18590)

```diff
-             of OJ.h) us && !ws[Gs] && (ss[us] = "true");
-           return ss
-         }()
-     }
-     var fJ = Gs(37275),
-       NJ = Gs(2507),
-       XJ = Gs(11273);
-     const AJ = new Set(Object.values(On.v));
- 
-     function dJ(ss) {
-       qs.gameBridge.send("pressCustomButton", {
-         id: ss,
-         down: !0
-       }), qs.gameBridge.send("pressCustomButton", {
-         id: ss,
-         down: !1
- ... (45 more removed lines; see GitHub link above)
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
+ ... (42 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18592-L18617` → after: `L6175-L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6175-L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6175-L6271) · [Before (L18592-L18617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18592-L18617)

```diff
-           return (0, Zs.jsx)(GK, {
-             button: ss,
-             padGlyph: ss.id === os && null !== (ws = null === (Gs = (0, vs.d)()) || void 0 === Gs ? void 0 : Gs.getBoundButton("actionButton")) && void 0 !== ws ? ws : null
-           }, ss.id)
-         }))
-       })
-     }));
- 
-     function GK(ss) {
-       let {
-         button: ws,
-         padGlyph: Gs
-       } = ss;
-       const us = (0, ns.useRef)(null),
-         cs = () => {
-           null !== us.current && (us.current = null, qs.gameBridge.send("pressCustomButton", {
- ... (10 more removed lines; see GitHub link above)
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
+ ... (81 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18619-L18631` → after: `L6273-L6364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6273-L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6273-L6364) · [Before (L18619-L18631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18619-L18631)

```diff
-       return (0, Zs.jsxs)("div", {
-         className: "CustomIcon",
-         ...Es,
-         onLostPointerCapture: Ks,
-         children: [(0, Zs.jsx)(NJ.d, {
-           icon: ws.icon,
-           keyboardHint: (0, XJ.b)(ws.keycode),
-           padGlyph: Gs,
-           onPointerDown: ss => {
-             try {
-               ss.currentTarget.setPointerCapture(ss.pointerId)
-             } catch {
-               return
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
+ ... (76 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18633-L18670` → after: `L6366-L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6366-L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6366-L6380) · [Before (L18633-L18670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18633-L18670)

```diff
-             null === us.current && qs.gameBridge.send("pressCustomButton", {
-               id: ws.id,
-               down: !0
-             }), us.current = ss.pointerId
-           },
-           onPointerUp: Ks,
-           onPointerCancel: Ks,
-           showTouchTutorialPubSubId: !1,
-           showRedDotPubSubId: !1
-         }), ws.description && (0, Zs.jsx)("div", {
-           className: "CustomIconDescription SmallTextBold",
-           children: ws.description
-         })]
-       })
-     }
-     const uK = {
- ... (22 more removed lines; see GitHub link above)
+           }), [rr, Wr])
+         }
+ 
+         function uZ(rr) {
+           var Wr, or, xr, Vr;
+           let {
+             gameAnalyticsId: Zr,
+             picks: dr,
+             onPicksChange: Rr,
+             includesPlayersFromBeforeTracking: gr,
+             setIncludesPlayersFromBeforeTracking: Xr,
+             statRequest: nr,
+             onStatRequestApplied: Sr
+           } = rr;
+           const {
```

#### 271. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18672-L18682` → after: `L6382-L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6382-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6382-L6440) · [Before (L18672-L18682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18672-L18682)

```diff
-           } = (0, Ds.B)();
-         return ss ? (0, Zs.jsx)("div", {
-           className: "SpectatorBannerLayer",
-           "data-spectator-view": EK(ss),
-           children: (0, Zs.jsx)("div", {
-             className: "SpectatorRibbon",
-             children: (0, Zs.jsxs)("div", {
-               className: "SpectatorRibbonTitle FullyFancyText",
-               children: [(0, Zs.jsx)(Rs.e, {
-                 name: "eye"
-               }), ws("sessionBasedGame:spectatingTitle")]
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
+               const mr = null !== rr.eventValue && Object.hasOwn(Wr[or][rr.eventType], rr.eventValue) ? rr.eventValue : null;
+               return {
+ ... (43 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18732-L18773` → after: `L6443-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6443-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6443-L6470) · [Before (L18732-L18773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18732-L18773)

```diff
-           ns > 0 && ss.style.setProperty("translate", `0 ${-Math.ceil(ns)}px`)
-         };
-         cs.current = ws, ws();
-         const ns = new ResizeObserver(ws);
-         return ns.observe(ss), ns.observe(ss.parentElement), window.addEventListener("resize", ws), () => {
-           cs.current = null, ns.disconnect(), window.removeEventListener("resize", ws), ss.style.removeProperty("translate")
-         }
-       }), [us]), (0, Zs.jsx)("div", {
-         ref: Gs,
-         className: "SpectatorControlsBar",
-         children: ws
-       })
-     }
- 
-     function bK(ss) {
-       let {
- ... (26 more removed lines; see GitHub link above)
+           const br = null !== (xr = null === Cr || void 0 === Cr ? void 0 : Cr.eventValues[fr.gameCategory]) && void 0 !== xr ? xr : null,
+             Gr = null === br || void 0 === br || null === (Vr = br[fr.eventType]) || void 0 === Vr ? void 0 : Vr[fr.eventValue];
+           if (null === Cr || null === br || void 0 === Gr) {
+             let rr = hr(Er("No player has a latest value for this event yet."));
+             return "loading" === ar.status ? rr = cr : "error" === ar.status && (rr = hr(Er("studio:statsUnavailable"))), (0, wr.jsxs)("div", {
+               className: "StudioEventValues",
+               children: [kr, rr]
+             })
+           }
+           let tr = Er(1 === Gr.summary.playerCount ? "studioEventValues:basisOnePlayer" : "studioEventValues:basis", {
+             values: nV(Gr.summary.count),
+             events: nV(Gr.eventCount),
+             players: nV(Gr.summary.playerCount)
+           });
+           Dr && (tr = Er(1 === Gr.summary.playerCount ? "studioEventValues:basisPerPlayerOne" : "studioEventValues:basisPerPlayer", {
+             players: nV(Gr.summary.playerCount),
+ ... (12 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18775-L19038` → after: `L6472-L6494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6472-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6472-L6494) · [Before (L18775-L19038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L18775-L19038)

```diff
-             }), (0, Zs.jsx)(JE.c, {
-               className: "SpectatorButtonKey",
-               keyCode: ws.keycode,
-               padHidesKey: !0
-             })]
-           })]
-         })
-       })
-     }
-     var oK = Gs(40996),
-       ZK = Gs(1155);
- 
-     function UK(ss) {
-       const ws = ms.e.get("clientEscMenuOptions");
-       return "mouse" === ss ? ws.mouseSensitivity : (0, ZK.I)(ws)
-     }
- ... (248 more removed lines; see GitHub link above)
+             }), (0, wr.jsx)(uV, {
+               stats: Gr,
+               percentiles: Cr.percentiles
+             }), (0, wr.jsxs)("div", {
+               className: "StudioEventValuesCharts",
+               children: [(0, wr.jsx)(vV, {
+                 gameAnalyticsId: Zr,
+                 selection: fr,
+                 eventLabel: er,
+                 isPerPlayer: Dr
+               }), (0, wr.jsx)(sV, {
+                 stats: Gr,
+                 dayMs: Cr.dayMs,
+                 percentiles: Cr.percentiles,
+                 eventLabel: er,
+                 isPerPlayer: Dr
+ ... (7 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19041-L19111` → after: `L6497-L6533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6497-L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6497-L6533) · [Before (L19041-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19041-L19111)

```diff
-       }));
- 
-     function CK() {
-       return (0, ns.useEffect)((() => {
-         const ss = setTimeout((() => {
-           (0, xs.i)()
-         }), 0);
-         return () => {
-           clearTimeout(ss), xs.j.Xk(!1)
-         }
-       }), []), null
-     }
-     const mK = (0, ns.memo)((function() {
-         const ss = (0, bs.k)("aimingOverlay", "none");
-         (0, Os.e)();
-         const ws = (0, gs.k)("middleTextUpper"),
- ... (55 more removed lines; see GitHub link above)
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
+ ... (21 more added lines; see GitHub link above)
```

#### 275. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19113-L19124` → after: `L6535-L6574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6535-L6574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6535-L6574) · [Before (L19113-L19124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19113-L19124)

```diff
-           const Zs = () => {
-               cancelAnimationFrame(os), os = requestAnimationFrame(bs)
-             },
-             Us = new ResizeObserver((() => {
-               const {
-                 width: ss,
-                 height: ws
-               } = us.getBoundingClientRect();
-               ss === cs && ws === Es || Zs()
-             }));
-           return Us.observe(us), window.addEventListener("resize", Zs), () => {
-             Us.disconnect(), window.removeEventListener("resize", Zs), cancelAnimationFrame(os), ns.style.removeProperty("zoom")
+           for (; or.has(mr);) mr++;
+           return [...rr, {
+             ...Wr,
+             colourIndex: mr
+           }]
+         }
+ 
+         function jZ(rr, Wr) {
+           return rr.filter((rr => rr !== Wr))
+         }
+         var rd = or(8650);
+         const Wd = 8,
+           od = "players";
+ 
+         function md(rr) {
+           return null === rr ? od : JSON.stringify([rr.eventType, rr.eventValue])
+ ... (24 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19126-L19193` → after: `L6576-L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6576-L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6576-L6581) · [Before (L19126-L19193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19126-L19193)

```diff
-         }), [ss, ws, Gs, us])
-       }(Es, Ks, us, ws.content), (0, RG.g)(cs && ws.hasText, Ks, ws.content), (0, Zs.jsx)("div", {
-         ref: Es,
-         className: "MiddleTextFit",
-         children: (0, Zs.jsx)(rE, {
-           ref: Ks,
-           text: ws,
-           className: Gs
-         })
-       })
-     }
-     const yK = (0, ns.memo)((function(ss) {
-         let {
-           isTouchScreen: ws
-         } = ss;
-         const Gs = (0, bs.k)("aimingOverlay", "none");
- ... (52 more removed lines; see GitHub link above)
+           return {
+             min: mr,
+             max: xr,
+             frequencies: or,
+             totalCount: Vr,
+             maxCount: Zr
```

#### 277. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19195-L19199` → after: `L6583-L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6583-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6583-L6694) · [Before (L19195-L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19195-L19199)

```diff
-         }), []), Nn(Is), (0, Zs.jsxs)(Zs.Fragment, {
-           children: [(0, Zs.jsxs)("div", {
-             className: Es()(Ln.g, {
-               Touchscreen: Ks
-             }),
+         }
+ 
+         function Vd(rr) {
+           return {
+             minX: rr.min[0],
+             maxX: rr.max[0],
+             minZ: rr.min[2],
+             maxZ: rr.max[2]
+           }
+         }
+ 
+         function Zd(rr, Wr) {
+           return {
+             minX: Math.min(rr.minX, Wr.minX),
+             maxX: Math.max(rr.maxX, Wr.maxX),
+             minZ: Math.min(rr.minZ, Wr.minZ),
+ ... (96 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19201-L19206` → after: `L6696-L6737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6696-L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6696-L6737) · [Before (L19201-L19206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19201-L19206)

```diff
-             children: [(0, Zs.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, Zs.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: ss => {
-                   ss.stopPropagation(), ss.preventDefault()
+             className: "StudioHeatmapChip",
+             active: Wr.isPicked,
+             pressed: Wr.isPicked,
+             onClick: () => {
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
+           })
+         }
+ ... (26 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19208-L19211` → after: `L6739-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6739-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6739-L6755) · [Before (L19208-L19211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19208-L19211)

```diff
-                 onClick: () => {
-                   ms.e.set({
-                     openEverythingMenuName: On.u.SETTINGS
-                   })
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
+             "aria-label": Vr("Event shown"),
+             children: [dr.map((rr => {
+               const Wr = md(rr.selection);
+               return (0, wr.jsx)(Sd, {
+                 chip: rr,
+                 onPick: Wr => {
+ ... (1 more added lines; see GitHub link above)
```

#### 280. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19213-L19248` → after: `L6757-L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6757-L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6757-L6789) · [Before (L19213-L19248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19213-L19248)

```diff
-                 children: [(0, Zs.jsx)(Lc.d, {
-                   showFace: !0,
-                   loading: !1
-                 }), "bloxd.io"]
-               }), (0, Zs.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, Zs.jsxs)("div", {
-                 className: "InGameHeaderGameName",
-                 children: [null === Cs && (0, Zs.jsx)(Lc.d, {}), null !== Cs && (0, Zs.jsxs)(Zs.Fragment, {
-                   children: [Cs, zs && ` ${zs}`]
-                 })]
-               }), (0, Zs.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, Zs.jsx)("div", {
-                 className: "InGameHeaderLobbyName",
-                 children: Ms
- ... (20 more removed lines; see GitHub link above)
+                 buttonRef: rr => {
+                   null !== rr && Wr === Zr.current && (Zr.current = null, rr.focus())
+                 }
+               }, Wr)
+             })), gr.length > 0 && (0, wr.jsx)("span", {
+               className: "StudioHeatmapMore",
+               children: (0, wr.jsxs)("select", {
+                 className: "StudioHeatmapMoreSelect SmallTextLight",
+                 "aria-label": Vr("More event types"),
+                 value: "",
+                 onKeyDown: rr => {
+                   "ArrowDown" !== rr.key && "ArrowUp" !== rr.key || rr.altKey || function(rr, Wr) {
+                     try {
+                       rr.showPicker(), Wr.preventDefault()
+                     } catch {}
+                   }(rr.currentTarget, rr)
+ ... (17 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19250-L19296` → after: `L6791-L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6791-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6791-L6800) · [Before (L19250-L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19250-L19296)

```diff
-                 })
-               }), (0, Zs.jsx)(zE, {})]
-             }), (0, Zs.jsx)(hc, {
-               show: us.showFPS,
-               asText: cs
-             }), !Us && us.showCoordinates && (0, Zs.jsx)(Rc, {}), !Us && us.showChunkCoordinates && (0, Zs.jsx)(Wc, {}), (0, Zs.jsx)(yE, {})]
-           }), (0, Zs.jsx)("div", {
-             className: "TopLeftElements",
-             "data-holds-camera-keeper": "",
-             children: (0, Zs.jsx)("div", {
-               className: "InGameHeaderAndChat",
-               "data-holds-camera-keeper": "",
-               children: ws && (0, Zs.jsx)(sw.c, {})
-             })
-           })]
-         })
- ... (31 more removed lines; see GitHub link above)
+                 }), gr.map((rr => {
+                   const Wr = md({
+                     eventType: rr.eventType,
+                     eventValue: null
+                   });
+                   return (0, wr.jsx)("option", {
+                     value: Wr,
+                     children: `${rr.name} \xb7 ${(0,Rr.D)(rr.count)}`
+                   }, Wr)
+                 }))]
```

#### 282. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19300-L19330` → after: `L6804-L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6804-L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6804-L6882) · [Before (L19300-L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19300-L19330)

```diff
-         }) : null
-       }))
-   },
-   7115: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Ks
-     });
-     var us = Gs(67),
-       ns = Gs(405),
-       cs = Gs(2437),
-       Es = Gs(1481);
- 
-     function Ks(ss) {
-       let {
-         text: ws
-       } = ss;
- ... (15 more removed lines; see GitHub link above)
+         }
+ 
+         function Bd(rr) {
+           let {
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
+               },
+ ... (63 more added lines; see GitHub link above)
```

#### 283. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19333-L19631` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6885) · [Before (L19333-L19631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19333-L19631)

```diff
-           })]
-         }, ws)), Ks = ""
-       })), Gs.push(Ks), (0, Es.jsx)(Es.Fragment, {
-         children: Gs
-       })
-     }
-   },
-   40454: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Ps,
-       e: () => Zs,
-       i: () => Us
-     });
-     var us = Gs(67),
-       ns = Gs(1294),
-       cs = Gs.n(ns),
- ... (283 more removed lines; see GitHub link above)
+           })
```

#### 284. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19633-L19710` → after: `L6887-L6958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6887-L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6887-L6958) · [Before (L19633-L19710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19633-L19710)

```diff
-         return (0, rs.jsxs)("div", {
-           className: ks()("HotBarContainer", {
-             Touch: bs,
-             PopupOpen: bs && qs,
-             KeysAbove: Is
-           }),
-           children: [(0, rs.jsxs)("div", {
-             className: ks()("HotBar", {
-               HoverDisabled: ds
-             }),
-             children: [bs && (0, rs.jsx)(as, {
-               useFullInventory: Gs,
-               inventoryOpen: Qs,
-               bagHidden: ms
-             }), !bs && (0, rs.jsxs)(rs.Fragment, {
-               children: [(0, rs.jsx)("div", {
- ... (62 more removed lines; see GitHub link above)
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
+         function Od(rr) {
+ ... (56 more added lines; see GitHub link above)
```

#### 285. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19712-L19919` → after: `L6960-L6964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6960-L6964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6960-L6964) · [Before (L19712-L19919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19712-L19919)

```diff
-           }), [ss, Gs])
-         }(Es, Ps, Gs), (0, ts.i)(Es, Ps, Gs), (0, rs.jsxs)("div", {
-           ref: Es,
-           className: ks()("TouchInventoryKeys", {
-             NoAuraBar: 0 === cs,
-             InventoryOpen: Gs
-           }),
-           children: [(0, rs.jsx)(fs, {
-             touchKey: !0
-           }), (0, rs.jsx)("div", {
-             className: ks()("TouchInventoryKey BagKey", {
-               Hidden: !ws,
-               HiddenByDeathScreen: ns
-             }),
-             ...Rs.g,
-             children: (0, rs.jsx)(As, {
- ... (192 more removed lines; see GitHub link above)
+           }(Vr, dr)), [Vr, dr]), tr = (0, mr.useMemo)((() => {
+             if (null === nr) return null;
+             return {
+               grid: Xd(nr, xr, (rr => (0, rd.w)(rr, gr, Xr) > 0)),
+               scale: (0, rd.A)((0, rd.f)(nr))
```

#### 286. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19921-L19983` → after: `L6966-L6979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6966-L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6966-L6979) · [Before (L19921-L19983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19921-L19983)

```diff
-           })]
-         })
-       }))
-   },
-   40437: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => us,
-       d: () => ns
-     });
-     const us = -1,
-       ns = -2
-   },
-   41008: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Fs
-     });
- ... (47 more removed lines; see GitHub link above)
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
+               minX: rr.maxX - Math.ceil((or.width - Wr.x) / Wr.scale) + 1,
+               maxX: rr.maxX - Math.floor(-Wr.x / Wr.scale),
+               minZ: rr.minZ + Math.floor(-Wr.y / Wr.scale),
+               maxZ: rr.minZ + Math.ceil((or.height - Wr.y) / Wr.scale) - 1
```

#### 287. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19985-L19992` → after: `L6981-L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6981-L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6981-L6995) · [Before (L19985-L19992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19985-L19992)

```diff
-             const xs = Object.keys(ss);
-             xs.sort(((ws, Gs) => ss[ws].sortPriority - ss[Gs].sortPriority)), us.sort(((ws, Gs) => {
-               if (!os[ws] || !os[Gs]) return 0;
-               for (const us of xs) {
-                 const ns = os[ws][us],
-                   cs = os[Gs][us];
-                 let Es = 0;
-                 if ("string" == typeof ns && "string" == typeof cs ? Es = ns.localeCompare(cs) : "number" == typeof ns && "number" == typeof cs ? Es = ns - cs : "number" == typeof ns && "string" == typeof cs ? Es = 1 : "string" == typeof ns && "number" == typeof cs && (Es = -1),  … [truncated]
+           }(Vr, Ir, Qr), Vr);
+           let Mr = null;
+           if (null !== vr) {
+             const rr = Math.max((Jr = Ir.scale * (window.devicePixelRatio || 1), Math.max(1, Math.floor(1 / Jr))), Id(vr));
+             Mr = function(rr, Wr, or) {
+               let mr = null;
+               for (const xr of rr) null === xr || xr.blocksPerPixel > or || !td(xr.region, Wr) || (null === mr || Od(xr.region) * kd(xr.region) < Od(mr.region) * kd(mr.region)) && (mr = xr);
+               return mr
+             }([hr, Gr.fitted, Gr.whole], vr, rr), null === Mr && (Mr = function(rr, Wr, or) {
+               let mr = rr;
+               for (const xr of Qd)
+                 if (mr = ed(rr, Math.ceil(Od(rr) * xr), Math.ceil(kd(rr) * xr), Wr), Id(mr) <= or) break;
+               return {
+                 region: mr,
+                 blocksPerPixel: or
```

#### 288. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19994-L20020` → after: `L6997-L7048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L6997-L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L6997-L7048) · [Before (L19994-L20020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L19994-L20020)

```diff
-               return 0
-             }));
-             for (const ss of us) {
-               var qs, ks, Qs;
-               const {
-                 name: us,
-                 ranks: ns,
-                 cosmetics: cs
-               } = ws.byId[ss], Ks = [], bs = null !== (qs = null === (ks = Gs[ss]) || void 0 === ks || null === (Qs = ks.tags) || void 0 === Qs ? void 0 : Qs.flatMap((ss => 0 === ss.length ? ss : [...ss, String.fromCharCode(8198)]))) && void 0 !== qs ? qs : [];
-               Ks.push(...bs), Ks.push(...(0, ms.r)(ns, us, (null === cs || void 0 === cs ? void 0 : cs.nameColour) === Es.b || null === cs || void 0 === cs ? void 0 : cs.nameColour)), os[ss] ??= {}, os[ss].name = Ks
-             }
- 
-             function Ms(ss, Gs) {
-               if (os[ss] && void 0 !== os[ss][Gs]) {
-                 if ("name" === Gs) {
-                   const {
- ... (11 more removed lines; see GitHub link above)
+             }(vr, Vr, rr), cr(Mr))
+           }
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
+ ... (36 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20023-L20030` → after: `L7056-L7066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7056-L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7056-L7066) · [Before (L20023-L20030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20023-L20030)

```diff
-                 return (0, ys.jsx)(cs.b, {
-                   text: os[ss][Gs]
-                 })
-               }
-               return ""
-             }
-             const rs = Object.keys(ss).filter((ws => !0 !== ss[ws].hidden)).map((ws => {
-               var Gs;
+               }), [rr]);
+               const Rr = rr => {
+                   const Wr = rr.currentTarget.getBoundingClientRect();
+                   return {
+                     x: rr.clientX - Wr.left,
+                     y: rr.clientY - Wr.top
+                   }
+                 },
+                 gr = rr => {
+                   xr.current.delete(rr.pointerId), Zr(xr.current.size > 0)
+                 };
```

#### 290. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20032-L20038` → after: `L7068-L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7068-L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7068-L7098) · [Before (L20032-L20038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20032-L20038)

```diff
-                 key: ws,
-                 header: (0, ys.jsx)("div", {
-                   className: "LobbyLeaderboardHeaderText",
-                   children: (0, ys.jsx)(cs.b, {
-                     text: null !== (Gs = ss[ws].displayName) && void 0 !== Gs ? Gs : ""
-                   })
-                 })
+                 isDragging: Vr,
+                 pointerHandlers: {
+                   onPointerDown: rr => {
+                     dr && (rr.currentTarget.setPointerCapture(rr.pointerId), xr.current.set(rr.pointerId, Rr(rr)), Zr(!0), Wr.onHover(null))
+                   },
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
+ ... (15 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20040-L20041` → after: `L7100-L7182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7100-L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7100-L7182) · [Before (L20040-L20041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20040-L20041)

```diff
-             }));
-             return (0, ys.jsx)("div", {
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
+                 Or(null === rr ? null : (rr => ({
+ ... (67 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20043-L20057` → after: `L7184-L7203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7184-L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7184-L7203) · [Before (L20043-L20057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20043-L20057)

```diff
-               className: "LobbyLeaderboard",
-               children: (0, ys.jsx)(gs.d, {
-                 columns: rs,
-                 rows: us,
-                 getRowKey: ss => ss,
-                 renderRow: Gs => {
-                   const us = Gs !== ws.localId;
-                   return (0, ys.jsx)(zs, {
-                     playerId: Gs,
-                     playerName: ws.byId[Gs].name,
-                     isOtherPlayer: us,
-                     opensProfileCard: (0, Ps.k)(us, ws.byId[Gs].name, Ks),
-                     lobbyLeaderboardInfo: ss,
-                     getPlayerValue: Ms,
-                     playerColors: ns
+               ...Yr
+             }), null !== fr && (0, wr.jsx)("div", {
+               className: "StudioHeatmapMapReadout SmallTextLight",
+               style: kr ? {
+                 left: `calc(${wd}px + 0.5rem)`
+               } : void 0,
+               children: null === Nr ? Dr("studio:heatmapColumnReadout", {
+                 x: fr.x,
+                 z: fr.z,
+                 count: (0, Rr.D)(sr)
+               }) : Nr(fr.x, fr.z, sr)
+             }), (kr || null !== Er) && (0, wr.jsxs)("div", {
+               className: "StudioHeatmapMapControls",
+               children: [Er, zr && (0, wr.jsxs)(wr.Fragment, {
+                 children: [(0, wr.jsx)(pr.cb, {
+                   onClick: () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 293. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20059-L20109` → after: `L7205-L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7205-L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7205-L7222) · [Before (L20059-L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20059-L20109)

```diff
-                 }
-               })
-             })
-           }()
-         })
-       })
-     }));
- 
-     function zs(ss) {
-       let {
-         playerId: ws,
-         playerName: Gs,
-         isOtherPlayer: ns,
-         opensProfileCard: cs,
-         lobbyLeaderboardInfo: Es,
-         getPlayerValue: bs,
- ... (35 more removed lines; see GitHub link above)
+                 }), (0, wr.jsx)(pr.cb, {
+                   onClick: () => {
+                     yr(Fd)
+                   },
+                   children: (0, wr.jsx)(Kr.e, {
+                     name: "plus"
+                   })
+                 })]
+               }), kr && (0, wr.jsx)(pr.cb, {
+                 active: null === Fr,
+                 onClick: () => {
+                   ar(null)
+                 },
+                 children: (0, wr.jsx)(Kr.e, {
+                   name: "eye"
+                 })
+ ... (2 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20111-L20192` → after: `L7224-L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7224-L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7224-L7231) · [Before (L20111-L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20111-L20192)

```diff
-         } : void 0,
-         onContextMenu: cs ? ss => {
-           (0, xs.e)(Cs, ss, gs(), Ms.e.get("isTouchScreen"))
-         } : void 0,
-         onPointerDown: cs ? ss => {
-           (0, qs.c)(ss, (() => (0, Ps.h)(ws, Gs).playerSocialPreview))
-         } : void 0,
-         children: [Object.keys(Es).map((ss => !0 === Es[ss].hidden ? null : (0, ys.jsxs)("td", {
-           className: os()("LobbyLeaderboardValue SmallTextBold", {
-             LobbyLeaderboardValueHighlighted: !ns
-           }),
-           children: [(0, ys.jsx)("div", {
-             className: "LobbyLeaderboardValueText",
-             children: bs(ws, ss)
-           }), (0, ys.jsx)("div", {
-             className: "LobbyLeaderboardValueBg",
- ... (66 more removed lines; see GitHub link above)
+         }
+ 
+         function bd(rr, Wr, or, mr) {
+           const xr = mr ? wd : 0,
+             Vr = mr ? fd : 0,
+             Zr = Math.max(1, or.width - xr - (mr ? fd : 0)),
+             dr = Math.max(1, or.height - 2 * Vr),
+             Rr = Math.min(Zr / Od(Wr), dr / kd(Wr));
```

#### 295. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20194-L20206` → after: `L7233-L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7233-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7233-L7235) · [Before (L20194-L20206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20194-L20206)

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
-             run: bs({
-               type: "unban",
-               name: ss
-             }, (() => null))
+             x: xr + (Zr - Od(Wr) * Rr) / 2 - (rr.maxX - Wr.maxX) * Rr,
+             y: Vr + (dr - kd(Wr) * Rr) / 2 - (Wr.minZ - rr.minZ) * Rr,
+             scale: Rr
```

#### 296. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20249-L20333` → after: `L7238-L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7238-L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7238-L7246) · [Before (L20249-L20333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20249-L20333)

```diff
-       }), Gs
-     }
- 
-     function Us(ss) {
-       var ws;
-       return Zs(null !== (ws = us.e.get("lobbyManage")) && void 0 !== ws ? ws : null, ss)
-     }
-   },
-   40496: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Zs,
-       e: () => bs
-     });
-     var us = Gs(1781),
-       ns = Gs(2335),
-       cs = Gs(2309);
- ... (69 more removed lines; see GitHub link above)
+ 
+         function Gd(rr, Wr, or, mr, xr) {
+           const Vr = Math.min(xr, Math.max(mr, rr.scale * Wr)),
+             Zr = Vr / rr.scale;
+           return {
+             x: or.x - (or.x - rr.x) * Zr,
+             y: or.y - (or.y - rr.y) * Zr,
+             scale: Vr
+           }
```

#### 297. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20335-L20341` → after: `L7248-L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7248-L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7248-L7250) · [Before (L20335-L20341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20335-L20341)

```diff
-         return ss
-       }
-       statusOf(ss, ws) {
-         const Gs = this.statuses.get(ss);
-         return !Gs || Gs.until <= ws ? null : {
-           ok: Gs.ok,
-           text: Gs.text
+ 
+         function td(rr, Wr) {
+           return rr.minX <= Wr.minX && rr.maxX >= Wr.maxX && rr.minZ <= Wr.minZ && rr.maxZ >= Wr.maxZ
```

#### 298. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20393-L20558` → after: `L7253-L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7253-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7253-L7258) · [Before (L20393-L20558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20393-L20558)

```diff
-     function Ks(ss, ws) {
-       const Gs = ss.here.find((ss => ss.name === ws));
-       if (Gs) return {
-         section: "here",
-         player: Gs
-       };
-       const us = ss.banned.find((ss => ss.name === ws));
-       if (us) return {
-         section: "banned",
-         bannedAt: us.at
-       };
-       const ns = ss.away.find((ss => ss.name === ws));
-       return ns ? {
-         section: "away",
-         player: ns
-       } : {
- ... (150 more removed lines; see GitHub link above)
+         function ed(rr, Wr, or, mr) {
+           return {
+             minX: Math.max(mr.minX, rr.minX - Wr),
+             maxX: Math.min(mr.maxX, rr.maxX + Wr),
+             minZ: Math.max(mr.minZ, rr.minZ - or),
+             maxZ: Math.min(mr.maxZ, rr.maxZ + or)
```

#### 299. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20560-L20718` → after: `L7260-L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7260-L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7260-L7283) · [Before (L20560-L20718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20560-L20718)

```diff
-         }]
-       }));
-       return (0, ls.jsx)("div", {
-         className: ns()("PostMatchScoreboard", {
-           SingleTable: 1 === Gs.length
-         }),
-         children: Gs.map((ss => (0, ls.jsx)(ys, {
-           view: ws,
-           group: ss.group
-         }, ss.key)))
-       })
-     }
- 
-     function ys(ss) {
-       var ws;
-       let {
- ... (143 more removed lines; see GitHub link above)
+         }
+ 
+         function Id(rr) {
+           const Wr = Od(rr),
+             or = kd(rr);
+           return Math.max(1, Math.ceil(Wr / pd), Math.ceil(or / pd), Math.ceil(Math.sqrt(Wr * or / Kd)))
+         }
+ 
+         function vd(rr) {
+           let {
+             region: Wr,
+             blocksPerPixel: or
+           } = rr;
+           return `${Wr.minX},${Wr.maxX},${Wr.minZ},${Wr.maxZ},${or}`
+         }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20720-L20840` → after: `L7285-L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7285-L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7285-L7296) · [Before (L20720-L20840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20720-L20840)

```diff
-             index: Es,
-             isLocal: null !== ws && Gs.id === ws,
-             won: ns.has(Es),
-             isMvp: ss.mvpIndex === Es,
-             isSvp: cs.has(Es),
-             colour: ss.teams && null !== Gs.team && null !== (Ks = (0, us.yb)(Gs.team)) && void 0 !== Ks ? Ks : null
-           }
-         })),
-         Ks = null !== (Gs = Es.find((ss => ss.isLocal))) && void 0 !== Gs ? Gs : null,
-         os = ss.teams ? function(ss) {
-           const ws = new Map;
-           for (const us of ss) {
-             var Gs;
-             const ss = null !== (Gs = us.team) && void 0 !== Gs ? Gs : "";
-             let ns = ws.get(ss);
-             void 0 === ns && (ns = {
- ... (105 more removed lines; see GitHub link above)
+             canvas: dr
+           };
+           const gr = new Float64Array(Vr * Zr);
+           for (const [nr, Sr] of Object.entries(rr.values)) {
+             const rr = Number(nr);
+             if (!(rr < mr.minX || rr > mr.maxX))
+               for (const [Wr, or] of Object.entries(Sr)) {
+                 const Zr = Number(Wr);
+                 if (or <= 0 || Zr < mr.minZ || Zr > mr.maxZ) continue;
+                 const dr = Math.floor((Zr - mr.minZ) / xr) * Vr + Math.floor((mr.maxX - rr) / xr);
+                 gr[dr] = Math.max(gr[dr], or)
+               }
```

#### 301. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20842-L20910` → after: `L7298-L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7298-L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7298-L7306) · [Before (L20842-L20910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20842-L20910)

```diff
-         }));
-         return () => {
-           clearTimeout(os.current), ss()
-         }
-       }), [qs]), (0, Ks.jsx)(Ks.Fragment, {
-         children: (0, Ks.jsxs)("div", {
-           className: "QTEProgressBarWrapper",
-           style: {
-             ...null !== Ps && {
-               "--scale": Ps
-             },
-             ...null !== xs && {
-               "--rotation": `${xs}deg`
-             }
-           },
-           children: [(0, Ks.jsx)("progress", {
- ... (53 more removed lines; see GitHub link above)
+           const Xr = Rr.createImageData(Vr, Zr);
+           return gr.forEach(((rr, Wr) => {
+             const mr = rr > 0 ? or(rr) : null;
+             if (null === mr) return;
+             const [xr, Vr, Zr, dr] = mr;
+             Xr.data[4 * Wr] = xr, Xr.data[4 * Wr + 1] = Vr, Xr.data[4 * Wr + 2] = Zr, Xr.data[4 * Wr + 3] = Math.round(255 * dr)
+           })), Rr.putImageData(Xr, 0, 0), {
+             ...Wr,
+             canvas: dr
```

#### 302. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20912-L20954` → after: `L7308-L7345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7308-L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7308-L7345) · [Before (L20912-L20954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L20912-L20954)

```diff
-         }), [Ms, xs]), (0, Ks.jsxs)("div", {
-           className: "QTETimedClick",
-           ref: Gs,
-           style: {
-             ...null !== qs && {
-               "--scale": qs
-             },
-             ...null !== ks && {
-               "--rotation": `${ks}deg`
-             }
-           },
-           children: [(0, Ks.jsxs)("div", {
-             className: "QTETimedClickCircleContainer",
-             children: [(0, Ks.jsxs)("svg", {
-               className: "QTETimedClickCircularProgress",
-               viewBox: "0 0 200 200",
- ... (27 more removed lines; see GitHub link above)
+         }
+ 
+         function Jd(rr) {
+           let {
+             categories: Wr,
+             getCategoryLabel: or,
+             onPick: mr
+           } = rr;
+           return (0, wr.jsx)("div", {
+             className: "StudioHeatmapOverview",
+             children: Wr.map((rr => (0, wr.jsx)(qd, {
+               category: rr,
+               label: or(rr.gameCategoryId),
+               onPick: () => {
+                 mr(rr.gameCategoryId)
+               }
+ ... (22 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21011-L21021` → after: `L7348-L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7348-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7348-L7353) · [Before (L21011-L21021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21011-L21021)

```diff
-               className: "QTEGravityBarMover",
-               ref: ns,
-               children: (0, Ks.jsx)("span", {
-                 children: Us && (0, Ks.jsx)(cs.b, {
-                   text: [{
-                     icon: Us,
-                     style: {
-                       fontSize: "4rem"
-                     }
-                   }]
-                 })
+               className: "StudioHeatmapTileMap",
+               children: (0, wr.jsx)(cd, {
+                 grid: Vr,
+                 area: Zr,
+                 fitArea: dr,
+                 scale: Rr
```

#### 304. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21024-L21074` → after: `L7356-L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7356-L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7356-L7382) · [Before (L21024-L21074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21024-L21074)

```diff
-           })]
-         })
-       }));
-     var qs = Gs(701);
-     const ks = (0, us.memo)((function(ss) {
-         let {
-           initialParameters: ws
-         } = ss;
-         const Gs = (0, us.useRef)(null),
-           ns = ws.label,
-           bs = ws.sc,
-           {
-             icon: os,
-             scale: Zs,
-             rotation: Us
-           } = null !== ws && void 0 !== ws ? ws : {},
- ... (35 more removed lines; see GitHub link above)
+           })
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
+ ... (11 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21076-L21078` → after: `L7384-L7395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7384-L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7384-L7395) · [Before (L21076-L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21076-L21078)

```diff
-             }), (0, Ks.jsx)("div", {
-               className: "QTEPrecisionBarMarker",
-               ref: Gs
+             }), Wr && (0, wr.jsxs)(pr.cb, {
+               onClick: Vr,
+               children: [(0, wr.jsx)(Kr.e, {
+                 name: "xmark"
+               }), Zr("Remove schematic")]
+             }), (0, wr.jsxs)(pr.cb, {
+               onClick: () => {
+                 (0, lm.g)(dr.current)
+               },
+               children: [(0, wr.jsx)(Kr.e, {
+                 name: "upload"
+               }), Zr("Upload schematic")]
```

#### 306. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21080-L21083` → after: `L7397-L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7397-L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7397-L7410) · [Before (L21080-L21083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21080-L21083)

```diff
-           }), (0, Ks.jsx)("div", {
-             className: "QTEPrecisionBarLabel",
-             children: (0, Ks.jsx)(cs.b, {
-               text: ns
+           })
+         }
+ 
+         function ud(rr) {
+           const Wr = Math.floor(rr / 3600),
+             or = Math.floor(rr % 3600 / 60),
+             mr = String(rr % 60).padStart(2, "0");
+           return Wr > 0 ? `${Wr}:${String(or).padStart(2,"0")}:${mr}` : `${or}:${mr}`
+         }
+ 
+         function Td(rr, Wr, or) {
+           return null === or ? function(rr, Wr) {
+             return 1 === Wr ? rr("studio:heatmapPositionCountOne") : rr("studio:heatmapPositionCount", {
+               count: (0, Rr.D)(Wr)
```

#### 307. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21085-L21184` → after: `L7412-L7414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7412-L7414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7412-L7414) · [Before (L21085-L21184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21085-L21184)

```diff
-           })]
-         })
-       })),
-       Qs = (0, us.memo)((function(ss) {
-         let {
-           initialParameters: ws
-         } = ss;
-         const Gs = (0, us.useRef)(null),
-           [ns, bs] = (0, us.useState)((() => new Array(ws.Gc).fill("pending"))),
-           [os, Zs] = (0, us.useState)((() => {
-             const ss = ws.Ec;
-             return (0, qs.H)(ss) || ss <= 0 ? [] : new Array(ss).fill("pending")
-           })),
-           Us = ws.label,
-           {
-             icon: Ps
- ... (84 more removed lines; see GitHub link above)
+           }(rr, Wr) : function(rr, Wr) {
+             return 1 === Wr ? rr("studio:heatmapEventCountOne") : rr("studio:heatmapEventCount", {
+               count: (0, Rr.D)(Wr)
```

#### 308. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21186-L21331` → after: `L7416-L7436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7416-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7416-L7436) · [Before (L21186-L21331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21186-L21331)

```diff
-           })]
-         })
-       }));
- 
-     function Ms(ss) {
-       let {
-         qte: ws
-       } = ss;
-       switch (ws.type) {
-         case "progressBar":
-           return (0, Ks.jsx)(bs, {
-             initialParameters: ws.parameters
-           });
-         case "timedClick":
-           return (0, Ks.jsx)(Ps, {
-             initialParameters: ws.parameters
- ... (130 more removed lines; see GitHub link above)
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

#### 309. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21343-L21397` → after: `L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7439) · [Before (L21343-L21397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21343-L21397)

```diff
-         })]
-       })
-     }
- 
-     function Ps(ss) {
-       let {
-         ownedSchematics: ws,
-         currentWorldSchematicId: Gs,
-         onClose: us
-       } = ss;
-       ns.NotificationProvider.showCustomPopup({
-         body: ss => (0, os.jsx)(Us, {
-           ownedSchematics: ws,
-           currentWorldSchematicId: Gs,
-           onClose: ss
-         }),
- ... (39 more removed lines; see GitHub link above)
+         }
```

#### 310. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21399-L21407` → after: `L7441-L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7441-L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7441-L7457) · [Before (L21399-L21407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21399-L21407)

```diff
-       function ts() {
-         return !Fs && (Ss(), !0)
-       }
-       return (0, ns.i)("PlayerPhysicsTypeUpdate", (ss => {
-         ss !== hs.current && (hs.current = ss, ss === Es.r.SLEEPING ? (Hs.current || (es.current = os.gameBridge.lookup("cameraZoom", null), Hs.current = !0), Bs.current = !0, os.gameBridge.send("setCameraZoom", 3), Gs(!0), ys(function() {
-           for (const ss of os.gameBridge.lookup("blocksStandingOn", null)) {
-             if (xs.c.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
-             if (xs.c.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
-             if (xs.c.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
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
+               z: xr,
+               count: (0, Rr.D)(Vr),
+               players: (0, Rr.D)(Xr)
+ ... (1 more added lines; see GitHub link above)
```

#### 311. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21409-L21637` → after: `L7459-L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7459-L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7459-L7470) · [Before (L21409-L21637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21409-L21637)

```diff
-           return 1
-         }())) : (Hs.current = !1, Gs(!1), gs(null), ys(1)))
-       })), (0, cs.useEffect)((() => () => {
-         (0, bs.t)(ms)
-       }), []), (0, cs.useEffect)((() => {
-         ws ? (0, bs.x)(ms) : ((0, bs.t)(ms), Bs.current && (os.gameBridge.send("setCameraZoom", es.current), Bs.current = !1))
-       }), [ws]), (0, ls.m)("overlay", Ts, ts, ws), (0, Cs.jsx)(us.b, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
-         in: ws,
-         timeout: 300,
-         nodeRef: Ts,
-         unmountOnExit: !0,
-         children: (0, Cs.jsx)("div", {
-           ref: Ts,
-           onClick: ss => {
- ... (213 more removed lines; see GitHub link above)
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
+             })
```

#### 312. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21639-L21643` → after: `L7472-L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7472-L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7472-L7484) · [Before (L21639-L21643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21639-L21643)

```diff
-         }), []), (0, us.useEffect)((() => {
-           const ss = (0, cs.h)("turnSoundCues", Fs),
-             ws = (0, Ks.b)(Ds);
-           return () => {
-             ws(), ss(), ks.forEach(rs), xs.clear()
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
+             })
```

#### 313. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21645-L21734` → after: `L7486-L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7486-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7486-L7508) · [Before (L21645-L21734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21645-L21734)

```diff
-         }), []), (0, Us.jsx)("div", {
-           ref: ss,
-           className: "SoundDirections",
-           children: ks.map(((ss, ws) => (0, Us.jsx)("div", {
-             ref: ws => {
-               ss.B5 = ws
-             },
-             className: "SoundCue SoundCueIdle"
-           }, ws)))
-         })
-       })),
-       Os = (0, us.memo)((function() {
-         const {
-           clientEscMenuOptions: ss
-         } = (0, ns.t)(["clientEscMenuOptions"]);
-         return ss.showSoundDirections ? (0, Us.jsxs)(Us.Fragment, {
- ... (74 more removed lines; see GitHub link above)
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
+             title: Wr,
+ ... (7 more added lines; see GitHub link above)
```

#### 314. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21786-L22097` → after: `L7530-L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7530-L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7530-L7545) · [Before (L21786-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L21786-L22097)

```diff
-       }
-     }
- 
-     function Cs(ss, ws) {
-       return ss.filter((ss => null !== ss)).slice(0, ws.length).map(((ss, Gs) => {
-         const ns = ws[Gs];
-         return (0, Ps.jsx)(us.Fragment, {
-           children: ss.render(ns)
-         }, `${ss.id}:${ns}`)
-       }))
-     }
-   },
-   7190: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Ks
-     });
- ... (296 more removed lines; see GitHub link above)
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
+               }
+             })]
```

#### 315. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22099-L22150` → after: `L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7547) · [Before (L22099-L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22099-L22150)

```diff
-         })
-       }), (0, os.k)()) : null
-     }
-   },
-   40411: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => bs,
-       g: () => Ks,
-       h: () => os
-     });
-     var us = Gs(67);
-     const ns = new Set,
-       cs = new Set;
- 
-     function Es() {
-       for (const ss of cs) ss()
- ... (36 more removed lines; see GitHub link above)
+         }
```

#### 316. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22152-L22185` → after: `L7549-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7549-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7549-L7563) · [Before (L22152-L22185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22152-L22185)

```diff
-     function os(ss) {
-       return cs.add(ss), () => {
-         cs.delete(ss)
-       }
-     }
-   },
-   40704: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Es
-     });
-     var us = Gs(11249),
-       ns = Gs(2365),
-       cs = Gs(1730);
- 
-     function Es(ss) {
-       (0, ns.b)("shotDamageToShow", ss);
- ... (18 more removed lines; see GitHub link above)
+         function xR() {
+           const {
+             t: rr
+           } = (0, Br.v)();
+           return (0, wr.jsxs)("div", {
+             className: "StudioHeatmapLegend SmallTextLight",
+             children: [(0, wr.jsx)(oR, {
+               title: rR(rr, null),
+               scale: null
+             }), (0, wr.jsx)(Mr.c, {
+               className: "StudioHeatmapLegendInfo",
+               hoverInfo: rr("Each map is coloured against its own busiest block. Click a map to see it larger."),
+               placement: "top"
+             })]
+           })
```

#### 317. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22187-L22193` → after: `L7565-L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7565-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7565-L7566) · [Before (L22187-L22193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22187-L22193)

```diff
-       }
-     }
-     if ("undefined" !== typeof window)
-       for (const Ks of ["touchstart", "touchmove"]) window.addEventListener(Ks, cs, {
-         capture: !0,
-         passive: !0
-       });
+         const VR = 48,
+           ZR = [10, 20, 30, 60, 120, 300, 600, 900, 1800, 3600];
```

#### 318. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22195-L22206` → after: `L7568-L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7568-L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7568-L7570) · [Before (L22195-L22206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22195-L22206)

```diff
-     function Es(ss) {
-       let {
-         pressesOnPointerDown: ws = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Gs = (0, us.useRef)(ss);
-       Gs.current = ss;
-       const cs = (0, us.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: ws,
-         release: () => {
-           Gs.current()
+         function dR(rr, Wr, or) {
+           const mr = null !== rr && void 0 !== rr ? rr : Wr > 0 ? -1 : or + 1;
+           return Math.min(or, Math.max(0, mr + Wr))
```

#### 319. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22208-L22385` → after: `L7572-L7604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7572-L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7572-L7604) · [Before (L22208-L22385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22208-L22385)

```diff
-       });
-       (0, us.useEffect)((() => {
-         const ss = cs.current;
-         return () => {
-           ns.delete(ss), ss.ids.clear()
-         }
-       }), []);
-       const Es = ss => {
-         const ws = cs.current;
-         for (const Gs of Array.from(ss.changedTouches)) ws.ids.delete(Gs.identifier);
-         0 === ws.ids.size && ns.delete(ws)
-       };
-       return {
-         onTouchStart: ss => {
-           const ws = cs.current;
-           ws.element = ss.currentTarget;
- ... (162 more removed lines; see GitHub link above)
+ 
+         function RR(rr) {
+           var Wr, or;
+           let {
+             timeline: xr,
+             eventName: Vr,
+             pickedInterval: dr,
+             onPick: Rr
+           } = rr;
+           const {
+             t: gr
+           } = (0, Br.v)(), Xr = (0, mr.useRef)(null), nr = (0, Ud.d)(Xr), Sr = (0, mr.useRef)(!1), {
+             intervalSeconds: Er,
+             lastInterval: Nr
+           } = xr, Ur = Nr + 1, zr = Ur * Er, Dr = (0, mr.useMemo)((() => function(rr) {
+             const Wr = [];
+ ... (17 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22387-L22398` → after: `L7606-L7610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7606-L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7606-L7610) · [Before (L22387-L22398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22387-L22398)

```diff
-             type: "button",
-             className: cs()("WorldSocialTile", {
-               WorldSocialTileSelected: Es
-             }),
-             "aria-pressed": Es,
-             tabIndex: Es ? 0 : -1,
-             onKeyDown: ss => {
-               ((ss, ws) => {
-                 const Gs = "ArrowRight" === ss.key || "ArrowDown" === ss.key ? 1 : "ArrowLeft" === ss.key || "ArrowUp" === ss.key ? -1 : 0;
-                 var us;
-                 0 !== Gs && (ss.preventDefault(), null === (us = Us.current[(ws + Gs + Zs.length) % Zs.length]) || void 0 === us || us.focus())
-               })(ss, us)
+             onPointerMove: rr => {
+               if (Sr.current) {
+                 const Wr = Kr(rr.clientX);
+                 Wr !== dr && Rr(Wr)
+               }
```

#### 321. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22400-L22401` → after: `L7612-L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7612-L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7612-L7613) · [Before (L22400-L22401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22400-L22401)

```diff
-             onClick: () => {
-               Gs(ss)
+             onPointerUp: () => {
+               Sr.current = !1
```

#### 322. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22403-L22452` → after: `L7615-L7616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7615-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7615-L7616) · [Before (L22403-L22452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22403-L22452)

```diff
-             children: [(0, bs.jsx)("span", {
-               className: "WorldSocialTileIcon",
-               children: (0, bs.jsx)(Ks.e, {
-                 name: os[ss]
-               })
-             }), (0, bs.jsxs)("span", {
-               className: "WorldSocialTileText",
-               children: [(0, bs.jsx)("span", {
-                 className: "WorldSocialTileTitle",
-                 children: ns(`worldSocial:${ss}`)
-               }), (0, bs.jsx)("span", {
-                 className: "WorldSocialTileDescription",
-                 children: ns(`worldSocial:${ss}Description`)
-               })]
-             })]
-           }, ss)
- ... (34 more removed lines; see GitHub link above)
+             onPointerCancel: () => {
+               Sr.current = !1
```

#### 323. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22454-L22463` → after: `L7618-L7630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7618-L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7618-L7630) · [Before (L22454-L22463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22454-L22463)

```diff
-             children: [Gs, (0, Es.jsx)("label", {
-               className: "WhitelistTickRowTick",
-               children: (0, Es.jsx)(cs.e, {
-                 checked: ws.on,
-                 disabled: !1,
-                 ariaLabel: bs("worldSocial:letJoin", {
-                   playerName: Ks.playerSocialPreview.name
-                 }),
-                 onChange: ss => {
-                   ws.onChange(ss.target.checked)
+             children: (0, wr.jsxs)("div", {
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
```

#### 324. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22465-L22539` → after: `L7632-L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7632-L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7632-L7661) · [Before (L22465-L22539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22465-L22539)

```diff
-               })
-             })]
-           })
-         })
-       })
-     }
-   },
-   40739: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => ks
-     });
-     var us = Gs(67),
-       ns = Gs(1389),
-       cs = Gs(1945),
-       Es = Gs(100),
-       Ks = Gs(22),
- ... (59 more removed lines; see GitHub link above)
+               }), Qr.map((rr => (0, wr.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLabel SmallTextLight",
+                 style: {
+                   left: rr / zr * 100 + "%"
+                 },
+                 children: ud(rr)
+               }, rr))), (0, wr.jsx)("div", {
+                 className: Zr()("StudioHeatmapTimeAxisPoint", {
+                   StudioHeatmapTimeAxisPointIdle: null === dr
+                 }),
+                 style: {
+                   left: 100 * Fr + "%"
+                 },
+                 role: "slider",
+                 tabIndex: 0,
+                 "aria-label": gr("Time into the game"),
+ ... (14 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22541` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7663) · [Before (L22541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22541)

```diff
-               }
+               })]
```

#### 326. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22543-L22581` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7665) · [Before (L22543-L22581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22543-L22581)

```diff
-           },
-           children: [(0, qs.jsx)(xs.e, {
-             name: ms ? "check" : ys ? "up-from-bracket" : "copy"
-           }), " ", Qs(ms ? "general:copied" : ys ? "worldSocial:share" : "general:copy")]
-         }), ks && (0, qs.jsxs)(Ps.h, {
-           className: "WorldSocialCopy",
-           onClick: Zs.openDiscordInvite,
-           children: [(0, qs.jsx)(xs.e, {
-             name: "user-plus"
-           }), " ", Qs("general:invite")]
-         })]
-       })
-     }
-   },
-   40750: (ss, ws, Gs) => {
-     Gs.d(ws, {
- ... (23 more removed lines; see GitHub link above)
+           })
```

#### 327. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22583-L22721` → after: `L7667-L7672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7667-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7667-L7672) · [Before (L22583-L22721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22583-L22721)

```diff
-       }
-     }
- 
-     function Ps(ss) {
-       let {
-         player: ws,
-         isFriend: Gs = !1,
-         status: us,
-         showLocation: bs = void 0 === us,
-         vo: Us,
-         onSendFriendRequest: Ps,
-         actions: xs,
-         zIndex: qs
-       } = ss;
-       const {
-         t: ks
- ... (123 more removed lines; see GitHub link above)
+         var gR = or(8657);
+         const XR = 500;
+         const nR = (0, mr.lazy)((() => Promise.all([or.e(299), or.e(300), or.e(292)]).then((() => or(41191)))));
+ 
+         function SR(rr) {
+           var Wr, or;
```

#### 328. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22723-L22741` → after: `L7674-L7721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7674-L7721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7674-L7721) · [Before (L22723-L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22723-L22741)

```diff
-             quiet: us = !1,
-             onAnswer: Es
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const Ks = Ps.current;
-           if (null === Ks) return !1;
-           ms(Gs(Ks)), qs.current > 0 && (ks.current = !0), qs.current++;
-           const bs = await ns.b.setSocialSettings(ss, ws);
-           qs.current--;
-           const os = !("error" in bs);
-           if (!Qs.current) return os;
-           if (null === Es || void 0 === Es || Es(bs), us);
-           else if ("error" in bs) cs.g.showMessage({
-             translationKey: bs.error
-           });
-           else
-             for (const ss of bs.notFound) cs.g.showMessage({
- ... (3 more removed lines; see GitHub link above)
+             category: xr,
+             eventName: Vr,
+             timelineState: dr,
+             timelineProgress: Rr,
+             playersTimeline: gr,
+             pickedInterval: Xr,
+             onPickInterval: nr,
+             is3D: Sr,
+             onChangeIs3D: Er,
+             isPerPosition: Nr,
+             onChangeIsPerPosition: Ur,
+             fullyOpaqueFrom: zr,
+             onChangeFullyOpaqueFrom: Dr,
+             schematic: Lr,
+             schematicStatus: lr,
+             onUploadSchematic: Qr,
+ ... (32 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22743-L23227` → after: `L7723-L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7723-L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7723-L7814) · [Before (L22743-L23227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L22743-L23227)

```diff
-             });
-           if (qs.current > 0) return os;
-           const Zs = ks.current;
-           return ks.current = !1, !Zs && "settings" in bs ? ms(bs.settings) : (Zs || ms(Ks), Ms()), os
-         }
-       }
-     }
-   },
-   40731: (ss, ws, Gs) => {
-     function us(ss, ws) {
-       const Gs = ws.toLowerCase();
-       for (const us of ss)
-         if (us.toLowerCase() === Gs) return !0;
-       return !1
-     }
- 
- ... (469 more removed lines; see GitHub link above)
+             }), [Zr, Wr, Xr, nr, Sr, Vr]);
+             const Er = (0, mr.useRef)(gr);
+             return Er.current = gr, (0, mr.useEffect)((() => {
+               const rr = rr => {
+                 rr.defaultPrevented || rr.repeat || rr.ctrlKey || rr.metaKey || rr.altKey || "Tab" !== rr.code && (0, gR.c)("replayPlayPause", rr.code) && !(0, XW.isTextEntry)(rr.target) && (rr.preventDefault(), Er.current())
+               };
+               return document.addEventListener("keydown", rr), () => {
+                 document.removeEventListener("keydown", rr)
+               }
+             }), []), {
+               isPlaying: Zr,
+               togglePlaying: gr
+             }
+           }({
+             pickedInterval: Xr,
+             lastInterval: null !== (Wr = null === hr || void 0 === hr ? void 0 : hr.lastInterval) && void 0 !== Wr ? Wr : null,
+ ... (76 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23229-L23710` → after: `L7816-L7974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7816-L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7816-L7974) · [Before (L23229-L23710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L23229-L23710)

```diff
-               } else ws.push({
-                 kind: "icon",
-                 text: us.icon,
-                 delayMs: 0
-               });
-           return ws
-         }(ss),
-         rs = [];
-       let Os = [];
-       for (const us of Cs) "space" !== us.kind && (Os.push(us), ks.test(us.text) && (rs.push(Os), Os = []));
-       rs.push(Os);
-       const Is = [];
-       let es = 0;
-       for (const us of rs) {
-         var Bs, Hs;
-         const ss = null !== (Bs = null === (Hs = us.at(-1)) || void 0 === Hs ? void 0 : Hs.text) && void 0 !== Bs ? Bs : "",
- ... (466 more removed lines; see GitHub link above)
+               }
+             }
+             return {
+               ...rr,
+               frequencies: or,
+               maxCount: mr
+             }
+           }(Hr, Yr) : Hr), [ur, Hr, Yr]), ir = (0, mr.useMemo)((() => (0, rd.A)(Sr ? (0, rd.E)(yr) : (0, rd.f)(sr))), [Sr, yr, sr]), Pr = (0, Lm.E)(), jr = (0, mr.useMemo)((() => (0, rd.d)(Ir)), [Ir]), rW = (0, mr.useMemo)((() => (0, rd.s)(tr)), [tr]), WW = Sr ? Hr.totalCount : ( … [truncated]
+             hasSchematic: null !== Lr,
+             status: lr,
+             onUpload: Qr,
+             XM: Fr
+           }), mW = fr("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), xW = Sr ? fr("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
+           return (0, wr.jsxs)("div", {
+             ref: Pr.ref,
+             className: Zr()("StudioHeatmapExpanded", {
+ ... (143 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23718-L24163` → after: `L7977-L7995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7977-L7995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7977-L7995) · [Before (L23718-L24163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L23718-L24163)

```diff
-     function ps(ss, ws) {
-       return {
-         type: "record",
-         name: ss,
-         fields: [{
-           name: "x",
-           type: ws
-         }]
-       }
-     }
-     const vs = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "OtherEntityDeltaEntry",
-           fields: [{
- ... (430 more removed lines; see GitHub link above)
+         function ER(rr, Wr, or) {
+           var mr, xr, Vr, Zr;
+           const dr = {
+               ...null === rr || void 0 === rr ? void 0 : rr.heatmapsByInterval
+             },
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
+ ... (3 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24165-L24212` → after: `L7997-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L7997-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L7997-L8004) · [Before (L24165-L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24165-L24212)

```diff
-         }],
-         default: null
-       }), ss.push({
-         name: "uiElements",
-         type: As
-       }, {
-         name: "environment",
-         type: ds
-       }, {
-         name: "structuralEvents",
-         type: {
-           type: "array",
-           items: is
-         }
-       }, {
-         name: "ephemeralEvents",
- ... (32 more removed lines; see GitHub link above)
+           return null === Xr ? null : {
+             intervalSeconds: or,
+             lastInterval: gr,
+             heatmapsByInterval: dr,
+             allHeightsGrids: Rr,
+             area: Xr,
+             xm: nr,
+             Vm: Sr
```

#### 333. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24275-L24291` → after: `L8007-L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8007-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L8007-L8024) · [Before (L24275-L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24275-L24291)

```diff
-       }, {
-         name: "initialChunks",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             name: "InitialChunk",
-             fields: [{
-               name: "chunkPos",
-               type: Ws
-             }, {
-               name: "rle",
-               type: "bytes"
-             }, {
-               name: "sharedBlockData",
-               type: "string"
- ... (1 more removed lines; see GitHub link above)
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
+             area: Zd(xr.area, or.area),
+ ... (2 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24294-L24302` → after: `L8027-L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8027-L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L8027-L8032) · [Before (L24294-L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24294-L24302)

```diff
-       }, {
-         name: "ticks",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             name: "RecordingTick",
-             fields: Gw()
-           }
+         const NR = 2e4;
+ 
+         function UR(rr) {
+           return (0, wr.jsx)(zR, {
+             ...rr
+           }, rr.game.gameAnalyticsId)
```

#### 335. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24304-L24331` → after: `L8034-L8227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8034-L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L8034-L8227) · [Before (L24304-L24331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24304-L24331)

```diff
-       }, uw], Ks().Type.forSchema({
-         type: "record",
-         name: "RecordingState",
-         fields: ws
-       }, {
-         Co: Object.create(null)
-       })), nw;
-       var ws
-     }
-     var Jw = Gs(5215);
-     let Kw, jw, bw, ow;
-     const Zw = 12;
-     var Uw, Pw;
-     const xw = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 3, null, 16, 92, 4, 93, 94, !0, 15, 10, 1023, 65536, 55296, 56320, 128, 31, 18, 192, 224, 122, 240, !1, 127, 2, 5, 11, 9];
- 
-     function qw(ss) {
- ... (12 more removed lines; see GitHub link above)
+ 
+         function zR(rr) {
+           var Wr;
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
+ ... (178 more added lines; see GitHub link above)
```

#### 336. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24334-L24375` → after: `L8332-L8335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8332-L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L8332-L8335) · [Before (L24334-L24375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24334-L24375)

```diff
-         return Es > -xw[1] && us.push((ns | Es << cs) & xw[3]), kw(us)
-       }(Pw[ss]) : Uw[ss]
-     }
- 
-     function kw(ss) {
-       return typeof qG !== xw[5] && qG ? (new qG).decode(new kG(ss)) : typeof QG !== xw[5] && QG ? QG.from(ss).toString("utf-8") : CG(ss)
-     }
- 
-     function Qw() {}
- 
-     function Mw() {
-       Mw = function() {}
-     }
-     var lw, Cw;
-     Mw(Uw = {}, Pw = ["wTVci{tZ)uq_/3b", "P&aA&~w&wp0Z=npT0%0KL[Jodu<8Y", "+bdZmSl0gUYaZ9xv#&/Bk.f_5)MIg6CSXn(is", "EPT|/=l&e)ldKS}TZ8IGzUf*3LJ906|9|Qc%D4j2{@N", "LP0KO,uk3G^Uvq40I!_7&2ANh]Y02lW}c>r=z>$$,]r$}OCOij5b", '"Xt=R$T>s)fgx>o6nQZWByU*$_^qQq{TfPLv0&s>oL/h#qkS5{s5X', "1G5b … [truncated]
-       var ss, ws, Gs, us = [function() {
- ... (26 more removed lines; see GitHub link above)
+         var DR = or(37);
+ 
+         function pR(rr) {
+           return `studioEventFlow:${rr}`
```

#### 337. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24377-L24390` → after: `L8337-L8364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8337-L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L8337-L8364) · [Before (L24377-L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24377-L24390)

```diff
-     }()), (() => {
-       function ss(ss) {
-         return typeof Uw[ss] === xw[5] ? Uw[ss] = function(ss) {
-           var ws, Gs, us, ns, cs, Es, Ks;
-           for (Mw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = xw[0], cs = xw[0], Es = -xw[1]), Ks = xw[0]; Ks < Gs; Ks++) {
-             var bs = '?sph)G"vC@+z%K!It=TDm}w^i7Run2HPY4c~]X.(1kW8xMdqBE[VlLO*oFr&yZ,3:|{g$a5<f9e/_S>JU#jN6bQ0;`A'.indexOf(ws[Ks]);
-             if (bs !== -xw[1])
-               if (Es < xw[0]) Es = bs;
-               else {
-                 Mw(Es += bs * xw[12], ns |= Es << cs, cs += (Es & xw[13]) > xw[14] ? xw[15] : xw[16]);
-                 do {
-                   Mw(us.push(ns & xw[3]), ns >>= xw[2], cs -= xw[2])
-                 } while (cs > xw[9]);
-                 Es = -xw[1]
+ 
+         function KR(rr) {
+           var Wr;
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
+ ... (12 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24392-L24412` → after: `L8366-L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8366-L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L8366-L8408) · [Before (L24392-L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24392-L24412)

```diff
-           }
-           return Es > -xw[1] && us.push((ns | Es << cs) & xw[3]), kw(us)
-         }(Pw[ss]) : Uw[ss]
-       }
-       const ws = xw[19],
-         Gs = qw(83) + ss(84) + ss(85),
-         us = [xw[0], xw[1], xw[40], xw[17]].map((ss => {
-           let ws = xw[0];
-           for (let us = xw[17]; us >= xw[0]; us--) {
-             function ns(ss) {
-               var ws, Gs, us, ns, cs, Es, Ks;
-               for (Mw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = xw[0], cs = xw[0], Es = -xw[1]), Ks = xw[0]; Ks < Gs; Ks++) {
-                 var bs = 'HPesh9;%yJ6!B:"Rt*(>Sj=,vF5OA3xCI<g.k?qwd~KfzYbM}U]pmN8@)1ulQnG`D{2+ToXEWa&#4icVr|0L$_^7[Z/'.indexOf(ws[Ks]);
-                 if (bs !== -xw[1])
-                   if (Es < xw[0]) Es = bs;
-                   else {
- ... (5 more removed lines; see GitHub link above)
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
+ 
+         function FR(rr) {
+           var Wr, or, xr, Vr;
+           let {
+             game: Zr,
+ ... (27 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24415-L24416` → after: `L8479-L28110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8479-L28110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L8479-L28110) · [Before (L24415-L24416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24415-L24416)

```diff
-               return Es > -xw[1] && us.push((ns | Es << cs) & xw[3]), kw(us)
-             }
+             }),
+             nW = (0, mr.useMemo)((() => null === RW ? [] : RW.emptySeries.map((rr => {
+               let {
+                 minuteMs: Wr
+               } = rr;
+               return {
+                 dateMs: Wr,
+                 value: null
+               }
+             }))), [RW]),
+             SW = (0, mr.useMemo)((() => null === RW ? [] : gW.map((rr => {
+               var Wr, or, mr;
+               const xr = null !== (Wr = null === (or = RW.absolute[rr.gameCategory]) || void 0 === or || null === (mr = or[rr.eventType]) || void 0 === mr ? void 0 : mr[rr.eventValue]) && void 0 !== Wr ? Wr : [],
+                 Vr = new Map(xr.map((rr => {
+                   let {
+                     minuteMs: Wr,
+ ... (19616 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24418-L24502` → after: `L28112-L28115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28112-L28115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28112-L28115) · [Before (L24418-L24502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24418-L24502)

```diff
-             function cs(ss) {
-               return typeof Uw[ss] === xw[5] ? Uw[ss] = ns(Pw[ss]) : Uw[ss]
-             }
-             ws = ws << xw[2] | Gs[cs(86) + cs(87)](ss * xw[21] + us)
-           }
-           return ws >>> xw[0]
-         })),
-         ns = (ss, ws) => ss << ws | ss >>> 32 - ws,
-         cs = (ss, ws, Gs, us, cs) => {
-           (function(ss) {
-             return typeof Uw[ss] === xw[5] ? Uw[ss] = function(ss) {
-               var ws, Gs, us, ns, cs, Es, Ks;
-               for (Mw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = xw[0], cs = xw[0], Es = -xw[1]), Ks = xw[0]; Ks < Gs; Ks++) {
-                 var bs = 'xDHRPstGr4b}u<#@1C)ATIU(Qvjao3ZcfgKO:|02q>Sd`WY_nm6i5~B7&8Lypk%V?X{+*][h!9E^/l."FJw$ze,=NM;'.indexOf(ws[Ks]);
-                 if (bs !== -xw[1])
-                   if (Es < xw[0]) Es = bs;
- ... (69 more removed lines; see GitHub link above)
+                             function uH(rr, Wr) {
+                               const or = [...new Set(rr)];
+                               return 1 === or.length ? `${Wr("line")} ${or[0]}` : `${Wr("lines")} ${vH(or.map(String),Wr)}`
+                             }
```

#### 341. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24504-L24506` → after: `L28117-L28175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28117-L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28117-L28175) · [Before (L24504-L24506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24504-L24506)

```diff
-           function Qs(ss) {
-             return typeof Uw[ss] === xw[5] ? Uw[ss] = ks(Pw[ss]) : Uw[ss]
-           }
+                             function TH(rr) {
+                               let {
+                                 places: Wr,
+                                 isOpen: or,
+                                 t: xr
+                               } = rr;
+                               const Vr = Wr[0],
+                                 Zr = "top" === Vr.kind ? Vr.source : Vr.at.source,
+                                 dr = Wr.map((rr => "top" === rr.kind ? 1 : rr.at.line));
+                               return (0, wr.jsxs)("details", {
+                                 className: "StudioAiCodeInPlace",
+                                 open: or,
+                                 children: [(0, wr.jsxs)("summary", {
+                                   children: [(0, wr.jsx)(Kr.e, {
+                                     name: "file-lines",
+                                     "aria-hidden": !0
+ ... (43 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24508-L24509` → after: `L28177-L28195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28177-L28195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28177-L28195) · [Before (L24508-L24509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24508-L24509)

```diff
-           function Ms() {
-             var ss, ws, Gs;
+                             function YH(rr) {
+                               let {
+                                 names: Wr,
+                                 isOneLine: or,
+                                 isKid: mr,
+                                 t: xr
+                               } = rr;
+                               const Vr = 1 === Wr.length,
+                                 Zr = xr(Vr ? or ? "isn't in your code yet, so make it first or this line won't work." : "isn't in your code yet, so make it first or this code won't work." : or ? "aren't in your code yet, so make them first or this line won't work." : "aren't in y … [truncated]
+                                 dr = xr(Vr ? "isn't in your game's code yet: create it first, or this code stops with an error." : "aren't in your game's code yet: create them first, or this code stops with an error.");
+                               return (0, wr.jsxs)(tH, {
+                                 icon: "triangle-exclamation",
+                                 className: "StudioAiNextChangeCodeAdd",
+                                 children: [(0, wr.jsx)(IH, {
+                                   names: Wr,
+                                   t: xr
+ ... (3 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24511-L24548` → after: `L28197-L28210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28197-L28210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28197-L28210) · [Before (L24511-L24548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24511-L24548)

```diff
-             function us(ss) {
-               return typeof Uw[ss] === xw[5] ? Uw[ss] = function(ss) {
-                 var ws, Gs, us, ns, cs, Es, Ks;
-                 for (Mw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = xw[0], cs = xw[0], Es = -xw[1]), Ks = xw[0]; Ks < Gs; Ks++) {
-                   var bs = 'D641_z{9Nlj%.Uk}pCw5OZg?]3s#2/&!E;)d<BvIXn^(b`,a+Pfe|i"H8Ao*VF[WYt0=JuqMTGr7~hS:QKLmRy$c@>x'.indexOf(ws[Ks]);
-                   if (bs !== -xw[1])
-                     if (Es < xw[0]) Es = bs;
-                     else {
-                       Mw(Es += bs * xw[12], ns |= Es << cs, cs += (Es & xw[13]) > xw[14] ? xw[15] : xw[16]);
-                       do {
-                         Mw(us.push(ns & xw[3]), ns >>= xw[2], cs -= xw[2])
-                       } while (cs > xw[9]);
-                       Es = -xw[1]
-                     }
-                 }
-                 return Es > -xw[1] && us.push((ns | Es << cs) & xw[3]), kw(us)
- ... (22 more removed lines; see GitHub link above)
+                             function sH(rr) {
+                               let {
+                                 names: Wr,
+                                 t: or
+                               } = rr;
+                               return (0, wr.jsxs)(tH, {
+                                 icon: "plus",
+                                 className: "StudioAiNextChangeCodeAdd",
+                                 children: [or("Your game has no"), " ", (0, wr.jsx)(IH, {
+                                   names: Wr,
+                                   t: or
+                                 }), " ", or("yet: add"), " ", 1 === Wr.length ? or("it") : or("them"), " ", or("before pasting this")]
+                               })
+                             }
```

#### 344. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24550-L24552` → after: `L28212-L28287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28212-L28287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28212-L28287) · [Before (L24550-L24552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24550-L24552)

```diff
-             function gs(ss) {
-               return typeof Uw[ss] === xw[5] ? Uw[ss] = ms(Pw[ss]) : Uw[ss]
-             }
+                             function yH(rr) {
+                               let {
+                                 top: Wr,
+                                 join: or,
+                                 isKid: mr,
+                                 t: xr
+                               } = rr;
+                               const Vr = Wr.join("\n"),
+                                 Zr = or.join("\n");
+                               return (0, wr.jsxs)("div", {
+                                 className: "StudioAiTrackLine StudioAiSetupLines",
+                                 children: [(0, wr.jsxs)("div", {
+                                   className: "StudioAiTrackLineHeader",
+                                   children: [(0, wr.jsxs)("span", {
+                                     children: [(0, wr.jsx)(Kr.e, {
+                                       name: "plus",
+ ... (60 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24554-L24556` → after: `L28289-L28415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28289-L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28289-L28415) · [Before (L24554-L24556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24554-L24556)

```diff
-             function rs() {
-               ! function(ss) {
-                 var ws, Gs, us, ns = String.fromCharCode;
+                             function jH(rr) {
+                               let {
+                                 place: Wr,
+                                 t: or
+                               } = rr;
+                               const {
+                                 at: mr
+                               } = Wr;
+                               return (0, wr.jsxs)(wr.Fragment, {
+                                 children: [(0, wr.jsxs)("span", {
+                                   className: Zr()("StudioAiCodeInPlaceLine", {
+                                     StudioAiCodeInPlaceRemoved: "replace" === Wr.kind
+                                   }),
+                                   children: [(0, wr.jsx)("span", {
+                                     className: "StudioAiCodeInPlaceGutter",
+                                     children: mr.line
+ ... (111 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24558-L24562` → after: `L28417-L28576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28417-L28576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28417-L28576) · [Before (L24558-L24562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24558-L24562)

```diff
-                 function cs(ss) {
-                   var ws, Gs, us, ns, cs = [];
-                   for (Mw(ws = xw[0], Gs = ss.length, us = void 0, ns = void 0); ws < Gs;) Mw(us = ss.charCodeAt(ws++), us >= xw[29] && us <= 56319 && ws < Gs ? (64512 & (ns = ss.charCodeAt(ws++))) == xw[30] ? cs.push(((us & xw[27]) << xw[26]) + (ns & xw[27]) + xw[28]) : (cs.push … [truncated]
-                   return cs
-                 }
+                             function ou(rr, Wr) {
+                               return [rr, ...Wr.map((rr => "string" === typeof rr ? rr : "code" in rr ? rr.code : ""))].join(" ")
+                             }
+                             const mu = 350;
+ 
+                             function xu(rr) {
+                               let {
+                                 events: Wr,
+                                 isFolded: or,
+                                 context: mr
+                               } = rr;
+                               const {
+                                 t: xr
+                               } = mr, Vr = (0, wr.jsxs)(wr.Fragment, {
+                                 children: [(0, wr.jsx)(Kr.e, {
+                                   name: "list",
+ ... (144 more added lines; see GitHub link above)
```

#### 347. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24564-L24568` → after: `L28578-L28637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28578-L28637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28578-L28637) · [Before (L24564-L24568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24564-L24568)

```diff
-                 function Es(ss) {
-                   var ws, Gs, us, cs = ss.length;
-                   for (Mw(ws = -xw[1], Gs = void 0, us = ""); ++ws < cs;)(Gs = ss[ws]) > 65535 && Mw(Gs -= xw[28], us += ns(Gs >>> xw[26] & xw[27] | xw[29]), Gs = xw[30] | Gs & xw[27]), us += ns(Gs);
-                   return us
-                 }
+                             function du(rr) {
+                               let {
+                                 stages: Wr,
+                                 isGentle: or,
+                                 context: mr
+                               } = rr;
+                               const {
+                                 onOpenStat: xr,
+                                 t: Vr
+                               } = mr;
+                               return (0, wr.jsx)("ol", {
+                                 className: "StudioAiJourneyStrip",
+                                 "aria-label": Vr("How players get on in your game"),
+                                 children: Wr.map((rr => {
+                                   const Wr = rr.statKeys.slice(0, ru).flatMap((rr => {
+                                       const Wr = Ao(rr);
+ ... (44 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24570-L24587` → after: `L28639-L28657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28639-L28657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28639-L28657) · [Before (L24570-L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24570-L24587)

```diff
-                 function Ks(ss) {
-                   if (ss >= xw[29] && ss <= 57343) {
-                     function ws(ss) {
-                       var ws, Gs, us, ns, cs, Es, Ks;
-                       for (Mw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = xw[0], cs = xw[0], Es = -xw[1]), Ks = xw[0]; Ks < Gs; Ks++) {
-                         var bs = 'Q/upfvEUA(1d}@:S<#L*Kr25^bPJ{n_R.!G+TjHg]zY~9lXF$hqOV>N%[oi?kseIMwBcm0Wta47ZCyx|6`&,)38=;"D'.indexOf(ws[Ks]);
-                         if (bs !== -xw[1])
-                           if (Es < xw[0]) Es = bs;
-                           else {
-                             Mw(Es += bs * xw[12], ns |= Es << cs, cs += (Es & xw[13]) > xw[14] ? xw[15] : xw[16]);
-                             do {
-                               Mw(us.push(ns & xw[3]), ns >>= xw[2], cs -= xw[2])
-                             } while (cs > xw[9]);
-                             Es = -xw[1]
-                           }
-                       }
- ... (2 more removed lines; see GitHub link above)
+                             function Ru(rr) {
+                               let {
+                                 sectionKey: Wr,
+                                 heading: or,
+                                 t: mr
+                               } = rr;
+                               const xr = CR.find((rr => {
+                                 let {
+                                   key: or
+                                 } = rr;
+                                 return or === Wr
+                               }));
+                               return (0, wr.jsxs)("h3", {
+                                 children: [(0, wr.jsx)(Kr.e, {
+                                   name: xr.icon,
+                                   "aria-hidden": !0
+ ... (3 more added lines; see GitHub link above)
```

#### 349. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24589-L24594` → after: `L28659-L28672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28659-L28672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28659-L28672) · [Before (L24589-L24594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24589-L24594)

```diff
-                     function Gs(ss) {
-                       return typeof Uw[ss] === xw[5] ? Uw[ss] = ws(Pw[ss]) : Uw[ss]
-                     }
-                     throw Error(Gs(114) + Gs(115) + Gs(116) + ss.toString(xw[19]).toUpperCase() + (Gs(117) + Gs(118) + Gs(119) + Gs(120)))
-                   }
-                 }
+                             function gu(rr, Wr, or) {
+                               return (0, wr.jsx)("ul", {
+                                 className: "StudioAiTrackItems",
+                                 children: rr.map((rr => (0, wr.jsxs)("li", {
+                                   children: [(0, wr.jsx)("p", {
+                                     children: XH(rr.text, or, eq)
+                                   }), (0, wr.jsx)(bH, {
+                                     line: rr.line,
+                                     isGentle: Wr,
+                                     t: or.t
+                                   })]
+                                 }, rr.line.id)))
+                               })
+                             }
```

#### 350. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24596-L24598` → after: `L28674-L29349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R28674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L28674-L29349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L28674-L29349) · [Before (L24596-L24598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24596-L24598)

```diff
-                 function bs(ss, ws) {
-                   return ns(ss >> ws & xw[6] | xw[31])
-                 }
+                             function Xu(rr) {
+                               var Wr, or, xr, Vr, Zr;
+                               let {
+                                 markdown: dr,
+                                 onOpenStat: Rr,
+                                 statDays: gr = 7,
+                                 nextChangeKey: Xr,
+                                 nextChangeTarget: nr = null,
+                                 journey: Sr,
+                                 trackLines: Er = null,
+                                 isGentle: Nr,
+                                 knownCodeNames: Ur = null,
+                                 checkedNumbers: zr = null,
+                                 knownConstantLines: Dr = null,
+                                 worldCode: pr = null,
+                                 checkData: Lr = null,
+ ... (660 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24600-L24603` → after: `L29351-L29395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29351-L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L29351-L29395) · [Before (L24600-L24603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24600-L24603)

```diff
-                 function os(ss) {
-                   var ws;
-                   return (4294967168 & ss) == xw[0] ? ns(ss) : (ws = "", (4294965248 & ss) == xw[0] ? ws = ns(ss >> xw[7] & xw[32] | xw[34]) : (4294901760 & ss) == xw[0] ? Mw(Ks(ss), ws = ns(ss >> xw[10] & xw[25] | xw[35]), ws += bs(ss, xw[7])) : (4292870144 & ss) == xw[0] && Mw( … [truncated]
-                 }
+                             function Qu(rr) {
+                               const {
+                                 [Wm]: Wr, ...or
+                               } = rr;
+                               return or
+                             }
+                             async function Fu(rr, Wr, or, mr) {
+                               const [xr, Vr, Zr, dr, Rr] = await Promise.all([Ku(rr, "custom events", (async () => {
+                                 const rr = await Wr.getGameCustomEvents(or);
+                                 return {
+                                   byEvent: Qu(rr.byEvent),
+                                   byGameCategory: rr.byGameCategory.filter((rr => rr.gameCategoryId !== Wm))
+                                 }
+                               })), Ku(rr, "how many players sent each custom event", (async () => ({
+                                 playerTotals: Qu((await Wr.getGameCustomEventsPlayerTotals(or)).playerTotals)
+                               }))), Ku(rr, "the numbers custom events carry", (() => Wr.getGameEventValues(or))), Ku(rr, "each player's latest number in custom events", (() => Wr.getGamePlayerEventValues(or))), lu(rr, Wr, or)]);
+ ... (29 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24605-L24610` → after: `L29397-L29424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29397-L29424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L29397-L29424) · [Before (L24605-L24610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24605-L24610)

```diff
-                 function Zs() {
-                   var ss;
-                   if (us >= Gs) throw Error(gs(121));
-                   if (Mw(ss = ws[us] & xw[3], us++), (ss & xw[34]) == xw[31]) return ss & xw[6];
-                   throw Error(gs(xw[36]))
-                 }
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

#### 353. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24612-L24630` → after: `L29426-L29518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29426-L29518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L29426-L29518) · [Before (L24612-L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24612-L24630)

```diff
-                 function Us() {
-                   var ss, ns, cs, Es, bs;
-                   if (Mw(void 0, ns = void 0, cs = void 0, Es = void 0, bs = void 0), us > Gs) {
-                     function os(ss) {
-                       var ws, Gs, us, ns, cs, Es, Ks;
-                       for (Mw(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = xw[0], cs = xw[0], Es = -xw[1]), Ks = xw[0]; Ks < Gs; Ks++) {
-                         var bs = 'n1SsiAkeOYBprRatZJ|Ful3vL>E%PH2wQ`X+do7?#Nx@f!$myU:D_9{;"&8jVc50[Tz(=MGbW4}6IK~</*,g)q^.Ch]'.indexOf(ws[Ks]);
-                         if (bs !== -xw[1])
-                           if (Es < xw[0]) Es = bs;
-                           else {
-                             Mw(Es += bs * xw[12], ns |= Es << cs, cs += (Es & xw[13]) > xw[14] ? xw[15] : xw[16]);
-                             do {
-                               Mw(us.push(ns & xw[3]), ns >>= xw[2], cs -= xw[2])
-                             } while (cs > xw[9]);
-                             Es = -xw[1]
-                           }
- ... (3 more removed lines; see GitHub link above)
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

#### 354. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24632-L24714` → after: `L29520-L29525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29520-L29525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L29520-L29525) · [Before (L24632-L24714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24632-L24714)

```diff
-                     function Us(ss) {
-                       return typeof Uw[ss] === xw[5] ? Uw[ss] = os(Pw[ss]) : Uw[ss]
-                     }
-                     throw Error(Us(123))
-                   }
-                   if (us == Gs) return xw[38];
-                   if (Mw(ss = ws[us] & xw[3], us++), (ss & xw[31]) == xw[0]) return ss;
-                   if ((ss & xw[35]) == xw[34]) {
-                     if (Mw(ns = Zs(), bs = (ss & xw[32]) << xw[7] | ns), bs >= xw[31]) return bs;
-                     throw Error(gs(xw[36]))
-                   }
-                   if ((ss & xw[37]) == xw[35]) {
-                     if (Mw(ns = Zs(), cs = Zs(), bs = (ss & xw[25]) << xw[10] | ns << xw[7] | cs), bs >= 2048) return Ks(bs), bs;
-                     throw Error(gs(xw[36]))
-                   }
-                   if ((248 & ss) == xw[37] && (Mw(ns = Zs(), cs = Zs(), Es = Zs(), bs = (ss & xw[9]) << xw[33] | ns << xw[10] | cs << xw[7] | Es), bs >= xw[28] && bs <= 1114111)) return bs;
- ... (67 more removed lines; see GitHub link above)
+                             function Gu(rr) {
+                               return {
+                                 checkedNumbers: ED(rr),
+                                 numberFacts: Jb(rr)
+                               }
+                             }
```

#### 355. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24716-L24718` → after: `L29527-L29529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29527-L29529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L29527-L29529) · [Before (L24716-L24718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24716-L24718)

```diff
-             function Fs(ss) {
-               return typeof Uw[ss] === xw[5] ? Uw[ss] = ys(Pw[ss]) : Uw[ss]
-             }
+                             function tu(rr) {
+                               return `${rr.ageBand}|${rr.gameTier}`
+                             }
```

#### 356. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24720-L24900` → after: `L29531-L29537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29531-L29537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L29531-L29537) · [Before (L24720-L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24720-L24900)

```diff
-             function zs() {
-               var ss = function(ss) {
-                 Mw(this.capacity = ss, this.length = xw[0], this.map = {}, this.head = xw[18], this.tail = xw[18])
-               };
-               Mw(ss.prototype.get = function(ss) {
-                 var ws = this.map[ss];
-                 return ws ? (this.remove(ws), this.insert(ws.key, ws.val), ws.val) : -xw[1]
-               }, ss.prototype.put = function(ss, ws) {
-                 this.map[ss] ? (this.remove(this.map[ss]), this.insert(ss, ws)) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss, ws)) : (this.insert(ss, ws), this.length++)
-               }, ss.prototype.remove = function(ss) {
-                 var ws, Gs = ss.prev;
-                 (ws = ss.next) && (ws.prev = Gs), Gs && (Gs.next = ws), this.head === ss && (this.head = ws), this.tail === ss && (this.tail = Gs), delete this.map[ss.key]
-               }, ss.prototype.insert = function(ss, ws) {
-                 var Gs = new List(ss, ws);
-                 Mw(this.tail ? (this.tail.next = Gs, Gs.prev = this.tail, this.tail = Gs) : (this.tail = Gs, this.head = Gs), this.map[ss] = Gs)
-               }, console.log(ss))
- ... (165 more removed lines; see GitHub link above)
+                             function eu(rr) {
+                               const [Wr, or] = rr.split("|");
+                               return {
+                                 ageBand: Wr,
+                                 gameTier: or
+                               }
+                             }
```

#### 357. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24902-L24934` → after: `L29539-L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29539-L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L29539-L29856) · [Before (L24902-L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24902-L24934)

```diff
-             function cs(...ss) {
-               return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = ns(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-             }
-             throw new Error(cs(113) + cs(114) + cs(mw[40]) + cs(116) + ws[mw[2]])
-           }
-           return [mw[2], mw[0], mw[36], mw[4], mw[9], mw[7], mw[20], mw[22]].map(((...ss) => {
-             function ws(...ss) {
-               return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = function(...ss) {
-                 for (Fw(ss[mw[12]] = mw[0], ss[mw[0]] = 'GtXmiaDHCcOpu|}q(rn^=)gv4Jwx:Kol]BMdf>hT&y@"kLRYZF<{be8AE9*#76P+S`/jzI,sNU;%~5Q$W0.1!2?3_[V', ss[-mw[51]] = "" + (ss[mw[2]] || ""), ss[mw[25]] = ss[-mw[51]].length, ss[mw[50]] = [], ss[mw[52]] = mw[2], ss[mw[20]] = mw[2], s … [truncated]
-                   if (ss[mw[48]] = ss[mw[0]].indexOf(ss[-mw[51]][ss[mw[3]]]), ss[mw[48]] !== -mw[0])
-                     if (ss[mw[53]] < mw[2]) ss[mw[53]] = ss[mw[48]];
-                     else {
-                       Fw(ss[mw[53]] += ss[mw[48]] * mw[29], ss[mw[52]] |= ss[mw[53]] << ss[mw[20]], ss[mw[20]] += (ss[mw[53]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
-                       do {
-                         Fw(ss[mw[50]].push(ss[mw[52]] & mw[11]), ss[mw[52]] >>= mw[10], ss[mw[20]] -= mw[10])
-                       } while (ss[mw[20]] > mw[22]);
- ... (17 more removed lines; see GitHub link above)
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

#### 358. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24936-L24944` → after: `L29858-L30000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R29858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L29858-L30000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L29858-L30000) · [Before (L24936-L24944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24936-L24944)

```diff
-               function us(...ss) {
-                 return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = Gs(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-               }
-               ss[mw[12]] = mw[2],
-                 function(...ss) {
-                   function Gs(...ss) {
-                     for (Fw(ss[mw[12]] = mw[0], ss[mw[0]] = [], ss[mw[56]] = mw[2], ss[mw[4]] = ss[mw[2]].length, ss[mw[50]] = mw[17], ss[mw[57]] = mw[17]); ss[mw[56]] < ss[mw[4]];) Fw(ss[mw[50]] = ss[mw[2]].charCodeAt(ss[mw[56]]++), ss[mw[50]] >= mw[63] && ss[mw[50]] <= mw[108]  … [truncated]
-                     return ss[mw[0]]
-                   }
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

#### 359. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24946-L24949` → after: `L30002-L30059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30002-L30059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30002-L30059) · [Before (L24946-L24949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24946-L24949)

```diff
-                   function us(...ws) {
-                     for (Fw(ws[mw[12]] = mw[0], ws[-mw[59]] = ws[mw[2]].length, ws[mw[36]] = -mw[0], ws[mw[60]] = mw[17], ws[mw[9]] = ""); ++ws[mw[36]] < ws[-mw[59]];) ws[mw[60]] = ws[mw[2]][ws[mw[36]]], ws[mw[60]] > mw[110] && Fw(ws[mw[60]] -= mw[61], ws[mw[9]] += ss[mw[62]](ws[ … [truncated]
-                     return ws[mw[9]]
-                   }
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

#### 360. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24951-L24964` → after: `L30061-L30065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30061-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30061-L30065) · [Before (L24951-L24964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24951-L24964)

```diff
-                   function ns(...ss) {
-                     if (ss[mw[12]] = mw[0], ss[mw[2]] >= mw[63] && ss[mw[2]] <= mw[109]) {
-                       function ws(...ss) {
-                         for (Fw(ss[mw[12]] = mw[0], ss[mw[14]] = 'x5JwBM~0e_$[WOzC}3ks+)7i{=RDNtd2`vcpmV9&u@a<;LKfhPQo"6ETjy!?*1U4bq,S%(HX8G:^IA|Z.]l/r#gFY>n', ss[mw[36]] = "" + (ss[mw[2]] || ""), ss[mw[25]] = ss[mw[36]].length, ss[mw[50]] = [], ss[mw[15]] = mw[2], ss[mw[43]] = m … [truncated]
-                           if (ss[-mw[65]] = ss[mw[14]].indexOf(ss[mw[36]][ss[mw[10]]]), ss[-mw[65]] !== -mw[0])
-                             if (ss[-mw[66]] < mw[2]) ss[-mw[66]] = ss[-mw[65]];
-                             else {
-                               Fw(ss[-mw[66]] += ss[-mw[65]] * mw[29], ss[mw[15]] |= ss[-mw[66]] << ss[mw[43]], ss[mw[43]] += (ss[-mw[66]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
-                               do {
-                                 Fw(ss[mw[50]].push(ss[mw[15]] & mw[11]), ss[mw[15]] >>= mw[10], ss[mw[43]] -= mw[10])
-                               } while (ss[mw[43]] > mw[22]);
-                               ss[-mw[66]] = -mw[0]
-                             } return ss[-mw[66]] > -mw[0] && ss[mw[50]].push((ss[mw[15]] | ss[-mw[66]] << ss[mw[43]]) & mw[11]), rw(ss[mw[50]])
-                       }
+                             function Pu(rr) {
+                               const Wr = Math.ceil(Math.max(0, rr) / 36e5),
+                                 or = Math.floor(Wr / 24);
+                               return or >= 1 ? `${or} day${1===or?"":"s"}` : Wr >= 1 ? `${Wr} hour${1===Wr?"":"s"}` : "less than an hour"
+                             }
```

#### 361. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24966-L24971` → after: `L30067-L30406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30067-L30406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30067-L30406) · [Before (L24966-L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24966-L24971)

```diff
-                       function Gs(...ss) {
-                         return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = ws(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-                       }
-                       throw Error(Gs(118) + Gs(119) + Gs(120) + ss[mw[2]].toString(mw[56]).toUpperCase() + (Gs(121) + Gs(mw[115]) + Gs(mw[55]) + Gs(mw[76])))
-                     }
-                   }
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

#### 362. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24973-L24975` → after: `L30408-L30410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30408-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30408-L30410) · [Before (L24973-L24975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24973-L24975)

```diff
-                   function cs(...ws) {
-                     return ws[mw[12]] = mw[36], ss[mw[62]](ws[mw[2]] >> ws[mw[0]] & mw[19] | mw[67])
-                   }
+                             function ST(rr, Wr) {
+                               return Wr.playerHasRank("developer") ? ["bloxd", "playerSchematic", rr.gameCategory] : ["playerSchematic", rr.gameCategory]
+                             }
```

#### 363. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24977-L24979` → after: `L30412-L30417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30412-L30417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30412-L30417) · [Before (L24977-L24979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24977-L24979)

```diff
-                   function Es(...ws) {
-                     return ws[mw[12]] = mw[0], (4294967168 & ws[mw[2]]) == mw[2] ? ss[mw[62]](ws[mw[2]]) : (ws[-mw[39]] = "", (4294965248 & ws[mw[2]]) == mw[2] ? ws[-mw[39]] = ss[mw[62]](ws[mw[2]] >> mw[20] & mw[68] | mw[57]) : (4294901760 & ws[mw[2]]) == mw[2] ? Fw(ns(ws[mw[2]]) … [truncated]
-                   }
+                             function ET(rr, Wr) {
+                               return null === Wr ? {
+                                 ranks: null,
+                                 ranksByPlatform: {}
+                               } : rm(["bloxd", (0, Ju.h)(rr)], Wr)
+                             }
```

#### 364. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24981-L24984` → after: `L30419-L30428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30419-L30428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30419-L30428) · [Before (L24981-L24984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24981-L24984)

```diff
-                   function Ks(...ss) {
-                     for (Fw(ss[mw[12]] = mw[0], ss[mw[14]] = Gs(ss[mw[2]]), ss[mw[36]] = ss[mw[14]].length, ss[mw[25]] = -mw[0], ss[-mw[71]] = mw[17], ss[mw[7]] = ""); ++ss[mw[25]] < ss[mw[36]];) Fw(ss[-mw[71]] = ss[mw[14]][ss[mw[25]]], ss[mw[7]] += Es(ss[-mw[71]]));
-                     return ss[mw[7]]
-                   }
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

#### 365. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24986-L24998` → after: `L30430-L30447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30430-L30447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30430-L30447) · [Before (L24986-L24998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L24986-L24998)

```diff
-                   function bs(...ws) {
-                     function Gs(...ss) {
-                       for (Fw(ss[mw[12]] = mw[0], ss[mw[73]] = '=/Py1wBef<5*tI`dLNGv9@_D2:4Q,|bj%gz!T)(p>cZ8xW&SmhFHkuE+M0on#s};UC3Y[OA~l.{6qX7VJiK$?]rR^a"', ss[mw[1]] = "" + (ss[mw[2]] || ""), ss[mw[4]] = ss[mw[1]].length, ss[mw[50]] = [], ss[mw[10]] = mw[2], ss[-mw[75]] = mw[2] … [truncated]
-                         if (ss[mw[27]] = ss[mw[73]].indexOf(ss[mw[1]][ss[-mw[72]]]), ss[mw[27]] !== -mw[0])
-                           if (ss[-mw[74]] < mw[2]) ss[-mw[74]] = ss[mw[27]];
-                           else {
-                             Fw(ss[-mw[74]] += ss[mw[27]] * mw[29], ss[mw[10]] |= ss[-mw[74]] << ss[-mw[75]], ss[-mw[75]] += (ss[-mw[74]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
-                             do {
-                               Fw(ss[mw[50]].push(ss[mw[10]] & mw[11]), ss[mw[10]] >>= mw[10], ss[-mw[75]] -= mw[10])
-                             } while (ss[-mw[75]] > mw[22]);
-                             ss[-mw[74]] = -mw[0]
-                           } return ss[-mw[74]] > -mw[0] && ss[mw[50]].push((ss[mw[10]] | ss[-mw[74]] << ss[-mw[75]]) & mw[11]), rw(ss[mw[50]])
-                     }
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

#### 366. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25000-L25015` → after: `L30449-L30466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30449-L30466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30449-L30466) · [Before (L25000-L25015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25000-L25015)

```diff
-                     function us(...ss) {
-                       return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = Gs(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-                     }
-                     if (ws[mw[12]] = mw[2], ss[mw[1]] >= ss[mw[4]]) {
-                       function ns(...ss) {
-                         for (Fw(ss[mw[12]] = mw[0], ss[mw[0]] = '{x<w][IGbz"c>n2HC}jSUD=e@s%ov.|7L,i_3W`a6FpyYB;MuNm0tV)q#(Q:9ZE~gP8*&J/fTl?5R^XKAdh1krO+$4!', ss[mw[1]] = "" + (ss[mw[2]] || ""), ss[mw[77]] = ss[mw[1]].length, ss[-mw[19]] = [], ss[mw[18]] = mw[2], ss[-mw[76]] = mw … [truncated]
-                           if (ss[-mw[78]] = ss[mw[0]].indexOf(ss[mw[1]][ss[mw[10]]]), ss[-mw[78]] !== -mw[0])
-                             if (ss[mw[53]] < mw[2]) ss[mw[53]] = ss[-mw[78]];
-                             else {
-                               Fw(ss[mw[53]] += ss[-mw[78]] * mw[29], ss[mw[18]] |= ss[mw[53]] << ss[-mw[76]], ss[-mw[76]] += (ss[mw[53]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
-                               do {
-                                 Fw(ss[-mw[19]].push(ss[mw[18]] & mw[11]), ss[mw[18]] >>= mw[10], ss[-mw[76]] -= mw[10])
-                               } while (ss[-mw[76]] > mw[22]);
-                               ss[mw[53]] = -mw[0]
-                             } return ss[mw[53]] > -mw[0] && ss[-mw[19]].push((ss[mw[18]] | ss[mw[53]] << ss[-mw[76]]) & mw[11]), rw(ss[-mw[19]])
-                       }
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

#### 367. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25017-L25038` → after: `L30468-L30545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30468-L30545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30468-L30545) · [Before (L25017-L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25017-L25038)

```diff
-                       function cs(...ss) {
-                         return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = ns(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-                       }
-                       throw Error(cs(mw[75]))
-                     }
-                     if (Fw(ws[mw[1]] = ss[mw[10]][ss[mw[1]]] & mw[11], ss[mw[1]]++), (ws[mw[1]] & mw[57]) == mw[67]) return ws[mw[1]] & mw[19];
-                     throw Error(us(126))
-                   }
- 
-                   function os(...Gs) {
-                     function us(...ss) {
-                       for (Fw(ss[mw[12]] = mw[0], ss[mw[80]] = 'VfM.ew9X}*EFJYZ[Bt6)xW$C2Rc(l^h3aI|O<#pnPTgLrQA{Nd0"oG&HbKq4UikDmv%~j!;s5`z/uy=@_?+>,87]1:S', ss[mw[1]] = "" + (ss[mw[2]] || ""), ss[mw[25]] = ss[mw[1]].length, ss[mw[82]] = [], ss[mw[7]] = mw[2], ss[mw[43]] = mw[2], … [truncated]
-                         if (ss[-mw[81]] = ss[mw[80]].indexOf(ss[mw[1]][ss[mw[79]]]), ss[-mw[81]] !== -mw[0])
-                           if (ss[mw[22]] < mw[2]) ss[mw[22]] = ss[-mw[81]];
-                           else {
-                             Fw(ss[mw[22]] += ss[-mw[81]] * mw[29], ss[mw[7]] |= ss[mw[22]] << ss[mw[43]], ss[mw[43]] += (ss[mw[22]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
- ... (6 more removed lines; see GitHub link above)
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

#### 368. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25040-L25055` → after: `L30547-L30573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30547-L30573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30547-L30573) · [Before (L25040-L25055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25040-L25055)

```diff
-                     function cs(...ss) {
-                       return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = us(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-                     }
-                     if (Gs[mw[12]] = mw[2], Fw(Gs[mw[14]] = mw[17], Gs[mw[83]] = mw[17], Gs[-mw[90]] = mw[17], Gs[mw[4]] = mw[17], Gs[mw[59]] = mw[17]), ss[mw[1]] > ss[mw[4]]) {
-                       function Es(...ss) {
-                         for (Fw(ss[mw[12]] = mw[0], ss[mw[14]] = ',gQeZf#Ohv+kwCaK3|LlB>J%Hy)!.rFRoT4tz0~"Aq5YcD[<^:MW6IP98Epm_VNU`dXj}n*&Gxi1@]Ss;$2(b=u7?/{', ss[-mw[84]] = "" + (ss[mw[2]] || ""), ss[mw[85]] = ss[-mw[84]].length, ss[mw[9]] = [], ss[mw[7]] = mw[2], ss[mw[20]] = m … [truncated]
-                           if (ss[-mw[18]] = ss[mw[14]].indexOf(ss[-mw[84]][ss[mw[3]]]), ss[-mw[18]] !== -mw[0])
-                             if (ss[mw[86]] < mw[2]) ss[mw[86]] = ss[-mw[18]];
-                             else {
-                               Fw(ss[mw[86]] += ss[-mw[18]] * mw[29], ss[mw[7]] |= ss[mw[86]] << ss[mw[20]], ss[mw[20]] += (ss[mw[86]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
-                               do {
-                                 Fw(ss[mw[9]].push(ss[mw[7]] & mw[11]), ss[mw[7]] >>= mw[10], ss[mw[20]] -= mw[10])
-                               } while (ss[mw[20]] > mw[22]);
-                               ss[mw[86]] = -mw[0]
-                             } return ss[mw[86]] > -mw[0] && ss[mw[9]].push((ss[mw[7]] | ss[mw[86]] << ss[mw[20]]) & mw[11]), rw(ss[mw[9]])
-                       }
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

#### 369. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25057-L25082` → after: `L30575-L30595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30575-L30595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30575-L30595) · [Before (L25057-L25082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25057-L25082)

```diff
-                       function Ks(...ss) {
-                         return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = Es(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-                       }
-                       throw Error(Ks(mw[87]))
-                     }
-                     if (ss[mw[1]] == ss[mw[4]]) return mw[88];
-                     if (Fw(Gs[mw[14]] = ss[mw[10]][ss[mw[1]]] & mw[11], ss[mw[1]]++), (Gs[mw[14]] & mw[67]) == mw[2]) return Gs[mw[14]];
-                     if ((Gs[mw[14]] & mw[89]) == mw[57]) {
-                       if (Fw(Gs[mw[83]] = bs(), Gs[mw[59]] = (Gs[mw[14]] & mw[68]) << mw[20] | Gs[mw[83]]), Gs[mw[59]] >= mw[67]) return Gs[mw[59]];
-                       throw Error(ws(mw[67]))
-                     }
-                     if ((Gs[mw[14]] & mw[39]) == mw[89]) {
-                       if (Fw(Gs[mw[83]] = bs(), Gs[-mw[90]] = bs(), Gs[mw[59]] = (Gs[mw[14]] & mw[69]) << mw[23] | Gs[mw[83]] << mw[20] | Gs[-mw[90]]), Gs[mw[59]] >= 2048) return ns(Gs[mw[59]]), Gs[mw[59]];
-                       {
-                         function os(...ss) {
-                           for (Fw(ss[mw[12]] = mw[0], ss[mw[92]] = '+!w}`&sR)?#k1.8tOn]0i(vT;L@AHBF/dEIGM3ChcSpXfr7Jg*WQqxZ$~j=u^<Db"o6VyNeK:a5YP94%m2[lUz_>{,|', ss[-mw[91]] = "" + (ss[mw[2]] || ""), ss[mw[25]] = ss[-mw[91]].length, ss[mw[22]] = [], ss[-mw[93]] = mw[2], ss[mw[94] … [truncated]
- ... (10 more removed lines; see GitHub link above)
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

#### 370. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25084-L25092` → after: `L30597-L30745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30597-L30745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30597-L30745) · [Before (L25084-L25092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25084-L25092)

```diff
-                         function Zs(...ss) {
-                           return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = os(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-                         }
-                         throw Error(Zs(129))
-                       }
-                     }
-                     if ((Gs[mw[14]] & mw[8]) == mw[39] && (Fw(Gs[mw[83]] = bs(), Gs[-mw[90]] = bs(), Gs[mw[4]] = bs(), Gs[mw[59]] = (Gs[mw[14]] & mw[22]) << mw[70] | Gs[mw[83]] << mw[23] | Gs[-mw[90]] << mw[20] | Gs[mw[4]]), Gs[mw[59]] >= mw[61] && Gs[mw[59]] <= 1114111)) return  … [truncated]
-                     throw Error(cs(130))
-                   }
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

#### 371. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25094-L25140` → after: `L30747-L30933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30747-L30933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30747-L30933) · [Before (L25094-L25140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25094-L25140)

```diff
-                   function Zs(...ws) {
-                     for (Fw(ws[mw[12]] = mw[0], ss[mw[10]] = Gs(ws[mw[2]]), ss[mw[4]] = ss[mw[10]].length, ss[mw[1]] = mw[2], ws[mw[0]] = [], ws[mw[1]] = mw[17]);
-                       (ws[mw[1]] = os()) !== mw[88];) ws[mw[0]].push(ws[mw[1]]);
-                     return us(ws[mw[0]])
-                   }
-                   Fw(ss[mw[12]] = mw[0], ss[mw[62]] = String.fromCharCode), Fw(ss[mw[10]] = mw[17], ss[mw[4]] = mw[17], ss[mw[1]] = mw[17]), Fw(ss[mw[2]].version = ws(mw[86]), ss[mw[2]].encode = Ks, ss[mw[2]].decode = Zs)
-                 }(typeof exports === us(132) + us(133) ? this.utf8 = {} : exports)
-             }(), parseInt(Gs[ws(134)](ss[mw[2]] * mw[10], ss[mw[2]] * mw[10] + mw[10]), mw[56])
-           }))
-         };
-       Fw(Kw = (...Gs) => (Gs[mw[12]] = mw[0], ss(mw[62]) + "G" in yw && (module.exports = async (ws = () => {
-         throw new Error(ss(136))
-       }) => {
-         function Gs(...ss) {
-           for (Fw(ss[mw[12]] = mw[0], ss[mw[0]] = 'WADPOqHNJbLmkjYnfTdXFhriVgUBsIaoMGeKct/@6w`3vCE=.pZl(~%]>{!R<S^}7z4|;_"#x+2089$1*5uy&[),:?Q', ss[mw[1]] = "" + (ss[mw[2]] || ""), ss[mw[4]] = ss[mw[1]].length, ss[-mw[96]] = [], ss[mw[15]] = mw[2], ss[mw[43]] = mw[2], ss[mw[53]]  … [truncated]
-             if (ss[mw[27]] = ss[mw[0]].indexOf(ss[mw[1]][ss[mw[95]]]), ss[mw[27]] !== -mw[0])
- ... (31 more removed lines; see GitHub link above)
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

#### 372. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25142-L25166` → after: `L30935-L30972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30935-L30972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30935-L30972) · [Before (L25142-L25166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25142-L25166)

```diff
-           function ns(...ss) {
-             return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = us(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-           }
-           return Gs === await ws() ? ns(140) + "l)" : ""
-         })(), mw[97]
-       }), Gs[mw[2]] >= ws), jw = (...ws) => {
-         function Gs(...ss) {
-           return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = function(...ss) {
-             for (Fw(ss[mw[12]] = mw[0], ss[mw[0]] = 'A@ERn{5wBfiHhOgG;9KLI8Ze%JqPCMQFS`d[XkN~2U]ruso.mT?pt^Y*WDxb7|Val0&yc=:1>!<#(/zv)6,+$_4}3"j', ss[mw[1]] = "" + (ss[mw[2]] || ""), ss[mw[25]] = ss[mw[1]].length, ss[mw[9]] = [], ss[mw[71]] = mw[2], ss[mw[43]] = mw[2], ss[mw[22]] … [truncated]
-               if (ss[mw[48]] = ss[mw[0]].indexOf(ss[mw[1]][ss[mw[10]]]), ss[mw[48]] !== -mw[0])
-                 if (ss[mw[22]] < mw[2]) ss[mw[22]] = ss[mw[48]];
-                 else {
-                   Fw(ss[mw[22]] += ss[mw[48]] * mw[29], ss[mw[71]] |= ss[mw[22]] << ss[mw[43]], ss[mw[43]] += (ss[mw[22]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
-                   do {
-                     Fw(ss[mw[9]].push(ss[mw[71]] & mw[11]), ss[mw[71]] >>= mw[10], ss[mw[43]] -= mw[10])
-                   } while (ss[mw[43]] > mw[22]);
- ... (9 more removed lines; see GitHub link above)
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

#### 373. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25168-L25170` → after: `L30974-L31004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R30974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L30974-L31004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L30974-L31004) · [Before (L25168-L25170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25168-L25170)

```diff
-             function us(...ss) {
-               return ss[mw[12]] = mw[36], bs(Ks(Us(ss[mw[2]]), Us(ss[mw[0]])))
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

#### 374. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25172-L25174` → after: `L31006-L31008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31006-L31008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31006-L31008) · [Before (L25172-L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25172-L25174)

```diff
-             function ns(...ss) {
-               return ss[mw[12]] = mw[36], os(Ks(Us(ss[mw[2]]), Us(ss[mw[0]])))
-             }
+                             function Er(rr, Wr) {
+                               return nr[Wr](rr)
+                             }
```

#### 375. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25176-L25178` → after: `L31010-L31014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31010-L31014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31010-L31014) · [Before (L25176-L25178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25176-L25178)

```diff
-             function cs(...ss) {
-               return ss[mw[12]] = mw[4], Zs(Ks(Us(ss[mw[2]]), Us(ss[mw[0]])), ss[mw[36]])
-             }
+                             function Br(rr) {
+                               var Wr;
+                               const or = new Set(null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.split(",")) && void 0 !== Wr ? Wr : []);
+                               return Sr.filter((rr => or.has(rr)))
+                             }
```

#### 376. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25180-L25182` → after: `L31016-L31018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31016-L31018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31016-L31018) · [Before (L25180-L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25180-L25182)

```diff
-             function Es(...ss) {
-               return ss[mw[12]] = mw[0], xs(rs(Ps(ss[mw[2]]), ss[mw[2]].length * mw[10]))
-             }
+                             function Nr(rr) {
+                               return 0 === rr.length ? null : rr.join(",")
+                             }
```

#### 377. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25184-L25190` → after: `L31020-L31797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31020-L31797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31020-L31797) · [Before (L25184-L25190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25184-L25190)

```diff
-             function Ks(...ws) {
-               Fw(ws[mw[12]] = mw[36], ws[mw[36]] = Ps(ws[mw[2]])), ws[mw[36]].length > mw[56] && (ws[mw[36]] = rs(ws[mw[36]], ws[mw[2]].length * mw[10]));
-               var Gs = Array(mw[56]),
-                 us = Array(mw[56]);
-               for (ws[mw[4]] = mw[2]; ws[mw[4]] < mw[56]; ws[mw[4]]++) Fw(Gs[ws[mw[4]]] = 909522486 ^ ws[mw[36]][ws[mw[4]]], us[ws[mw[4]]] = 1549556828 ^ ws[mw[36]][ws[mw[4]]]);
-               return ws[-mw[77]] = rs(Gs.concat(Ps(ws[mw[0]])), mw[99] + ws[mw[0]].length * mw[10]), xs(rs(us.concat(ws[-mw[77]]), Dw(ss(150), mw[99], mw[100])))
-             }
+                             function Ur(rr, Wr) {
+                               let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                               return rr.filter((rr => (null === or || function(rr, Wr) {
+                                 const or = Math.floor(rr.inGameDurationMs / 6e4);
+                                 if (Wr.orLonger) return or >= Wr.minute;
+                                 const mr = Wr.minute < pr ? Wr.minute : Math.max(Wr.minute - Kr, pr);
+                                 return or <= Wr.minute && or >= mr
+                               }(rr, or)) && Wr.every((Wr => nr[Wr](rr)))))
+                             }
+ 
+                             function zr(rr, Wr, or) {
+                               return null === or || Wr.some((rr => rr.recordingId === or)) ? Wr : rr.filter((rr => rr.recordingId === or || Wr.includes(rr)))
+                             }
+                             const Dr = {
+                                 replay: "replay",
+                                 filters: "filters",
+ ... (762 more added lines; see GitHub link above)
```

#### 378. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25192-L25204` → after: `L31799-L31802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31799-L31802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31799-L31802) · [Before (L25192-L25204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25192-L25204)

```diff
-             function bs(...Gs) {
-               function us(...ss) {
-                 for (Fw(ss[mw[12]] = mw[0], ss[mw[0]] = 'VrbpUQY8Ede2?]HquvX%+w~x);I`BFN,4goSM96t@{$i*GC_yLTAlf<kO^z=0JPm(acDRZ3}hjnW&K|:![/5>17#."s', ss[mw[36]] = "" + (ss[mw[2]] || ""), ss[mw[4]] = ss[mw[36]].length, ss[mw[9]] = [], ss[mw[7]] = mw[2], ss[mw[20]] = mw[2], ss[-mw … [truncated]
-                   if (ss[mw[101]] = ss[mw[0]].indexOf(ss[mw[36]][ss[mw[10]]]), ss[mw[101]] !== -mw[0])
-                     if (ss[-mw[102]] < mw[2]) ss[-mw[102]] = ss[mw[101]];
-                     else {
-                       Fw(ss[-mw[102]] += ss[mw[101]] * mw[29], ss[mw[7]] |= ss[-mw[102]] << ss[mw[20]], ss[mw[20]] += (ss[-mw[102]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
-                       do {
-                         Fw(ss[mw[9]].push(ss[mw[7]] & mw[11]), ss[mw[7]] >>= mw[10], ss[mw[20]] -= mw[10])
-                       } while (ss[mw[20]] > mw[22]);
-                       ss[-mw[102]] = -mw[0]
-                     } return ss[-mw[102]] > -mw[0] && ss[mw[9]].push((ss[mw[7]] | ss[-mw[102]] << ss[mw[20]]) & mw[11]), rw(ss[mw[9]])
-               }
+                             function Vr(rr) {
+                               return rr.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+                             }
+                             const Zr = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${mr.source}`, "g");
```

#### 379. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25206-L25217` → after: `L31804-L31806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31804-L31806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31804-L31806) · [Before (L25206-L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25206-L25217)

```diff
-               function ns(...ss) {
-                 return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = us(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-               }
-               Gs[mw[12]] = mw[0];
-               try {
-                 ws[mw[1]]
-               } catch (cs) {
-                 ws[mw[1]] = mw[2]
-               }
-               for (Fw(Gs[mw[14]] = ws[mw[1]] ? ss(151) + ns(152) + ns(153) : ns(154) + ns(mw[73]) + ns(mw[37]), Gs[mw[36]] = "", Gs[mw[103]] = mw[17]), Gs[mw[9]] = mw[2]; Gs[mw[9]] < Gs[mw[2]].length; Gs[mw[9]]++) Fw(Gs[mw[103]] = Gs[mw[2]].charCodeAt(Gs[mw[9]]), Gs[mw[36]] += Gs … [truncated]
-               return Gs[mw[36]]
-             }
+                             function dr(rr, Wr) {
+                               return 2 === rr.length ? Wr.replace(/^ (.*) $/, "$1") : Wr
+                             }
```

#### 380. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25219-L25231` → after: `L31808-L31810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31808-L31810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31808-L31810) · [Before (L25219-L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25219-L25231)

```diff
-             function os(...ss) {
-               function Gs(...ss) {
-                 for (Fw(ss[mw[12]] = mw[0], ss[mw[14]] = '2,[<9u4|T_Us^Kp(8hExMetr0:3vonFH)IN1`i7cbq#6ZDQ%*ja{5g?"Ww=dYfCB]S!kyXA>~PLm@$Jl/VG}R+;Oz&.', ss[mw[42]] = "" + (ss[mw[2]] || ""), ss[mw[4]] = ss[mw[42]].length, ss[mw[50]] = [], ss[mw[7]] = mw[2], ss[-mw[104]] = mw[2], ss … [truncated]
-                   if (ss[mw[27]] = ss[mw[14]].indexOf(ss[mw[42]][ss[-mw[62]]]), ss[mw[27]] !== -mw[0])
-                     if (ss[mw[53]] < mw[2]) ss[mw[53]] = ss[mw[27]];
-                     else {
-                       Fw(ss[mw[53]] += ss[mw[27]] * mw[29], ss[mw[7]] |= ss[mw[53]] << ss[-mw[104]], ss[-mw[104]] += (ss[mw[53]] & mw[32]) > mw[33] ? mw[34] : mw[35]);
-                       do {
-                         Fw(ss[mw[50]].push(ss[mw[7]] & mw[11]), ss[mw[7]] >>= mw[10], ss[-mw[104]] -= mw[10])
-                       } while (ss[-mw[104]] > mw[22]);
-                       ss[mw[53]] = -mw[0]
-                     } return ss[mw[53]] > -mw[0] && ss[mw[50]].push((ss[mw[7]] | ss[mw[53]] << ss[-mw[104]]) & mw[11]), rw(ss[mw[50]])
-               }
+                             function Rr(rr) {
+                               return "" === rr.trim()
+                             }
```

#### 381. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25233-L25245` → after: `L31812-L31843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31812-L31843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31812-L31843) · [Before (L25233-L25245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25233-L25245)

```diff
-               function us(...ss) {
-                 return ss[mw[12]] = mw[0], typeof lw[ss[mw[2]]] === mw[16] ? lw[ss[mw[2]]] = Gs(Cw[ss[mw[2]]]) : lw[ss[mw[2]]]
-               }
-               ss[mw[12]] = mw[0];
-               try {
-                 ws[mw[25]]
-               } catch (cs) {
-                 ws[mw[25]] = ""
-               }
-               for (Fw(ss[-mw[105]] = us(157) + us(158) + us(159) + us(160) + us(mw[117]) + us(mw[42]), ss[mw[1]] = "", ss[mw[4]] = ss[mw[2]].length), ss[mw[50]] = mw[2]; ss[mw[50]] < ss[mw[4]]; ss[mw[50]] += mw[4])
-                 for (ss[mw[106]] = ss[mw[2]].charCodeAt(ss[mw[50]]) << mw[56] | (ss[mw[50]] + mw[0] < ss[mw[4]] ? ss[mw[2]].charCodeAt(ss[mw[50]] + mw[0]) << mw[10] : mw[2]) | (ss[mw[50]] + mw[36] < ss[mw[4]] ? ss[mw[2]].charCodeAt(ss[mw[50]] + mw[36]) : mw[2]), ss[mw[43]] = mw[2 … [truncated]
-               return ss[mw[1]]
-             }
+                             function gr(rr) {
+                               const Wr = [];
+                               for (const or of rr.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Wr.length > 0 && Wr[Wr.length - 1].endsWith("\\") ? Wr[Wr.length - 1] += `|${or}` : Wr.push(or);
+                               return Wr.map((rr => rr.trim().replaceAll("\\|", "|")))
+                             }
+                             const Xr = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;
+ 
+                             function nr(rr) {
+                               const Wr = [],
+                                 or = [{
+                                   indent: -1,
+                                   items: Wr
+                                 }];
+                               let mr = null;
+                               for (const xr of rr) {
+                                 const rr = xr.match(Xr);
+ ... (16 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25247-L25257` → after: `L31845-L31922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31845-L31922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31845-L31922) · [Before (L25247-L25257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25247-L25257)

```diff
-             function Zs(...ss) {
-               var ws, Gs, us, ns;
-               for (Fw(ss[mw[12]] = mw[36], ss[-mw[18]] = ss[mw[0]].length, ss[mw[4]] = Array()), ss[mw[9]] = Array(Math.ceil(ss[mw[2]].length / mw[36])), ws = mw[2]; ws < ss[mw[9]].length; ws++) ss[mw[9]][ws] = ss[mw[2]].charCodeAt(ws * mw[36]) << mw[10] | ss[mw[2]].charCodeAt(ws … [truncated]
-               for (; ss[mw[9]].length > mw[2];) {
-                 for (Fw(ns = Array(), us = mw[2]), ws = mw[2]; ws < ss[mw[9]].length; ws++) Fw(us = (us << mw[56]) + ss[mw[9]][ws], Gs = Math.floor(us / ss[-mw[18]]), us -= Gs * ss[-mw[18]]), (ns.length > mw[2] || Gs > mw[2]) && (ns[ns.length] = Gs);
-                 Fw(ss[mw[4]][ss[mw[4]].length] = us, ss[mw[9]] = ns)
-               }
-               for (ss[mw[7]] = "", ws = ss[mw[4]].length - mw[0]; ws >= mw[2]; ws--) ss[mw[7]] += ss[mw[0]].charAt(ss[mw[4]][ws]);
-               for (ss[mw[15]] = Math.ceil(ss[mw[2]].length * mw[10] / (Math.log(ss[mw[0]].length) / Math.log(mw[36]))), ws = ss[mw[7]].length; ws < ss[mw[15]]; ws++) ss[mw[7]] = ss[mw[0]][mw[2]] + ss[mw[7]];
-               return ss[mw[7]]
-             }
+                             function Sr(rr) {
+                               const Wr = rr.replace(/\r\n/g, "\n").split("\n"),
+                                 or = [];
+                               let mr = 0;
+                               for (; mr < Wr.length;) {
+                                 const rr = Wr[mr];
+                                 if (Rr(rr)) {
+                                   mr++;
+                                   continue
+                                 }
+                                 const xr = rr.match(/^\s*```\s*(\w*)\s*$/);
+                                 if (xr) {
+                                   const rr = [];
+                                   for (mr++; mr < Wr.length && !/^\s*```\s*$/.test(Wr[mr]);) rr.push(Wr[mr]), mr++;
+                                   mr++, or.push({
+                                     kind: "code",
+ ... (62 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25259-L25263` → after: `L31924-L31965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31924-L31965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31924-L31965) · [Before (L25259-L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25259-L25263)

```diff
-             function Us(...ss) {
-               var ws, Gs;
-               for (Fw(ss[mw[12]] = mw[0], ss[mw[14]] = "", ss[mw[107]] = -mw[0]); ++ss[mw[107]] < ss[mw[2]].length;) Fw(ws = ss[mw[2]].charCodeAt(ss[mw[107]]), Gs = ss[mw[107]] + mw[0] < ss[mw[2]].length ? ss[mw[2]].charCodeAt(ss[mw[107]] + mw[0]) : mw[2]), mw[63] <= ws && ws <=  … [truncated]
-               return ss[mw[14]]
-             }
+                             function Er(rr) {
+                               let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+                               const or = Sr(rr);
+                               let mr = "";
+                               const xr = [],
+                                 Vr = [],
+                                 Zr = new Map;
+                               for (const gr of or) {
+                                 if ("heading" === gr.kind) {
+                                   var dr;
+                                   const rr = (null !== (dr = Zr.get(gr.anchor)) && void 0 !== dr ? dr : 0) + 1;
+                                   Zr.set(gr.anchor, rr), rr > 1 && (gr.anchor = `${gr.anchor}-${rr}`)
+                                 }
+                                 if ("heading" === gr.kind && 1 === gr.level && !mr) {
+                                   mr = gr.text;
+                                   continue
+ ... (26 more added lines; see GitHub link above)
```

#### 384. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25265-L25269` → after: `L31967-L31975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31967-L31975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31967-L31975) · [Before (L25265-L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25265-L25269)

```diff
-             function Ps(...ss) {
-               for (Fw(ss[mw[12]] = mw[0], ss[mw[14]] = Array(ss[mw[2]].length >> mw[36])), ss[mw[36]] = mw[2]; ss[mw[36]] < ss[mw[14]].length; ss[mw[36]]++) ss[mw[14]][ss[mw[36]]] = mw[2];
-               for (ss[mw[36]] = mw[2]; ss[mw[36]] < ss[mw[2]].length * mw[10]; ss[mw[36]] += mw[10]) ss[mw[14]][ss[mw[36]] >> mw[7]] |= (ss[mw[2]].charCodeAt(ss[mw[36]] / mw[10]) & mw[11]) << mw[107] - ss[mw[36]] % mw[111];
-               return ss[mw[14]]
-             }
+                             function Br(rr) {
+                               return [{
+                                 heading: null,
+                                 blocks: rr.intro
+                               }, ...rr.sections.map((rr => ({
+                                 heading: rr.heading,
+                                 blocks: rr.blocks
+                               })))]
+                             }
```

#### 385. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25271-L25274` → after: `L31977-L31979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31977-L31979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31977-L31979) · [Before (L25271-L25274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25271-L25274)

```diff
-             function xs(...ss) {
-               for (Fw(ss[mw[12]] = mw[0], ss[mw[107]] = ""), ss[mw[1]] = mw[2]; ss[mw[1]] < ss[mw[2]].length * mw[111]; ss[mw[1]] += mw[10]) ss[mw[107]] += String.fromCharCode(ss[mw[2]][ss[mw[1]] >> mw[7]] >>> mw[107] - ss[mw[1]] % mw[111] & mw[11]);
-               return ss[mw[107]]
-             }
+                             function Nr(rr) {
+                               return rr.flatMap((rr => "code" === rr.kind ? [rr] : "quote" === rr.kind ? Nr(rr.blocks) : []))
+                             }
```

#### 386. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25276-L25278` → after: `L31981-L32012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R31981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L31981-L32012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L31981-L32012) · [Before (L25276-L25278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25276-L25278)

```diff
-             function qs(...ss) {
-               return ss[mw[12]] = mw[36], ss[mw[2]] >>> ss[mw[0]] | ss[mw[2]] << mw[111] - ss[mw[0]]
-             }
+                             function Ur(rr) {
+                               switch (rr.kind) {
+                                 case "heading":
+                                 case "paragraph":
+                                   return rr.text;
+                                 case "code":
+                                   return rr.code;
+                                 case "table":
+                                   return [rr.header, ...rr.rows].map((rr => rr.join(" "))).join(" ");
+                                 case "list": {
+                                   const Wr = rr => rr.map((rr => `${rr.text} ${Wr(rr.children)}`)).join(" ");
+                                   return Wr(rr.items)
+                                 }
+                                 case "quote":
+                                   return rr.blocks.map(Ur).join(" ");
+                                 case "rule":
+ ... (16 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25280-L25282` → after: `L32014-L32016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32014-L32016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32014-L32016) · [Before (L25280-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25280-L25282)

```diff
-             function ks(...ss) {
-               return ss[mw[12]] = mw[36], ss[mw[2]] >>> ss[mw[0]]
-             }
+                             function Vr(rr) {
+                               return rr.slice(mr.length)
+                             }
```

#### 388. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25284-L25286` → after: `L32018-L32020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32018-L32020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32018-L32020) · [Before (L25284-L25286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25284-L25286)

```diff
-             function Qs(...ss) {
-               return ss[mw[12]] = mw[4], ss[mw[2]] & ss[mw[0]] ^ ~ss[mw[2]] & ss[mw[36]]
-             }
+                             function Zr(rr) {
+                               return rr.startsWith(xr("game-server-"))
+                             }
```

#### 389. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25288-L25290` → after: `L32022-L32050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32022-L32050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32022-L32050) · [Before (L25288-L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25288-L25290)

```diff
-             function Ms(...ss) {
-               return ss[mw[12]] = mw[4], ss[mw[2]] & ss[mw[0]] ^ ss[mw[2]] & ss[mw[36]] ^ ss[mw[0]] & ss[mw[36]]
-             }
+                             function dr(rr) {
+                               return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(rr)
+                             }
+                             const Rr = "ipv6_unsupported"
+                           }, 8662: (rr, Wr, or) => {
+                             or.d(Wr, {
+                               c: () => nr,
+                               e: () => xr,
+                               h: () => Sr
+                             });
+                             var mr = or(8664);
+ 
+                             function xr(rr, Wr) {
+                               return rr && Wr === mr.q.DEFAULT
+                             }
+                             const Vr = 150,
+ ... (13 more added lines; see GitHub link above)
```

#### 390. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25292-L25294` → after: `L32052-L32081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32052-L32081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32052-L32081) · [Before (L25292-L25294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25292-L25294)

```diff
-             function ls(...ss) {
-               return ss[mw[12]] = mw[0], qs(ss[mw[2]], mw[36]) ^ qs(ss[mw[2]], mw[34]) ^ qs(ss[mw[2]], 22)
-             }
+                             function Sr(rr, Wr, or, mr) {
+                               let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+                               rr.rW = Wr ? Math.min(rr.rW + Zr / Vr * xr, Zr) : 0, 0 === or ? rr.WW = 0 : mr ? rr.WW = xr : rr.WW += xr;
+                               const nr = Math.min(rr.WW, Vr) / Vr,
+                                 Sr = (dr + nr * Rr) * or;
+                               return rr.yVelocity *= Math.pow(gr, xr), Math.abs(rr.yVelocity) < Xr && (rr.yVelocity = 0), Sr
+                             }
+                           }, 7081: (rr, Wr, or) => {
+                             function mr(rr) {
+                               return {
+                                 notAfter: rr
+                               }
+                             }
+                             or.d(Wr, {
+                               e: () => Rr,
+                               g: () => gr,
+ ... (14 more added lines; see GitHub link above)
```

#### 391. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25296-L25298` → after: `L32083-L32085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32083-L32085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32083-L32085) · [Before (L25296-L25298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25296-L25298)

```diff
-             function Cs(...ss) {
-               return ss[mw[12]] = mw[0], qs(ss[mw[2]], mw[20]) ^ qs(ss[mw[2]], mw[84]) ^ qs(ss[mw[2]], mw[96])
-             }
+                             function dr(rr) {
+                               return Wr => !rr.test(Wr.input.slice(0, Wr.index))
+                             }
```

#### 392. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25300-L25302` → after: `L32087-L32089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32087-L32089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32087-L32089) · [Before (L25300-L25302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25300-L25302)

```diff
-             function ms(...ss) {
-               return ss[mw[12]] = mw[0], qs(ss[mw[2]], mw[22]) ^ qs(ss[mw[2]], mw[70]) ^ ks(ss[mw[2]], mw[4])
-             }
+                             function Rr(rr, Wr) {
+                               return rr.index > 0 && new RegExp(`[${Wr}]`).test(rr.input[rr.index - 1])
+                             }
```

#### 393. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25304-L25306` → after: `L32091-L32123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32091-L32123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32091-L32123) · [Before (L25304-L25306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25304-L25306)

```diff
-             function gs(...ss) {
-               return ss[mw[12]] = mw[0], qs(ss[mw[2]], mw[71]) ^ qs(ss[mw[2]], mw[104]) ^ ks(ss[mw[2]], mw[6])
-             }
+                             function gr(rr, Wr, or) {
+                               return function(rr) {
+                                 return void 0 !== rr && "function" !== typeof rr
+                               }(or) ? function(rr, Wr, or) {
+                                 const mr = Wr.flags.replace(/[gy]/g, ""),
+                                   xr = new RegExp(`[^${or}](?:${Wr.source})`, `${mr}g`),
+                                   Vr = [],
+                                   Zr = or => {
+                                     const mr = or.index + or[0].length;
+                                     return ("" === or[0] ? Sr(rr, Wr, mr) : mr) - 1
+                                   },
+                                   dr = new RegExp(`(?:${Wr.source})`, `${mr}y`).exec(rr);
+                                 if (dr) {
+                                   if (Vr.push(dr), !Wr.global) return Vr;
+                                   xr.lastIndex = Zr(dr)
+                                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25308-L25315` → after: `L32125-L32130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32125-L32130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32125-L32130) · [Before (L25308-L25315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25308-L25315)

```diff
-             function rs(...ss) {
-               var Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us, Ps, xs;
-               for (Fw(ss[mw[12]] = mw[36], ss[-mw[91]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ss[mw[4]] = new Array(mw[112])), Fw(ss[mw[2]][ss[mw[0]] >> mw[7]] |= mw[67] << mw[107] - ss[mw[0]] % mw[111], ss[m … [truncated]
-                 for (Fw(Gs = ss[-mw[91]][mw[2]], us = ss[-mw[91]][mw[0]], ns = ss[-mw[91]][mw[36]], cs = ss[-mw[91]][mw[4]], Es = ss[-mw[91]][mw[9]], Ks = ss[-mw[91]][mw[7]], bs = ss[-mw[91]][mw[20]], os = ss[-mw[91]][mw[22]]), Us = mw[2]; Us < mw[112]; Us++) Fw(Us < mw[56] ? ss[ … [truncated]
-                 Fw(ss[-mw[91]][mw[2]] = Ds(Gs, ss[-mw[91]][mw[2]]), ss[-mw[91]][mw[0]] = Ds(us, ss[-mw[91]][mw[0]]), ss[-mw[91]][mw[36]] = Ds(ns, ss[-mw[91]][mw[36]]), ss[-mw[91]][mw[4]] = Ds(cs, ss[-mw[91]][mw[4]]), ss[-mw[91]][mw[9]] = Ds(Es, ss[-mw[91]][mw[9]]), ss[-mw[91]][mw … [truncated]
-               }
-               return ss[-mw[91]]
-             }
+                             function Xr(rr, Wr, or, mr) {
+                               let xr = "",
+                                 Vr = 0;
+                               for (const Zr of gr(rr, Wr, or)) xr += rr.slice(Vr, Zr.index) + mr(Zr), Vr = Zr.index + Zr[0].length;
+                               return xr + rr.slice(Vr)
+                             }
```

#### 395. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25317-L25497` → after: `L32132-L32137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32132-L32137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32132-L32137) · [Before (L25317-L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25317-L25497)

```diff
-             function Ds(...ss) {
-               return Fw(ss[mw[12]] = mw[36], ss[mw[14]] = (ss[mw[2]] & mw[110]) + (ss[mw[0]] & mw[110]), ss[mw[7]] = (ss[mw[2]] >> mw[56]) + (ss[mw[0]] >> mw[56]) + (ss[mw[14]] >> mw[56])), ss[mw[7]] << mw[56] | ss[mw[14]] & mw[110]
-             }
-             return Fw(ws[mw[12]] = mw[2], ws[mw[1]] = mw[2], ws[mw[25]] = ""), ws[mw[36]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800791 … [truncated]
-               hex: Gs,
-               b64: ns,
-               any: cs,
-               hex_hmac: us,
-               b64_hmac: ns,
-               any_hmac: cs
-             }
-           }(), console.log(ws[mw[25]]))
-         }();
-         const us = crypto[ss(163) + ss(164) + Gs(165)](new Uint8Array(Zw)),
-           cs = Jw[mw[50]][Gs(mw[60]) + Gs(mw[49])](ws[mw[0]], {
-             [Gs(mw[72])]: mw[0]
- ... (165 more removed lines; see GitHub link above)
+                             function nr(rr, Wr, or) {
+                               const mr = [];
+                               let xr = 0;
+                               for (const Vr of gr(rr, Wr, or)) mr.push(rr.slice(xr, Vr.index)), xr = Vr.index + Vr[0].length;
+                               return [...mr, rr.slice(xr)]
+                             }
```

#### 396. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25499-L25501` → after: `L32139-L32159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32139-L32159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32139-L32159) · [Before (L25499-L25501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25499-L25501)

```diff
-     function Ww(ss) {
-       return cs.oo.from(Uint8Array.from(ss))
-     }
+                             function Sr(rr, Wr, or) {
+                               var mr;
+                               return or + (Wr.unicode && (null !== (mr = rr.codePointAt(or)) && void 0 !== mr ? mr : 0) > 65535 ? 2 : 1)
+                             }
+                           }, 8722: (rr, Wr, or) => {
+                             or.d(Wr, {
+                               b: () => mr,
+                               d: () => Vr,
+                               e: () => xr,
+                               i: () => Zr,
+                               m: () => Rr,
+                               p: () => dr
+                             });
+                             const mr = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+                               xr = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+                               Vr = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+ ... (5 more added lines; see GitHub link above)
```

#### 397. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25503-L25505` → after: `L32161-L32184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32161-L32184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32161-L32184) · [Before (L25503-L25505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25503-L25505)

```diff
-     function Vw(ss) {
-       return Array.from(ss)
-     }
+                             function Rr(rr, Wr) {
+                               return dr(Wr) > dr(rr) ? Wr : rr
+                             }
+                           }, 8738: (rr, Wr, or) => {
+                             or.d(Wr, {
+                               b: () => mr,
+                               c: () => Vr,
+                               d: () => dr,
+                               g: () => gr
+                             });
+                             const mr = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((rr => `Key${rr}`)), ...Array.from({
+                                 length: 10
+                               }, ((rr, Wr) => `Digit${Wr}`)), ...Array.from({
+                                 length: 12
+                               }, ((rr, Wr) => `F${Wr+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown … [truncated]
+                                 length: 10
+ ... (8 more added lines; see GitHub link above)
```

#### 398. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25507-L25737` → after: `L32186-L32189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32186-L32189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32186-L32189) · [Before (L25507-L25737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25507-L25737)

```diff
-     function Lw(ss, ws) {
-       return {
-         [ss]: {
-           x: ws
-         }
-       }
-     }
- 
-     function pw(ss) {
-       if (null === ss || "object" !== typeof ss || Array.isArray(ss)) return ss;
-       const ws = Object.keys(ss);
-       if (1 !== ws.length) return ss;
-       const Gs = ss[ws[0]];
-       return null !== Gs && "object" === typeof Gs && !Array.isArray(Gs) && "x" in Gs ? Gs.x : ss
-     }
- 
- ... (215 more removed lines; see GitHub link above)
+                             function dr(rr) {
+                               return /^Key[A-Z]$/.test(rr) ? "letter" : /^(Digit|Numpad)\d$/.test(rr) ? "digit" : Zr.has(rr) ? "symbol" : null
+                             }
+                             const Rr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 399. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25739-L25842` → after: `L32191-L32286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32191-L32286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32191-L32286) · [Before (L25739-L25842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25739-L25842)

```diff
-     function bG(ss) {
-       var ws;
-       const Gs = {
-           entities: dw(ss.entities, (ss => {
-             const ws = sG(ss, Rw.m, GG),
-               Gs = ws.type ? (0, us.t)(ws.type) : null;
-             return Gs && (ws.type = "Mesh", ws.meshKind = Gs.meshKind, ws.meshOpts = Gs.meshOpts), ws
-           })),
-           items: dw(ss.items, (ss => sG(ss, Rw.o, fw))),
-           camera: {
-             ...ss.camera,
-             charging: null !== (ws = ss.camera.charging) && void 0 !== ws && ws
-           },
-           uiElements: sG(ss.uiElements, Rw.x, ((ss, ws) => "string" === typeof ws ? JSON.parse(ws) : ws)),
-           environment: sG(ss.environment, Rw.t, fw),
-           structuralEvents: ss.structuralEvents.map((ss => {
- ... (88 more removed lines; see GitHub link above)
+                             function gr(rr) {
+                               return 1 << Rr.indexOf(rr)
+                             }
+                           }, 7249: (rr, Wr, or) => {
+                             or.d(Wr, {
+                               b: () => xr,
+                               c: () => mr,
+                               d: () => Vr
+                             });
+                             const mr = "/index/studio/replay-segment-urls",
+                               xr = 20,
+                               Vr = 50
+                           }, 8731: (rr, Wr, or) => {
+                             or.d(Wr, {
+                               b: () => Cr,
+                               e: () => Ar
+ ... (80 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25844-L25948` → after: `L32288-L32457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32288-L32457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32288-L32457) · [Before (L25844-L25948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25844-L25948)

```diff
-           function ws(ss) {
-             if (!ss) return -rG[2];
-             const Gs = ws(ss.left),
-               us = ws(ss.right),
-               ns = Math.abs(Gs - us);
-             if (Gs === 1 / 0 || us === 1 / 0 || ns > rG[2]) return 1 / 0;
-             return Math.max(Gs, us) + rG[2]
-           }
-           window[ss(rG[36]) + ss(89) + ss(90) + "_"] = {
-             buildCharacterMap: function(...ss) {
-               ss[rG[12]] = rG[2];
-               const ws = {};
-               for (let Gs of ss[rG[1]].replace(/[^w]/g, "").toLowerCase()) ws[Gs] = ws[Gs] + rG[2] || rG[2];
-               return ws
-             },
-             isAnagrams: function(...ss) {
- ... (89 more removed lines; see GitHub link above)
+                             function Ar(rr) {
+                               const Wr = new DataView(rr),
+                                 or = rr.byteLength < dr ? 0 : Wr.getUint8(4);
+                               if (or < Zr || or > Vr || Wr.getUint32(0, !0) !== xr) throw new Error(`Not a version ${Zr}-${Vr} replay telemetry chunk`);
+                               const ar = Wr.getFloat64(5, !0),
+                                 Cr = {
+                                   baseEpochMs: ar,
+                                   inputRecorded: or >= 2,
+                                   frames: [],
+                                   states: [],
+                                   events: [],
+                                   actions: [],
+                                   keys: []
+                                 },
+                                 Ar = rr => ar + Wr.getUint32(rr, !0) / lr;
+                               let fr = dr;
+ ... (154 more added lines; see GitHub link above)
```

#### 401. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25950-L25953` → after: `L32459-L32476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32459-L32476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32459-L32476) · [Before (L25950-L25953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25950-L25953)

```diff
-               function Gs(...ss) {
-                 return ss[rG[12]] = rG[2], typeof UG[ss[rG[1]]] === rG[18] ? UG[ss[rG[1]]] = ws(PG[ss[rG[1]]]) : UG[ss[rG[1]]]
-               }
-               ss[rG[12]] = rG[1], Gs(100) + "8" in FG && us();
+                             function Zr(rr) {
+                               const Wr = [],
+                                 or = [];
+                               for (const [xr, Vr] of Object.entries(rr.values))
+                                 for (const [rr, mr] of Object.entries(Vr)) mr > 0 && (Wr.push(Number(xr), Number(rr)), or.push(mr));
+                               const mr = Vr(Wr, or, 2);
+                               return null === mr ? {
+                                 minX: rr.minX,
+                                 maxX: rr.maxX,
+                                 minZ: rr.minZ,
+                                 maxZ: rr.maxZ
+                               } : {
+                                 minX: mr.min[0],
+                                 maxX: mr.max[0],
+                                 minZ: mr.min[1],
+                                 maxZ: mr.max[1]
+ ... (2 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25955-L25977` → after: `L32478-L32492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32478-L32492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32478-L32492) · [Before (L25955-L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25955-L25977)

```diff
-               function us(...ss) {
-                 ss[rG[12]] = rG[1]
-               }
-             }(Gs, ws[rG[31]]), Gs
-         }
-         Es = mG[ss] || (mG[ss] = os())
-       } else {
-         function Zs(ss) {
-           var ws, Gs, us, ns, cs, Es, Ks;
-           for (OG(ws = "" + (ss || ""), Gs = ws.length, us = [], ns = rG[1], cs = rG[1], Es = -rG[2]), Ks = rG[1]; Ks < Gs; Ks++) {
-             var bs = 'FH%uDadV~6YeTBq/RcP=>GLhrAv<$O)3+U^[Z#Ig:zJ&m(|MK8@oE}Q25k4_17b,`fl?{Sxj]iC*N9W.nwy!"X0;tsp'.indexOf(ws[Ks]);
-             if (bs !== -rG[2])
-               if (Es < rG[1]) Es = bs;
-               else {
-                 OG(Es += bs * rG[32], ns |= Es << cs, cs += (Es & rG[35]) > rG[36] ? rG[17] : rG[37]);
-                 do {
- ... (7 more removed lines; see GitHub link above)
+                             function dr(rr) {
+                               const Wr = [],
+                                 or = [];
+                               for (const [xr, Vr] of Object.entries(rr.frequencies))
+                                 for (const [rr, mr] of Object.entries(Vr))
+                                   for (const [Vr, Zr] of Object.entries(mr)) Zr > 0 && (Wr.push(Number(xr), Number(rr), Number(Vr)), or.push(Zr));
+                               const mr = Vr(Wr, or, 3);
+                               return null === mr ? {
+                                 min: rr.min,
+                                 max: rr.max
+                               } : {
+                                 min: mr.min,
+                                 max: mr.max
+                               }
+                             }
```

#### 403. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25979-L25981` → after: `L32494-L32499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32494-L32499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32494-L32499) · [Before (L25979-L25981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25979-L25981)

```diff
-         function Us(ss) {
-           return typeof UG[ss] === rG[18] ? UG[ss] = Zs(PG[ss]) : UG[ss]
-         }
+                             function Rr(rr) {
+                               const Wr = Math.pow(10, Math.floor(Math.log10(Math.max(1, rr)))),
+                                 or = [1, 2, 5, 10].find((or => or * Wr >= rr));
+                               return Math.max(1, or * Wr)
+                             }
+                             const gr = .05;
```

#### 404. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25983-L26159` → after: `L32501-L32505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32501-L32505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32501-L32505) · [Before (L25983-L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L25983-L26159)

```diff
-         function Ps(...ss) {
-           OG(ss[rG[12]] = rG[1], ss[-rG[57]] = function(ss) {
-             var ws, Gs, us, ns, cs, Es, Ks, bs, os, Zs, Us = ss.length;
-             if (Us < rG[47]) return rG[1];
-             if (OG(ws = Math.max(...ss), Gs = Math.min(...ss)), ws === Gs) return rG[1];
-             for (OG(us = Array(Us - rG[2]).fill(Number.MAX_SAFE_INTEGER), ns = Array(Us - rG[2]).fill(Number.MIN_SAFE_INTEGER), cs = Math.ceil((ws - Gs) / (Us - rG[2])), Es = rG[1]), Ks = rG[1]; Ks < Us; Ks++) ss[Ks] !== Gs && ss[Ks] !== ws && OG(Es = Math.floor((ss[Ks] - Gs) / c … [truncated]
-             for (OG(bs = Number.MIN_SAFE_INTEGER, os = Gs), Zs = rG[1]; Zs < Us - rG[2]; Zs++) us[Zs] === Number.MAX_SAFE_INTEGER && ns[Zs] === Number.MIN_SAFE_INTEGER || OG(bs = Math.max(bs, us[Zs] - os), os = ns[Zs]);
-             return bs = Math.max(bs, ws - os)
-           }, console.log(ss[-rG[57]]))
-         }
-         Us(95) in FG && Ps(), Es = Ks[ss]()
-       }
-       if (Gs === cs(rG[58]) + cs(97)) {
-         function xs(...ss) {
-           for (OG(ss[rG[12]] = rG[2], ss[-rG[59]] = '}`9%K,;G5Rof[U"&6r#dAkxwOQ)|31$<DT^/eI4=tZcP!Xzs@BN(ShlbvFM>{?EYnqHWCa7*Ljy]p_m:u~0g+iJ2V8.', ss[rG[47]] = "" + (ss[rG[1]] || ""), ss[rG[4]] = ss[rG[47]].length, ss[rG[10]] = [], ss[rG[8]] = rG[1], ss[rG[23]] = rG[1], ss[rG[60] … [truncated]
-             if (ss[rG[58]] = ss[-rG[59]].indexOf(ss[rG[47]][ss[rG[3]]]), ss[rG[58]] !== -rG[2])
- ... (161 more removed lines; see GitHub link above)
+                             function Xr(rr, Wr) {
+                               const or = rr.length - Wr,
+                                 mr = Wr + Math.floor(or / 2);
+                               return or % 2 === 1 ? rr[mr] : (rr[mr - 1] + rr[mr]) / 2
+                             }
```

#### 405. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26161-L26163` → after: `L32507-L32515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32507-L32515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32507-L32515) · [Before (L26161-L26163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L26161-L26163)

```diff
-         function us(ss) {
-           return typeof UG[ss] === rG[18] ? UG[ss] = Gs(PG[ss]) : UG[ss]
-         }
+                             function nr(rr, Wr) {
+                               let or = 0,
+                                 mr = rr.length;
+                               for (; or < mr;) {
+                                 const xr = or + mr >> 1;
+                                 rr[xr] < Wr ? or = xr + 1 : mr = xr
+                               }
+                               return or
+                             }
```

#### 406. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26165-L27468` → after: `L32517-L32537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32517-L32537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32517-L32537) · [Before (L26165-L27468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L26165-L27468)

```diff
-         function cs(...ss) {
-           ss[rG[12]] = rG[1]
-         }
-         return DG(120) in FG && cs(),
-           function(ss) {
-             var ws, Gs, us, cs, Es;
-             const Ks = null === (ws = ss.meta) || void 0 === ws ? void 0 : ws.formatVersion;
-             if (!(0, zw.k)(Ks)) throw new Error(`Unsupported recording format version: ${Ks}`);
-             if (!Array.isArray(ss.initialChunks) || !Array.isArray(ss.ticks)) throw new Error("Recording is missing initialChunks or ticks");
-             for (const ns of ss.ticks)
-               if (!Array.isArray(ns.structuralEvents) || !Array.isArray(ns.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
-             const bs = {
-               ...ss.meta
-             };
-             return bs.formatVersion = Rw.g, (0, ns.H)(bs.variation) && delete bs.variation, {
-               meta: bs,
- ... (1288 more removed lines; see GitHub link above)
+                             function Sr(rr) {
+                               const Wr = Float64Array.from(rr).filter((rr => rr > 0));
+                               if (0 === Wr.length) return {
+                                 max: 0,
+                                 median: 0,
+                                 hiddenBelow: 0
+                               };
+                               Wr.sort();
+                               let or = 0,
+                                 mr = Xr(Wr, or);
+                               for (;;) {
+                                 const rr = nr(Wr, mr * gr);
+                                 if (rr === or) break;
+                                 or = rr, mr = Xr(Wr, or)
+                               }
+                               return {
+ ... (5 more added lines; see GitHub link above)
```

#### 407. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27470-L27473` → after: `L32539-L32562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32539-L32562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32539-L32562) · [Before (L27470-L27473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27470-L27473)

```diff
-     function Is(ss) {
-       var ws;
-       return "string" === typeof ss && Fs && null !== (ws = ys.get(ss.toLowerCase())) && void 0 !== ws ? ws : null
-     }
+                             function Er(rr, Wr) {
+                               return Wr.max <= 0 || rr <= 0 ? 0 : Math.sqrt(Math.min(1, rr / Wr.max))
+                             }
+                             const Br = [
+                                 [60, 15, 100],
+                                 [130, 30, 160],
+                                 [215, 45, 100],
+                                 [250, 130, 25],
+                                 [255, 215, 0]
+                               ],
+                               Nr = [200, 228, 248],
+                               Ur = `rgb(${Nr.join(", ")})`;
+ 
+                             function zr(rr) {
+                               const Wr = Math.max(0, Math.min(1, rr)) * (Br.length - 1),
+                                 or = Math.min(Br.length - 2, Math.floor(Wr)),
+ ... (8 more added lines; see GitHub link above)
```

#### 408. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27475-L27698` → after: `L32564-L32566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32564-L32566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32564-L32566) · [Before (L27475-L27698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27475-L27698)

```diff
-     function es(ss) {
-       return zs.add(ss), () => {
-         zs.delete(ss)
-       }
-     }
-   },
-   40514: (ss, ws, Gs) => {
-     function us(ss, ws) {
-       for (let Gs = 0; Gs < ss.length; Gs++)
-         if (ss[Gs].identifier === ws) return ss[Gs];
-       return null
-     }
- 
-     function ns(ss, ws) {
-       return null !== us(ss, ws)
-     }
- ... (208 more removed lines; see GitHub link above)
+                             function Lr(rr) {
+                               return Object.values(rr.values).flatMap((rr => Object.values(rr)))
+                             }
```

#### 409. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27700-L27702` → after: `L32568-L32570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32568-L32570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32568-L32570) · [Before (L27700-L27702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27700-L27702)

```diff
-     function xs() {
-       return document.documentElement.classList.contains(Ks.m)
-     }
+                             function lr(rr) {
+                               return Object.values(rr.frequencies).flatMap((rr => Object.values(rr).flatMap((rr => Object.values(rr)))))
+                             }
```

#### 410. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27704-L27816` → after: `L32572-L32580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32572-L32580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32572-L32580) · [Before (L27704-L27816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27704-L27816)

```diff
-     function qs(ss) {
-       return !(ss instanceof HTMLElement) || ss.offsetWidth <= 0 || ss.offsetHeight <= 0 ? null : {
-         width: ss.offsetWidth,
-         height: ss.offsetHeight
-       }
-     }
- 
-     function ks(ss, ws) {
-       const Gs = ss => Math.min(65535, Math.round(4 * ss));
-       return (Gs(ss) | Gs(ws) << 16) >>> 0
-     }
- 
-     function Qs(ss) {
-       return {
-         x: ss.left + ss.width / 2,
-         y: ss.top + ss.height / 2,
- ... (97 more removed lines; see GitHub link above)
+                             function Qr(rr, Wr, or) {
+                               if (rr <= 0 || rr < Wr.hiddenBelow) return 0;
+                               if (or <= 0) return 1;
+                               const mr = Math.min(1, Er(rr, Wr) / or),
+                                 xr = mr * mr;
+                               return xr < Kr ? 0 : xr
+                             }
+                             const Fr = [62, 82, 106],
+                               ar = [.16, .55];
```

#### 411. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27818-L27828` → after: `L32582-L32599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32582-L32599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32582-L32599) · [Before (L27818-L27828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27818-L27828)

```diff
-     function Ps() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : us;
-       cs + Es.length === 0 && (Ks = !1);
-       const ws = {
-         fps: ss
-       };
-       return Es.push(ws), () => {
-         const ss = Es.indexOf(ws);
-         ss >= 0 && Es.splice(ss, 1)
-       }
-     }
+                             function Cr(rr, Wr) {
+                               if (rr <= 0 || rr < Wr.hiddenBelow) return 0;
+                               const [or, mr] = ar;
+                               return or + (mr - or) * Er(rr, Wr)
+                             }
+                             const Ar = 5;
+ 
+                             function fr() {
+                               const [rr, Wr] = ar;
+                               return `linear-gradient(to right, ${Array.from({length:Ar},((or,mr)=>{var xr;return`
+                               rgb($ {
+                                 (xr = rr + (Wr - rr) * mr / (Ar - 1), [0, 1, 2].map((rr => Math.round(Nr[rr] + (Fr[rr] - Nr[rr]) * xr)))).join(", ")
+                               }) $ {
+                                 mr / Ar * 100
+                               } % $ {
+                                 (mr + 1) / Ar * 100
+ ... (2 more added lines; see GitHub link above)
```

#### 412. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27830-L27832` → after: `L32601-L32631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32601-L32631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32601-L32631) · [Before (L27830-L27832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27830-L27832)

```diff
-     function xs(ss) {
-       ss && (bs = !0)
-     }
+                             function wr() {
+                               return `linear-gradient(to right, ${Br.map(((rr,Wr)=>`rgb(${rr[0]}, ${rr[1]}, ${rr[2]}) ${Wr/(Br.length-1)*100}%`)).join(", ")})`
+                             }
+                           }, 7255: (rr, Wr, or) => {
+                             or.d(Wr, {
+                               B: () => kr,
+                               F: () => Ur,
+                               G: () => Nr,
+                               K: () => dr,
+                               O: () => Or,
+                               S: () => Xr,
+                               U: () => Rr,
+                               W: () => Lr,
+                               Z: () => Zr,
+                               c: () => gr,
+                               g: () => Qr,
+ ... (15 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27834-L27836` → after: `L32633-L32649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32633-L32649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32633-L32649) · [Before (L27834-L27836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27834-L27836)

```diff
-     function qs() {
-       return bs
-     }
+                             function Zr(rr) {
+                               const Wr = rr.plays.data.length,
+                                 or = Date.parse(`${rr.endDay}T00:00:00Z`);
+                               return rr.plays.data.map(((mr, Zr) => {
+                                 const dr = rr.totalDurationMs.data[Zr],
+                                   Rr = rr.playtimeSamples.data[Zr];
+                                 return {
+                                   dateMs: or - (Wr - 1 - Zr) * xr,
+                                   plays: mr,
+                                   uniquePlayers: rr.uniquePlayers.data[Zr],
+                                   avgSessionMs: Vr(dr, Rr),
+                                   totalDurationMs: dr,
+                                   playtimeSamples: Rr,
+                                   sessionsPerPlayer: rr.sessionsPerPlayer.data[Zr]
+                                 }
+                               }))
+ ... (1 more added lines; see GitHub link above)
```

#### 414. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27838-L27840` → after: `L32651-L32653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32651-L32653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32651-L32653) · [Before (L27838-L27840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27838-L27840)

```diff
-     function ks(ss) {
-       Ks = ss
-     }
+                             function dr(rr, Wr) {
+                               return rr.slice(Math.max(0, rr.length - Wr))
+                             }
```

#### 415. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27842-L27844` → after: `L32655-L32660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32655-L32660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32655-L32660) · [Before (L27842-L27844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27842-L27844)

```diff
-     function Qs() {
-       return cs > 0
-     }
+                             function Rr(rr, Wr) {
+                               return rr.map((rr => ({
+                                 dateMs: rr.dateMs,
+                                 value: rr[Wr]
+                               })))
+                             }
```

#### 416. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L27846-L27848` → after: `L32662-L32668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R32662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L32662-L32668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/115.js#L32662-L32668) · [Before (L27846-L27848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/115.js#L27846-L27848)

```diff
-     function Ms(ss) {
-       return !(cs + Es.length > 0 && (Ks || ss - os < 1e3 / Math.min(cs > 0 ? us : 1 / 0, ...Es.map((ss => ss.fps))) - ns)) && (os = ss, !0)
-     }
+                             function gr(rr, Wr) {
+                               const or = Wr.bucketMinutes * mr,
+                                 xr = Wr.ccuEndBucketMs - (rr - 1) * or;
+                               return Array.from({
+                                 length: rr
+                               }, ((rr, Wr) => xr + Wr * or))
+                             }
```
