# Changed — Bundle Modifications Report (Part 009 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `9 / 92` (**337** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 15. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L87-L109` → after: `L609-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L609-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L609-L642) · [Before (L87-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L87-L109)

```diff
-       const xh = bh.groups.flatMap((hh => {
-         if (bh.report.teams || hh.rows.length <= Kh) return [{
-           key: hh.team,
-           group: hh
-         }];
-         const Bh = Math.ceil(hh.rows.length / 2);
-         return [{
-           key: `${hh.team}-1`,
-           group: {
-             ...hh,
-             rows: hh.rows.slice(0, Bh)
-           }
-         }, {
-           key: `${hh.team}-2`,
-           group: {
-             ...hh,
- ... (7 more removed lines; see GitHub link above)
+       const [Qm, am] = (0, um.useState)(null), [Xm, Om] = (0, um.useState)(!1);
+       return (0, um.useEffect)((() => {
+         let mm = !0;
+         return function(mm) {
+           let xm = ex.get(mm);
+           return void 0 === xm && (xm = (0, Rm.e)().then((xm => {
+             let {
+               drawBlockIcon: Qm
+             } = xm;
+             return Qm(mm, Kx, yx, (() => cx[mm]))
+           })).then((mm => mm.toDataURL())), ex.set(mm, xm), xm.catch((() => {
+             ex.delete(mm)
+           }))), xm
+         }(xm).then((xm => {
+           mm && am(xm)
+         }), (Qm => {
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L111-L115` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L644-L647) · [Before (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L111-L115)

```diff
-         children: xh.map((hh => (0, Th.jsx)(wh, {
-           view: bh,
-           group: hh.group,
-           lobbyOutfits: Bh
-         }, hh.key)))
+         style: void 0 === xm ? void 0 : {
+           backgroundImage: `url("${xm}")`
+         },
+         "aria-hidden": "true"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L122-L124` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L653-L654) · [Before (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L122-L124)

```diff
-         view: Bh,
-         group: xh,
-         lobbyOutfits: Rh
+         name: xm,
+         color: Qm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L126-L133` → after: `L656-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L656-L659) · [Before (L126-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L126-L133)

```diff
-       const {
-         t: Wh
-       } = (0, kh.D)(), Kh = (0, Oh.f)("players", nh.d), mh = Rh ? Kh : nh.d, {
-         columns: wh
-       } = Bh.report, lh = !Bh.report.teams;
-       return (0, Th.jsxs)("table", {
-         className: Vh()("PostMatchTable", {
-           Won: xh.won
+       const am = xm === Fx;
+       return (0, wm.jsx)("span", {
+         className: Vm()("RankedTierName", {
+           RankedTierNameTop: am
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L135-L136` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L661-L662) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L135-L136)

```diff
-         style: {
-           "--teamColour": null !== (bh = xh.colour) && void 0 !== bh ? bh : void 0
+         style: am ? void 0 : {
+           color: (0, Cm.g)(Qm)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L138-L148` → after: `L664-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L664-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L664-L696) · [Before (L138-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L138-L148)

```diff
-         children: [(0, Th.jsx)("thead", {
-           children: (0, Th.jsxs)("tr", {
-             children: [(0, Th.jsxs)("th", {
-               className: "PostMatchTableName",
-               children: [lh && Wh("postMatch:player"), !lh && (0, Th.jsxs)("span", {
-                 className: "PostMatchTableTeam",
-                 children: [(0, Th.jsx)(Hh, {
-                   report: Bh.report,
-                   group: xh
-                 }), xh.won && (0, Th.jsx)(vh.b, {
-                   name: "trophy"
+         children: xm
+       })
+     }
+     var Px = Qm(1805),
+       tx = Qm(1577);
+ 
+     function Jx(mm) {
+       let {
+         min: xm,
+         max: Qm
+       } = mm;
+       return Qm === 1 / 0 ? `${xm}+` : `${xm}\u2013${Qm-1}`
+     }
+ 
+     function Ax() {
+       const {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L155-L186` → after: `L699-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L699-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L699-L726) · [Before (L155-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L155-L186)

```diff
-             }, hh.key)))]
-           })
-         }), (0, Th.jsx)("tbody", {
-           children: xh.rows.map((hh => {
-             const bh = (0, nh.q)(hh, mh.byId);
-             return (0, Th.jsxs)("tr", {
-               className: Vh()({
-                 IsLocal: hh.isLocal,
-                 Won: hh.won,
-                 Left: !0 === hh.left
-               }),
-               children: [(0, Th.jsx)("td", {
-                 className: "PostMatchTableName",
-                 children: (0, Th.jsxs)("div", {
-                   className: "PostMatchTablePlayer",
-                   children: [lh && (0, Th.jsx)("span", {
- ... (16 more removed lines; see GitHub link above)
+             }), (0, wm.jsx)("tbody", {
+               children: Mm().reverse().map((mm => (0, wm.jsxs)("tr", {
+                 children: [(0, wm.jsx)("th", {
+                   scope: "row",
+                   children: (0, wm.jsxs)("div", {
+                     className: "RankGuideRank",
+                     children: [(0, wm.jsx)(bx, {
+                       icon: mm.icon
+                     }), (0, wm.jsx)(ux, {
+                       name: mm.name,
+                       color: mm.color
+                     })]
+                   })
+                 }), (0, wm.jsxs)("td", {
+                   children: [(0, wm.jsx)("div", {
+                     className: "RankGuideRange",
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L188-L196` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L728-L731) · [Before (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L188-L196)

```diff
-                 })
-               }), wh.map((bh => {
-                 var Bh;
-                 return (0, Th.jsx)("td", {
-                   children: null !== (Bh = hh.stats[bh.key]) && void 0 !== Bh ? Bh : 0
-                 }, bh.key)
-               }))]
-             }, hh.index)
-           }))
+                 })]
+               }, mm.name)))
+             })]
+           })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L200-L208` → after: `L735-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L735-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L735-L747) · [Before (L200-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L200-L208)

```diff
-   },
-   10666: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Zh
-     });
-     var xh = Bh(1835),
-       Vh = Bh(2802),
-       kh = Bh(2601),
-       Oh = Bh(1364);
+     let Zx = !1;
+ 
+     function kx() {
+       if (Zx) return;
+       Zx = !0;
+       Px.NotificationProvider.showCustomPopup({
+         body: (0, wm.jsx)(Ax, {}),
+         middleScreenPopupClassName: "RankGuidePopup"
+       }).getResult().then((() => {
+         Zx = !1
+       }))
+     }
+     const ox = lm();
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L211-L224` → after: `L750-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L750-L756) · [Before (L211-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L211-L224)

```diff
-       let {
-         column: bh
-       } = hh;
-       const Bh = bh.icon;
-       return void 0 === Bh ? null : "item" in Bh ? (0, Oh.jsx)("span", {
-         className: "PostMatchStatIcon PostMatchItemIcon",
-         children: (0, Oh.jsx)(Vh.e, {
-           itemName: Bh.item,
-           amount: 0
-         })
-       }) : (0, Oh.jsx)(xh.b, {
-         className: "PostMatchStatIcon",
-         name: Bh.icon
-       })
+       return `rankedStandingLines:${mm}`
+     }
+ 
+     function Tx(mm, xm) {
+       try {
+         localStorage.setItem(Sx(mm), String(xm))
+       } catch {}
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L229` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L762) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L229)

```diff
-         column: bh
+         standing: Qm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L232-L234` → after: `L773-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L773-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L773-L776) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L232-L234)

```diff
-         className: "PostMatchStatLabel",
-         children: [(0, Oh.jsx)(vh, {
-           column: bh
+         className: "RankedStanding",
+         children: [(0, wm.jsx)(Lm.d, {
+           name: "pc" === Qm.inputClass ? "desktop" : "mobile-screen-button",
+           className: "RankedStandingDevice"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L236-L239` → after: `L778-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L778-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L778-L789) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L236-L239)

```diff
-           className: "PostMatchStatName",
-           children: (0, Oh.jsx)(kh.c, {
-             text: bh.label
-           })
+           className: "RankedStandingDeviceName",
+           children: "pc" === Qm.inputClass ? am("homePage:rankedOnPc") : am("homePage:rankedOnPhone")
+         }), Xm && (0, wm.jsx)(bx, {
+           icon: Xm.icon
+         }), null !== Qm.tierName && null !== Qm.tierColor ? (0, wm.jsx)(ux, {
+           name: Qm.tierName,
+           color: Qm.tierColor
+         }) : (0, wm.jsx)("span", {
+           children: am("homePage:rankedUnranked")
+         }), (0, wm.jsx)("span", {
+           className: "RankedStandingMmr",
+           children: null !== (xm = Qm.mmr) && void 0 !== xm ? xm : `${Math.min(Qm.gamesPlayed,Em)}/${Em}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L264-L265` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L796) · [Before (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L264-L265)

```diff
-         view: bh,
-         lobbyOutfits: Bh
+         gameNameWithVariation: xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L267-L276` → after: `L798-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L798-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L798-L852) · [Before (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L267-L276)

```diff
-       const kh = (0, vh.f)("players", oh.d),
-         th = Bh ? kh : oh.d,
-         fh = bh.advanced,
-         [Xh, Kh] = (0, Vh.useState)((() => new Set)),
-         mh = bh.groups.flatMap((hh => hh.rows)),
-         wh = (0, Vh.useRef)(null),
-         {
-           after: lh
-         } = (0, Th.k)(wh, "x");
-       return (0, Hh.jsx)("div", {
+       const {
+         t: Qm
+       } = (0, cm.A)(), {
+         userContext: am,
+         isUserContextUpdating: Xm
+       } = (0, Zm.d)(), Om = (0, im.ob)(xm), nm = (0, im.qb)(xm) === Wm && function(mm) {
+         return jm.includes(mm)
+       }(Om), [gm, Ym] = (0, um.useState)(null), Km = `${am.getPlayerName()}|${xm}`;
+       (0, um.useEffect)((() => {
+         let mm = !0;
+         return nm && !Xm && async function(mm, xm) {
+           try {
+             const Qm = await (0, zm.postJsonWithMetricsCookiesAndJsonResponse)(`${qm.clientSideServerUrls.indexUrl}/index/ranked/standing`, {
+               variation: xm
+             }, {
+               retries: 1
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L278-L279` → after: `L854-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L854-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L854-L902) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L278-L279)

```diff
-         className: Oh()("PostMatchAdvanced", {
-           MoreRight: lh
+         type: "button",
+         className: "RankedStandings",
+         "aria-haspopup": "dialog",
+         onClick: kx,
+         children: [(0, wm.jsx)("span", {
+           className: "RankedStandingsLabel",
+           children: Qm("homePage:rankGuide")
+         }), ym.map((mm => (0, wm.jsx)(rx, {
+           standing: mm
+         }, mm.inputClass)))]
+       })
+     }
+     var sx = Qm(7907),
+       Gx = Qm(89),
+       fx = Qm(1994),
+       hx = Qm(7848),
+ ... (33 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L281-L361` → after: `L904-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L904-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L904-L913) · [Before (L281-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L281-L361)

```diff
-         children: (0, Hh.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, Hh.jsx)("thead", {
-             children: (0, Hh.jsxs)("tr", {
-               children: [(0, Hh.jsx)("th", {
-                 className: "PostMatchAdvancedCorner"
-               }), mh.map((hh => {
-                 var bh;
-                 const Bh = (0, oh.q)(hh, th.byId);
-                 return (0, Hh.jsxs)("th", {
-                   className: Oh()("PostMatchAdvancedPlayer", {
-                     IsLocal: hh.isLocal,
-                     Left: !0 === hh.left
-                   }),
-                   style: {
-                     "--teamColour": null !== (bh = hh.colour) && void 0 !== bh ? bh : void 0
- ... (65 more removed lines; see GitHub link above)
+         children: (0, wm.jsx)(Lm.d, {
+           name: Qm ? "triangle-exclamation" : "star"
+         })
+       }) : (0, wm.jsx)("div", {
+         className: Vm()("FeaturedGamesPopupSlotThumbnail", Ym.j),
+         style: (0, Ym.g)(Xm),
+         role: "img",
+         "aria-label": xm.name,
+         children: (0, wm.jsx)(Ym.c, {
+           image: Xm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L375-L378` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L920-L921) · [Before (L375-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L375-L378)

```diff
-         report: bh,
-         view: Bh,
-         advancedOpen: Vh,
-         lobbyOutfits: kh = !0
+         schematicId: xm,
+         gameName: Qm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L381-L387` → after: `L945-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L945-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L945-L1023) · [Before (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L381-L387)

```diff
-         className: "PostMatchBody",
-         children: [Vh && (0, Hh.jsx)(th, {
-           view: Bh,
-           lobbyOutfits: kh
-         }), !Vh && bh.columns.length > 0 && (0, Hh.jsx)(xh.g, {
-           view: Bh,
-           lobbyOutfits: kh
+         className: "FeaturedGamesPopupBody",
+         children: [(0, wm.jsx)(tx.c, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !nm && !Ym && (0, wm.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, wm.jsx)(aQ.c, {})
+         }), Ym && (0, wm.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: Ym
+         }), nm && (0, wm.jsxs)(wm.Fragment, {
+           children: [(0, wm.jsx)("div", {
+             className: "FeaturedGamesPopupSlots",
+             children: nm.map((mm => {
+               const Qm = mm.schematicId === xm,
+ ... (63 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L391-L407` → after: `L1027-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1027-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1027-L1030) · [Before (L391-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L391-L407)

```diff
-   },
-   10657: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       A: () => Oh,
-       d: () => oh,
-       e: () => fh,
-       f: () => Wh,
-       i: () => vh,
-       l: () => Rh,
-       n: () => nh,
-       q: () => Th,
-       u: () => Xh,
-       y: () => th
-     });
-     var xh = Bh(133),
-       Vh = Bh(7659);
- ... (1 more removed lines; see GitHub link above)
+     var nQ = Qm(7902),
+       gQ = Qm(7729);
+     const YQ = 8,
+       vQ = 12;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L410` → after: `L1033-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1033-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1033-L1055) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L410)

```diff
-       return Math.min(hh.winners.length, kh)
+       let {
+         customLobbies: xm,
+         favouriteLobbies: Qm,
+         toggleLikeLobby: am,
+         showReport: Xm
+       } = mm;
+       const [Om, nm] = (0, um.useState)(YQ);
+       return (0, um.useEffect)((() => {
+         if (Om >= xm.length) return;
+         let mm = !0;
+         return (0, hm.c)().then((() => {
+           mm && nm(Om + vQ)
+         })), () => {
+           mm = !1
+         }
+       }), [Om, xm.length]), (0, wm.jsx)(wm.Fragment, {
+ ... (7 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L414-L451` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1090) · [Before (L414-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L414-L451)

```diff
-       var Bh;
-       let Vh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const kh = new Set(hh.winnerIndices),
-         Oh = new Set(hh.svpIndices),
-         vh = hh.players.map(((Bh, vh) => {
-           var Zh;
-           return {
-             ...Bh,
-             index: vh,
-             isLocal: null !== bh && Bh.id === bh,
-             isViewer: null !== Vh && Vh !== bh && Bh.id === Vh,
-             won: kh.has(vh),
-             isMvp: hh.mvpIndex === vh,
-             isSvp: Oh.has(vh),
-             colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
-           }
- ... (22 more removed lines; see GitHub link above)
+       const Qm = Rx.e[mm.schematicId];
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L453-L473` → after: `L1092-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1092-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1092-L1106) · [Before (L453-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L453-L473)

```diff
-         report: hh,
-         result: Zh(hh, Rh),
-         rows: vh,
-         local: Rh,
-         groups: nh,
-         winners: vh.filter((hh => hh.won && !0 !== hh.left)),
-         winningGroup: hh.teams ? nh.find((hh => hh.won)) : void 0,
-         advanced: Hh(hh, vh)
-       }
-     }
- 
-     function Zh(hh, bh) {
-       switch (hh.outcome) {
-         case "coop":
-           return "coop";
-         case "draw":
- ... (5 more removed lines; see GitHub link above)
+         listedVariations: [],
+         backgroundImage: (0, nm.f)(mm, "large"),
+         badges: (0, ym.filterBadges)(null === Qm || void 0 === Qm ? void 0 : Qm.badges),
+         category: mm.gameCategory,
+         title: void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.title) ? xm(Qm.title) : mm.name,
+         variationTitle: null,
+         description: void 0 !== (null === Qm || void 0 === Qm ? void 0 : Qm.description) ? xm(Qm.description) : mm.description,
+         ownerSocialPreviewWithoutLocation: "owner" in mm ? mm.owner : null,
+         ccu: mm.ccu,
+         favourites: mm.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in mm ? mm.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+         canCreateCustomLobbies: !0,
+         countdownInformation: null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L478` → after: `L1111-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1111-L1118) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L478)

```diff
-       return hh.players.some((hh => null !== hh.place))
+       var xm, Qm, am;
+       return null !== (xm = null !== (Qm = (0, tQ.i)() ? function(mm) {
+         for (const [xm, Qm] of Object.entries(JQ)) {
+           const am = [xm, ...Qm.map((mm => (0, im.pb)(xm, mm)))];
+           if (am.includes(mm)) return am
+         }
+         return null
+       }(mm) : null) && void 0 !== Qm ? Qm : null === (am = Rx.c[mm]) || void 0 === am ? void 0 : am.listedVariations) && void 0 !== xm ? xm : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L481-L494` → after: `L1122-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1122-L1130) · [Before (L481-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L481-L494)

```diff
-     function nh(hh) {
-       var bh;
-       return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
-     }
-     const oh = {
-       ids: [],
-       byId: {},
-       localId: null
-     };
- 
-     function Wh(hh, bh) {
-       var Bh, xh;
-       const kh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
-       return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
+     function TQ() {
+       const {
+         gameNameWithVariation: mm
+       } = (0, Nx.C)();
+       if ((0, um.useEffect)(FQ.s, []), mm && (0, lx.r)(mm)) return (0, wm.jsx)(rQ, {
+         urlId: mm
+       }, mm);
+       const xm = mm && (0, Mx.g)(mm) ? mm : "firstParty";
+       return (0, wm.jsx)(sQ, {}, xm)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L497-L500` → after: `L1133-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1133-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1133-L1170) · [Before (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L497-L500)

```diff
-     function Th(hh, bh) {
-       var Bh;
-       const xh = null === (Bh = bh[hh.id]) || void 0 === Bh ? void 0 : Bh.cosmetics;
-       return xh || (void 0 !== hh.cosmetics ? Object.fromEntries(hh.cosmetics) : void 0)
+     function rQ(mm) {
+       let {
+         urlId: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, cm.A)(), {
+         userContext: am,
+         isUserContextUpdating: Xm
+       } = (0, Zm.d)(), Om = (0, um.useMemo)((() => (0, Ux.m)(xm)), [xm]);
+       (0, um.useMemo)((() => {
+         if (null === Om) return;
+         const mm = zm.userContextManager.peekCurrentUserContext();
+         (null !== mm ? fx.b.getGame(mm, Om.schematicId) : zm.userContextManager.getCurrentUserContext().then((mm => fx.b.getGame(mm, Om.schematicId)))).catch((mm => {
+           null === (0, fx.d)(mm) && console.error(`Failed to get the custom game ${Om.schematicId}`, mm), (0, Ux.i)(xm)
+         }))
+ ... (22 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L504-L510` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1174) · [Before (L504-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L504-L510)

```diff
-       return hh.advanced.map((hh => ({
-         ...hh,
-         columns: hh.columns.filter((hh => bh.some((bh => {
-           var Bh;
-           return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
-         }))))
-       }))).filter((hh => hh.columns.length > 0))
+       (0, wx.replaceWithHomePage)(), (0, PQ.e)(mm, xm)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L515-L516` → after: `L1224-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1224-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1224-L1830) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L515-L516)

```diff
-       const Bh = null === (bh = hh.winningGroup) || void 0 === bh ? void 0 : bh.rows;
-       return hh.groups.every((hh => 1 === hh.rows.length)) && 1 === (null === Bh || void 0 === Bh ? void 0 : Bh.length) && !0 !== Bh[0].left ? Bh[0] : void 0
+       mx = Cm.gameNameWithVariation, (0, um.useEffect)((() => {
+         if (!DQ.h.has(mx)) return uQ.d.setViewingGame(mx), () => {
+           uQ.d.setViewingGame(null)
+         }
+       }), [mx]);
+       const [xx, Qx] = (0, um.useState)(""), ax = um.useRef(null), [Xx, Ox] = (0, um.useState)(), nx = (0, Mx.g)(Rm.gameNameWithVariation), gx = (0, um.useMemo)((() => nx ? null : function(mm, xm, Qm) {
+         var am, Xm;
+         const Om = Rx.c[mm];
+         return (0, AQ.F)(Om) ? null : {
+           listedVariations: oQ(mm),
+           backgroundImage: (0, nm.j)(mm, (0, nm.d)(Om)),
+           badges: (0, ym.filterBadges)(Om.badges),
+           category: Om.type,
+           title: Qm(Om.title),
+           variationTitle: Om.variationTitle ? Qm(Om.variationTitle) : null,
+           description: Qm(Om.description),
+ ... (591 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L521` → after: `L1834-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1834-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1834-L1867) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L521)

```diff
-       return "coop" !== hh.outcome
+       let {
+         variation: xm,
+         isSelected: Qm,
+         children: Xm
+       } = mm;
+       const cm = Rx.c[xm],
+         ym = (0, nm.j)(xm, (0, nm.n)(cm)),
+         em = (0, Om.c)(ym),
+         Fm = (0, gm.f)([(0, nm.h)(xm, (0, nm.d)(cm))]);
+       return (0, wm.jsxs)(am.e, {
+         as: wx.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, sm.w)(xm),
+         replace: !0,
+         className: Vm()("GameInformationVariation", Ym.j, {
+ ... (18 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L524` → after: `L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1870) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L524)

```diff
-   10673: (hh, bh, Bh) => {
+   10850: (mm, xm, Qm) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L527` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1873) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L527)

```diff
-       f: () => Rh
+       g: () => cm
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L529` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1875) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L529)

```diff
-     var xh = Bh(8428);
+     var am = Qm(8563);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L552-L553` → after: `L1898-L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1898-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1898-L1899) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L552-L553)

```diff
-         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
-         if (kh(hh)) return (0, xh.f)(hh)
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L566` → after: `L1912-L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L1912-L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L1912-L2082) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L566)

```diff
-   10701: (hh, bh, Bh) => {
+   10288: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => tm
+     });
+     var am = Qm(54),
+       Xm = Qm(1934),
+       Om = Qm(1994),
+       nm = Qm(3112),
+       gm = Qm(1394),
+       Ym = Qm(1949),
+       cm = Qm(1809),
+       Km = Qm(1835),
+       ym = Qm(1349),
+       em = Qm.n(ym),
+       Fm = Qm(10277),
+       bm = Qm(1375);
+ ... (155 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L571-L579` → after: `L2087-L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2087-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2087-L2095) · [Before (L571-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L571-L579)

```diff
-     var xh = Bh(10688);
-     let Vh = {
-       open: async () => {
-         throw new Error(xh.d.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
+     var am = Qm(135),
+       Xm = Qm(1469);
+     const Om = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L583` → after: `L2180-L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2180-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2180-L2239) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L583)

```diff
-       Vh = hh
+       return null === mm.manualOverride && mm.rows.some((mm => "reportHold" === mm.kind && !mm.passed))
+     }
+   },
+   13725: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Dm,
+       e: () => um
+     });
+     var am = Qm(433),
+       Xm = Qm(898),
+       Om = Qm(127),
+       nm = Qm(1319),
+       gm = Qm(715),
+       Ym = Qm(2695),
+       cm = Qm(3233),
+       Km = Qm(1994),
+ ... (44 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L587` → after: `L2243-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2243-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2243-L2277) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L587)

```diff
-       return Vh
+       return (0, Om.p)(Ym.gameBridge.latest("connectedGame").gameNameWithVariation)
+     }
+     async function tm(mm, xm, Qm, am, Xm) {
+       !0 === await ym.NotificationProvider.showPromptPopup({
+         icon: xm,
+         title: Qm,
+         confirmText: am,
+         cancelText: mm("general:cancel")
+       }).getResult() && (0, bm.navigatePreserveSearch)((0, Vm.s)((0, nm.e)(Xm), "manage"))
+     }
+     async function Jm(mm) {
+       try {
+         return await Km.b.getGame(await em.userContextManager.getCurrentUserContext(), mm, !0)
+       } catch (xm) {
+         return (0, Km.c)(xm) || console.error(`Failed to get game ${mm}`, xm), null
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L590` → after: `L2284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2284) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L590)

```diff
-   10688: (hh, bh, Bh) => {
+   13721: (mm, xm, Qm) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L595` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2292) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L595)

```diff
-       l: () => Zh
+       n: () => em
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L597-L709` → after: `L2294-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2294-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2294-L2295) · [Before (L597-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L597-L709)

```diff
-     var xh = Bh(23);
-     const Vh = 1500,
-       kh = 1e3,
-       Oh = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (97 more removed lines; see GitHub link above)
+     var am = Qm(898),
+       Xm = Qm(8682);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L712` → after: `L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2298) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L712)

```diff
-       return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
+       return nm(mm) === am.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L716` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2302) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L716)

```diff
-       xh.i.OW("hideBottomMessage", hh.text)
+       return "object" === typeof mm && null !== mm ? mm.code : void 0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L720-L726` → after: `L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2307) · [Before (L720-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L720-L726)

```diff
-       var bh;
-       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
-       xh.i.OW("showBottomMessage", {
-         message: hh.text,
-         timeoutLength: Bh,
-         type: hh.type
-       })
+       return "refused" === (null === mm || void 0 === mm ? void 0 : mm.at) && gm.has(mm.code)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L728-L729` → after: `L2309-L2314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2309-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2309-L2314) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L728-L729)

```diff
-   },
-   8428: (hh, bh, Bh) => {
+     let cm = 0;
+ 
+     function Km() {
+       return cm++, 1 === cm ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L731` → after: `L2316-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2316-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2316-L2317) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L731)

```diff
-       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+       var xm;
+       return null !== (xm = Object.keys(Xm.e).find((xm => Xm.e[xm] === mm))) && void 0 !== xm ? xm : null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L735` → after: `L2321-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2321-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2321-L2340) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L735)

```diff
-       return [parseInt(hh.slice(1, 3), 16), parseInt(hh.slice(3, 5), 16), parseInt(hh.slice(5, 7), 16)]
+       return "notWhitelisted" === mm ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const Fm = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+     }
+   },
+   13911: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om
+     });
+     let am = null,
+       Xm = null;
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L740` → after: `L2347-L2427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2347-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/131.js#L2347-L2427) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/131.js#L740)

```diff
-     })
+     });
+     const am = "skyblockSkills",
+       Xm = "skills_test_gym"
+   },
+   8682: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Vm,
+       E: () => Om,
+       H: () => gm,
+       L: () => cm,
+       e: () => nm,
+       f: () => Xm,
+       j: () => ym,
+       m: () => em,
+       q: () => Dm,
+       s: () => Ym,
+ ... (65 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L4)

```diff
-   10657: (hh, bh, Bh) => {
+   10837: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L13-L15` → after: `L400-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L400-L403) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L13-L15)

```diff
-       q: () => Th,
-       u: () => Xh,
-       y: () => th
+       r: () => Fm,
+       s: () => um,
+       v: () => Vm,
+       w: () => nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L17-L18` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L405-L406) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L17-L18)

```diff
-     var xh = Bh(133),
-       Vh = Bh(7659);
+     var am = Qm(135),
+       Xm = Qm(7844);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L40` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L428) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L40)

```diff
-             colour: hh.teams && null !== Bh.team && null !== (Zh = (0, xh.db)(Bh.team)) && void 0 !== Zh ? Zh : null
+             colour: mm.teams && null !== Qm.team && null !== (Ym = (0, am.Z)(Qm.team)) && void 0 !== Ym ? Ym : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L43` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L431) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L43)

```diff
-         Rh = null !== (Bh = vh.find((hh => hh.isLocal))) && void 0 !== Bh ? Bh : null,
+         cm = null !== (Qm = gm.find((mm => mm.isLocal))) && void 0 !== Qm ? Qm : null,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L48` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L436) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L48)

```diff
-             const hh = null !== (Bh = xh.team) && void 0 !== Bh ? Bh : "";
+             const mm = null !== (Qm = am.team) && void 0 !== Qm ? Qm : "";
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L95` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L483) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L95)

```diff
-       return !0 === hh.left ? hh.index + 1 : null !== (bh = hh.place) && void 0 !== bh ? bh : hh.index + 1
+       return !0 === mm.left ? mm.index + 1 : null !== (xm = mm.place) && void 0 !== xm ? xm : mm.index + 1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L106` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L494) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L106)

```diff
-       return kh ? Object.entries((0, Vh.m)(kh)) : null !== (xh = hh.cosmetics) && void 0 !== xh ? xh : []
+       return Om ? Object.entries((0, Xm.m)(Om)) : null !== (am = mm.cosmetics) && void 0 !== am ? am : []
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L120` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L508) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L120)

```diff
-           return 0 !== (null !== (Bh = bh.stats[hh.key]) && void 0 !== Bh ? Bh : 0)
+           return 0 !== (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L136` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L524) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L136)

```diff
-   10673: (hh, bh, Bh) => {
+   10850: (mm, xm, Qm) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L139` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L527) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L139)

```diff
-       f: () => Rh
+       g: () => cm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L141` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L529) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L141)

```diff
-     var xh = Bh(8428);
+     var am = Qm(8563);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L164-L165` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L552-L553) · [Before (L164-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L164-L165)

```diff
-         const hh = (0, xh.e)((0, xh.f)(Oh.map((hh => hh + (255 - hh) * vh / 100))));
-         if (kh(hh)) return (0, xh.f)(hh)
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L178` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L566) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L178)

```diff
-   10770: (hh, bh, Bh) => {
+   10882: (mm, xm, Qm) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L180-L181` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L568-L569) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L180-L181)

```diff
-       f: () => oh,
-       e: () => Wh
+       d: () => nm,
+       g: () => Om
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L183-L238` → after: `L571-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L571-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L571-L587) · [Before (L183-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L183-L238)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(7724),
-       Oh = Bh(7726),
-       vh = Bh(1467),
-       Zh = Bh(1924),
-       Rh = Bh(7526),
-       nh = Bh(1364);
- 
-     function oh(hh) {
-       let {
-         title: bh,
-         owner: Bh,
-         goBack: xh,
-         children: oh
-       } = hh;
- ... (40 more removed lines; see GitHub link above)
+     var am = Qm(10867);
+     let Xm = {
+       open: async () => {
+         throw new Error(am.d.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
+ 
+     function Om(mm) {
+       Xm = mm
+     }
+ 
+     function nm() {
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L241` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L590) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L241)

```diff
-   10782: (hh, bh, Bh) => {
+   10867: (mm, xm, Qm) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L708` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L716) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L708)

```diff
-       xh.i.OW("hideBottomMessage", hh.text)
+       am.k.LK("hideBottomMessage", mm.text)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L713-L714` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L721-L722) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L713-L714)

```diff
-       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
-       xh.i.OW("showBottomMessage", {
+       const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
+       am.k.LK("showBottomMessage", {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L721-L723` → after: `L729-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L729-L731) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L721-L723)

```diff
-   8428: (hh, bh, Bh) => {
-     function xh(hh) {
-       return `#${[0,1,2].map((bh=>Math.round(Math.min(255,Math.max(0,hh[bh]))).toString(16).padStart(2,"0"))).join("")}`
+   8563: (mm, xm, Qm) => {
+     function am(mm) {
+       return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L731` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/132.js#L739) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/132.js#L731)

```diff
-       f: () => xh
+       g: () => am
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L4)

```diff
-   8451: (hh, bh, Bh) => {
+   10845: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L6-L7` → after: `L6-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L6-L15) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L6-L7)

```diff
-       d: () => Nh,
-       e: () => ah
+       c: () => ym,
+       e: () => Dm,
+       i: () => em,
+       k: () => gm,
+       l: () => cm,
+       n: () => Km,
+       r: () => Fm,
+       s: () => um,
+       v: () => Vm,
+       w: () => nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L9-L55` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L17-L19) · [Before (L9-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L9-L55)

```diff
-     var xh = Bh(8454),
-       Vh = Bh(429);
-     const kh = 120,
-       Oh = 260,
-       vh = 1.15,
-       Zh = 1.2,
-       Rh = 2,
-       nh = 1.08,
-       oh = .8,
-       Wh = .95,
-       Th = 8,
-       Hh = "[\"')\\]\u300d\u300f\uff09]*",
-       th = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Hh}$`),
-       fh = new RegExp(`[?\uff1f]${Hh}$`),
-       Xh = new RegExp(`[!\uff01]${Hh}$`),
-       Kh = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (31 more removed lines; see GitHub link above)
+     var am = Qm(135),
+       Xm = Qm(7844);
+     const Om = 4;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L58-L59` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L22) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L58-L59)

```diff
-       const bh = hh.replace(/[^\p{L}]/gu, "");
-       return bh.length >= 2 && bh === bh.toUpperCase() && bh !== bh.toLowerCase()
+       return Math.min(mm.winners.length, Om)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L64-L139` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L27-L40) · [Before (L64-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L64-L139)

```diff
-       const Th = bh && (0, xh.j)(bh),
-         Hh = null !== (Bh = null === Th || void 0 === Th ? void 0 : Th.syllableMs) && void 0 !== Bh ? Bh : xh.e,
-         mh = function(hh) {
-           const bh = [];
-           for (const xh of (0, Vh.Hc)(hh))
-             if ("string" === typeof xh)
-               for (const hh of xh.split(/(\s+)/)) {
-                 if ("" === hh) continue;
-                 if (/^\s+$/.test(hh)) {
-                   bh.push({
-                     kind: "space",
-                     text: hh
-                   });
-                   continue
-                 }
-                 if (!wh.test(hh)) {
- ... (60 more removed lines; see GitHub link above)
+       let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Om = new Set(mm.winnerIndices),
+         nm = new Set(mm.svpIndices),
+         gm = mm.players.map(((Qm, gm) => {
+           var Ym;
+           return {
+             ...Qm,
+             index: gm,
+             isLocal: null !== xm && Qm.id === xm,
+             isViewer: null !== Xm && Xm !== xm && Qm.id === Xm,
+             won: Om.has(gm),
+             isMvp: mm.mvpIndex === gm,
+             isSvp: nm.has(gm),
+             colour: mm.teams && null !== Qm.team && null !== (Ym = (0, am.Z)(Qm.team)) && void 0 !== Ym ? Ym : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L154` → after: `L43-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L43-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L43-L72) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L154)

```diff
-         blips: dh
+         cm = null !== (Qm = gm.find((mm => mm.isLocal))) && void 0 !== Qm ? Qm : null,
+         Km = mm.teams ? function(mm) {
+           const xm = new Map;
+           for (const am of mm) {
+             var Qm;
+             const mm = null !== (Qm = am.team) && void 0 !== Qm ? Qm : "";
+             let Xm = xm.get(mm);
+             void 0 === Xm && (Xm = {
+               team: mm,
+               colour: am.colour,
+               won: !1,
+               rows: []
+             }, xm.set(mm, Xm)), Xm.won ||= am.won, Xm.rows.push(am)
+           }
+           return [...xm.values()]
+         }(gm) : [{
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L161-L164` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L76-L86) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L161-L164)

```diff
-     function Sh(hh) {
-       if ("string" === typeof hh) return hh;
-       const bh = Ih.f.get().getCurrentLanguageCode();
-       return (0, dh.u)(bh, hh.translationKey, (0, dh.t)(hh.params, Jh.e.shown))
+     function Ym(mm, xm) {
+       switch (mm.outcome) {
+         case "coop":
+           return "coop";
+         case "draw":
+           return "draw";
+         case "noWinner":
+           return "over";
+         case "teamWin":
+           return null === xm ? "over" : xm.won ? "victory" : "defeat"
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L168-L173` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L90) · [Before (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L168-L173)

```diff
-       const bh = void 0 === hh.voice ? null : (0, xh.l)(hh.voice),
-         Bh = bh && (0, xh.j)(bh);
-       return {
-         plan: ph(Sh(hh.line), Bh),
-         synth: Bh
-       }
+       return mm.players.some((mm => null !== mm.place))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L177-L183` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L94-L95) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L177-L183)

```diff
-       const bh = [];
-       let Bh = [];
-       for (const [Vh, kh] of hh.entries()) {
-         var xh;
-         "space" === kh.kind && (" " !== kh.text || "icon" !== (null === (xh = hh[Vh + 1]) || void 0 === xh ? void 0 : xh.kind)) ? (Bh.length > 0 && bh.push(Bh), bh.push([kh]), Bh = []) : Bh.push(kh)
-       }
-       return Bh.length > 0 && bh.push(Bh), bh
+       var xm;
+       return !0 === mm.left ? mm.index + 1 : null !== (xm = mm.place) && void 0 !== xm ? xm : mm.index + 1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L185-L230` → after: `L97-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L97-L101) · [Before (L185-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L185-L230)

```diff
-   },
-   65989: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Jb
-     });
-     var xh = Bh(44647),
-       Vh = Bh(4609),
-       kh = Bh(10379),
-       Oh = Bh(10287);
-     const vh = kh.s.map((hh => {
-         const bh = (0, kh.o)(hh.source, hh.reach).map((hh => Oh.l[hh].id)),
-           Bh = "water" === hh.family;
-         return Object.freeze({
-           name: hh.kind,
-           family: hh.family,
-           reach: hh.reach,
- ... (30 more removed lines; see GitHub link above)
+     const ym = {
+       ids: [],
+       byId: {},
+       localId: null
+     };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L233` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L104-L106) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L233)

```diff
-       return bh && "water" === hh ? 2 : 0
+       var Qm, am;
+       const Om = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
+       return Om ? Object.entries((0, Xm.m)(Om)) : null !== (am = mm.cosmetics) && void 0 !== am ? am : []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L236-L247` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L109) · [Before (L236-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L236-L247)

```diff
-     function Wh() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Th() + 1,
-         bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.h,
-         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kh.d;
-       const xh = new Uint8Array(hh);
-       for (const kh of vh) {
-         const Oh = ("water" === kh.family ? 1 : 2) << 4,
-           vh = bh && "water" === kh.family ? 128 : 0,
-           Rh = Oh | vh | oh(kh.family, bh);
-         for (const bh of [kh.stillId, kh.sourceId]) bh < hh && (xh[bh] = Rh);
-         for (const bh of [kh.fallingId, ...kh.flowingIds]) bh < hh && (xh[bh] = Bh ? Oh | vh | 64 | ("flowing" !== (Vh = Zh.get(bh)).state ? 0 : 2 + Math.round(12 * Vh.distance / Vh.kind.reach)) : Rh)
-       }
+     function Fm(mm, xm) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L249` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L111-L112) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L249)

```diff
-       return xh
+       const am = null === (Qm = xm[mm.id]) || void 0 === Qm ? void 0 : Qm.cosmetics;
+       return am || (void 0 !== mm.cosmetics ? Object.fromEntries(mm.cosmetics) : void 0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L252-L326` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L115-L116) · [Before (L252-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L252-L326)

```diff
-     function Th() {
-       let hh = 0;
-       for (const bh of vh) hh = Math.max(hh, bh.stillId, bh.sourceId, bh.fallingId, ...bh.flowingIds);
-       return hh
-     }
-     var Hh = Bh(65985),
-       th = Bh(45776);
-     class fh {
-       constructor() {
-         this.bounds = new Int32Array(6 * th.g), this.next = new Float64Array(4 * th.g), this.sent = new Float64Array(4 * th.g), this.Iq = 0, this.midX = 0, this.midY = 0, this.midZ = 0
-       }
-       wW(hh, bh, Bh, xh, Vh) {
-         this.midX = hh + xh / 2, this.midY = bh + Vh / 2, this.midZ = Bh + xh / 2;
-         const kh = this.bounds;
-         for (let Oh = 0; Oh < kh.length; Oh += 6) kh[Oh] = kh[Oh + 1] = kh[Oh + 2] = 2147483647, kh[Oh + 3] = kh[Oh + 4] = kh[Oh + 5] = -2147483648
-       }
- ... (59 more removed lines; see GitHub link above)
+     function bm(mm, xm) {
+       return mm.advanced.map((mm => ({
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L328-L331` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L118-L123) · [Before (L328-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L328-L331)

```diff
-         life: [mh, mh],
-         lift: -24,
-         hold: .7
-       };
+         columns: mm.columns.filter((mm => xm.some((xm => {
+           var Qm;
+           return 0 !== (null !== (Qm = xm.stats[mm.key]) && void 0 !== Qm ? Qm : 0)
+         }))))
+       }))).filter((mm => mm.columns.length > 0))
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L334` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L126-L128) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L334)

```diff
-       return Math.sqrt(2 * (hh / 4 - wh) / 24)
+       var xm;
+       const Qm = null === (xm = mm.winningGroup) || void 0 === xm ? void 0 : xm.rows;
+       return mm.groups.every((mm => 1 === mm.rows.length)) && 1 === (null === Qm || void 0 === Qm ? void 0 : Qm.length) && !0 !== Qm[0].left ? Qm[0] : void 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L338-L339` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L133) · [Before (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L338-L339)

```diff
-       const bh = Oh.l[hh];
-       return 0 !== hh && !bh.model && !bh.DW && !bh.transTex
+       return "coop" !== mm.outcome
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L341-L352` → after: `L135-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L135-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L135-L145) · [Before (L341-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L341-L352)

```diff
-     const ph = [(0, Hh.k)(0, ...lh), (0, Hh.k)(.35, [228, 92, 24], [220, 84, 22]), (0, Hh.k)(.85, [206, 70, 18], [198, 64, 16]), (0, Hh.k)(1, [196, 62, 16], [188, 56, 14])],
-       dh = {
-         ...Ch,
-         ramp: ph,
-         size: [.09, .12],
-         life: [.8, 1.4],
-         shrinkFrom: .82
-       },
-       Ih = [0, 0, 0];
-     var Jh = function(hh) {
-       return hh[hh.Free = 0] = "Free", hh[hh.Hanging = 1] = "Hanging", hh[hh.Falling = 2] = "Falling", hh
-     }(Jh || {});
+   },
+   10850: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Ym,
+       g: () => cm
+     });
+     var am = Qm(8563);
+     const Xm = "#35436e",
+       Om = 3,
+       nm = "#35436e",
+       gm = 4.5;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L354-L539` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L147-L148) · [Before (L354-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L354-L539)

```diff
-     function Sh() {
-       return {
-         xs: new Int32Array(Kh),
-         ys: new Int32Array(Kh),
-         zs: new Int32Array(Kh),
-         ceilings: new Uint16Array(Kh)
-       }
-     }
-     class ah {
-       constructor(hh, bh) {
-         this.lava = hh, this.fluidColumn = bh, this.hang = new Hh.i(ih, 4, Ih), this.land = new Hh.i(dh, 4, Ih), this.falls = Array.from({
-           length: 33
-         }, ((hh, bh) => new Hh.i(function(hh) {
-           if (0 === hh) return Yh;
-           const bh = Qh(hh) + .05;
-           return {
- ... (170 more removed lines; see GitHub link above)
+     function Ym(mm) {
+       return Km(mm, Xm, Om)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L552-L674` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L151-L152) · [Before (L552-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L552-L674)

```diff
-     function rh(hh, bh, Bh, xh) {
-       const Vh = bh - hh[0],
-         kh = function(hh) {
-           const bh = Math.abs(hh);
-           return bh <= 3 ? bh : 3 + (bh - 3) * (hh > 0 ? jh : Dh)
-         }(Bh - hh[1]),
-         Oh = xh - hh[2];
-       return Vh * Vh + kh * kh + Oh * Oh
-     }
-     const Uh = new Uint8Array(65536);
-     for (const Sb of function(hh) {
-         return vh.filter((bh => bh.family === hh)).flatMap((hh => [hh.stillId, hh.sourceId, hh.fallingId, ...hh.flowingIds]))
-       }("lava")) Uh[Sb] = 1;
-     class Ah {
-       constructor(hh) {
-         this.ear = hh, this.cubes = new Int32Array(3 * Ph).fill(2147483647), this.versions = new Float64Array(Ph).fill(-1), this.readAt = new Float64Array(Ph).fill(-1 / 0), this.counts = new Uint8Array(Ph), this.tops = new Int8Array(Ph * eh).fill(-1), this.ids = new Uint16Array(e … [truncated]
- ... (107 more removed lines; see GitHub link above)
+     function cm(mm) {
+       return Km(mm, nm, gm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L676-L769` → after: `L154-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L154-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L154-L165) · [Before (L676-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L676-L769)

```diff
-     var Mh = Bh(14148);
-     const Eh = [.5, .75],
-       uh = [.9, 1.1],
-       hb = qh.l.DH * qh.l.playerEyeToHeightRatio;
-     class bb {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xb;
-         this.localPlayerId = hh, this.ambientLoops = bh, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
-           [0, 0, 0],
-           [0, 0, 0]
-         ], this.ear = [0, 0, 0], this.far = new Ah(this.ear), this.nearest = [0, 0, 0], this.nearestSq = ch, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], th … [truncated]
-           cell: [0, 0, 0],
-           id: 0
-         }, this.popAt = [0, 0, 0], this.popSettings = {
-           AB: this.popAt,
-           maxHearDist: 6,
- ... (78 more removed lines; see GitHub link above)
+ 
+     function Km(mm, xm, Qm) {
+       const Xm = ym((0, am.e)(xm)),
+         Om = mm => {
+           return xm = ym(mm), am = Xm, (Math.max(xm, am) + .05) / (Math.min(xm, am) + .05) >= Qm;
+           var xm, am
+         },
+         nm = (0, am.e)(mm);
+       if (Om(nm)) return mm;
+       for (let gm = 5; gm < 100; gm += 5) {
+         const mm = (0, am.e)((0, am.g)(nm.map((mm => mm + (255 - mm) * gm / 100))));
+         if (Om(mm)) return (0, am.g)(mm)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L777-L778` → after: `L170-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L170-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L170-L175) · [Before (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L777-L778)

```diff
-     function xb() {
-       return !0
+     function ym(mm) {
+       const [xm, Qm, am] = mm.map((mm => {
+         const xm = mm / 255;
+         return xm <= .03928 ? xm / 12.92 : ((xm + .055) / 1.055) ** 2.4
+       }));
+       return .2126 * xm + .7152 * Qm + .0722 * am
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L781-L782` → after: `L192-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L192-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L192-L229) · [Before (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L781-L782)

```diff
-     function Vb(hh, bh, Bh, xh) {
-       return (hh - xh[0]) ** 2 + (bh - xh[1]) ** 2 + (Bh - xh[2]) ** 2
+     function ym(mm) {
+       let {
+         title: xm,
+         owner: Qm,
+         goBack: am,
+         children: ym
+       } = mm;
+       const {
+         t: em
+       } = (0, gm.A)();
+       return (0, cm.c)(am), (0, Km.jsxs)("div", {
+         className: Xm()("MatchListPage", (0, Om.o)()),
+         children: [(0, Km.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, Km.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L785-L786` → after: `L232-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L232-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L232-L239) · [Before (L785-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L785-L786)

```diff
-     function kb(hh, bh) {
-       hh[0] = bh[0], hh[1] = bh[1], hh[2] = bh[2]
+     function em(mm) {
+       let {
+         children: xm
+       } = mm;
+       return (0, Km.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: xm
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L789-L790` → after: `L260-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L260-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L260-L292) · [Before (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L789-L790)

```diff
-     function Ob(hh, bh) {
-       vb(hh, bh[0] + .5, bh[1] + 1, bh[2] + .5)
+     function Fm(mm) {
+       let {
+         clips: xm,
+         saver: Qm,
+         goTo: nm,
+         openFullList: Ym
+       } = mm;
+       const {
+         t: cm
+       } = (0, Om.A)(), [Km, ym] = (0, am.useState)(!1), Fm = bm(xm);
+       if (0 === Fm.length) return null;
+       const Dm = Fm.length > Xm.d && !Km;
+       return (0, em.jsxs)("div", {
+         className: "ProfileMatchList PlayerProfileSavedMatches",
+         children: [(0, em.jsx)("div", {
+           className: "ProfileMatchListTitle SmallTextBold",
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L793-L794` → after: `L295-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L295-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L295-L299) · [Before (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L793-L794)

```diff
-     function vb(hh, bh, Bh, xh) {
-       hh[0] = bh, hh[1] = Bh, hh[2] = xh
+     function bm(mm) {
+       const {
+         removed: xm
+       } = (0, Km.o)();
+       return mm.filter((mm => !xm.has(mm.key)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L798-L799` → after: `L303-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L303-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L303-L384) · [Before (L798-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L798-L799)

```diff
-       let [bh, Bh] = hh;
-       return bh + Math.random() * (Bh - bh)
+       let {
+         clips: xm,
+         saver: Qm,
+         goTo: Xm
+       } = mm;
+       const {
+         t: Fm,
+         selectedLanguage: bm
+       } = (0, Om.A)(), [Vm, Dm] = (0, am.useState)(new Set), [um] = (0, am.useState)(Date.now), Pm = (0, Om.n)(bm.code, "homePage:profileTimeAgo");
+       return (0, em.jsx)("div", {
+         className: "MatchHistoryRows",
+         children: xm.map((mm => {
+           const xm = (0, ym.u)(mm.game);
+           return (0, em.jsxs)("div", {
+             className: "SavedMatchRow",
+             children: [(0, em.jsxs)("button", {
+ ... (66 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L801-L862` → after: `L386-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L386-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L386-L410) · [Before (L801-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L801-L862)

```diff
-     const Rb = 17,
-       nb = Math.ceil(4.25),
-       ob = 64,
-       Wb = 6 - .3 * Math.SQRT2,
-       Tb = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
-         ],
-         alpha: 1,
-         size: [.05, .09],
-         life: [1.2, 2.2],
-         power: [.5, 1],
-         lift: -.1,
-         spread: .3,
-         count: 1,
- ... (46 more removed lines; see GitHub link above)
+   },
+   10956: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Zm
+     });
+     Qm(10823);
+     var am = Qm(54),
+       Xm = Qm(2014),
+       Om = Qm(10926),
+       nm = Qm(2695),
+       gm = Qm(1351),
+       Ym = Qm(1469),
+       cm = Qm(1835),
+       Km = Qm(1949),
+       ym = Qm(2007),
+       em = Qm(1934),
+ ... (9 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L864-L865` → after: `L412-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L412-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L412-L499) · [Before (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L864-L865)

```diff
-     function lb(hh, bh) {
-       return Math.ceil((bh * hh.life[1] + 1) * hh.count)
+     function Zm() {
+       var mm;
+       const {
+         t: xm
+       } = (0, Ym.A)(), Qm = (0, ym.useNavigatePreserveSearch)(), Zm = (0, Xm.s)(), {
+         urlId: km = ""
+       } = (0, Xm.C)(), {
+         userContext: om,
+         isUserContextUpdating: Sm
+       } = (0, bm.d)(), [Tm, rm] = (0, am.useState)({
+         status: "loading"
+       }), [dm, sm] = (0, am.useState)(0), Gm = (0, Om.o)().version, fm = (0, am.useRef)(null);
+       (0, am.useEffect)((() => {
+         nm.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), gm.d.close({
+ ... (72 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L867-L870` → after: `L501-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L501-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L501-L517) · [Before (L867-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L867-L870)

```diff
-     const Cb = lb(Tb, 4),
-       ib = lb(Hb, .5),
-       Yb = lb(tb, .5),
-       Qb = lb(fb, .6);
+   },
+   10860: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Vm,
+       h: () => bm,
+       k: () => Fm,
+       n: () => ym,
+       p: () => em
+     });
+     var am = Qm(10870),
+       Xm = Qm(433),
+       Om = Qm(1994),
+       nm = Qm(102),
+       gm = Qm(1397),
+       Ym = Qm(10867);
+     const cm = "~potg",
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L872-L873` → after: `L519-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L519-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L519-L524) · [Before (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L872-L873)

```diff
-     function Lb(hh, bh, Bh, xh, Vh, kh, Oh) {
-       hh.xs[bh] = Bh, hh.ys[bh] = xh, hh.zs[bh] = Vh, hh.blockIds[bh] = kh, hh.surfaceYs[bh] = Oh
+     function ym(mm, xm) {
+       const {
+         from: Qm,
+         followEntityId: Xm
+       } = xm, Om = null !== Xm && am.e.test(Xm) ? `~${Xm}` : "";
+       return "start" === Qm ? "" === Om ? mm : `${mm}${Km}${Om}` : `${mm}${cm}${Om}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L877-L914` → after: `L528-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L528-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L528-L539) · [Before (L877-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L877-L914)

```diff
-       return {
-         xs: new Int32Array(ob),
-         ys: new Int32Array(ob),
-         zs: new Int32Array(ob),
-         blockIds: new Uint16Array(ob),
-         surfaceYs: new Float32Array(ob)
-       }
-     }
-     class db {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = hh, this.sounds = bh, this.lava = Uh, this.fluidColumn = Wh(), this.embers = new Hh.i(Tb, Cb, Xb), this.pops = new Hh.i(Hb, ib, Kb), this.popSmoke = new Hh.i(tb, Yb, mb), this.smoke = new Hh.i(fb, Qb, wb), this.drips = new ah(this.lava, this.fluidColu … [truncated]
-       }
-       get sourceCount() {
-         return this.count
-       }
- ... (22 more removed lines; see GitHub link above)
+       const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
+       return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
+         const xm = mm.includes(Km),
+           Qm = xm ? Km : cm,
+           Xm = mm.indexOf(Qm),
+           Om = Xm < 0 ? mm : mm.slice(0, Xm);
+         if (!(0, am.j)(Om)) return null;
+         if (Xm < 0) return {
+           key: Om,
+           start: {
+             from: "start",
+             followEntityId: null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L916-L962` → after: `L541-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L541-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L541-L547) · [Before (L916-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L916-L962)

```diff
-         }
-         const vh = Math.min(bh, 250) / 1e3;
-         this.emit(hh, vh, Bh), Vh && this.drips.update(hh, vh, this.frame)
-       }
-       dispose(hh) {
-         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(hh)
-       }
-       reset(hh) {
-         var bh, Bh;
-         this.lights.clear(hh), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (bh = this.eye) || void 0 === bh || bh … [truncated]
-       }
-       startSweep(hh) {
-         var bh;
-         this.x0 = Math.floor(hh[0]) - 8, this.y0 = Math.floor(hh[1]) - 5, this.z0 = Math.floor(hh[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = hh[0], this.ear[1] = hh[1] + hb, this.ear[2] = hh[2], this.feetY = hh[1], this.band = 0, this.lights.wW(t … [truncated]
-       }
-       sweepBand(hh) {
- ... (31 more removed lines; see GitHub link above)
+         };
+         const nm = mm.slice(Xm + Qm.length);
+         return "" === nm || nm.startsWith("~") ? {
+           key: Om,
+           start: {
+             from: xm ? "start" : "playOfTheGame",
+             followEntityId: am.e.test(nm.slice(1)) ? nm.slice(1) : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L964-L982` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L549-L550) · [Before (L964-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L964-L982)

```diff
-         }
-         var Th, Hh, th;
-         (this.band++, 4 === this.band) && (this.lights.finish(hh), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, ob), this.next = this.live, this.live = xh, this.nearCount = Math.min(this.nearSeen, ob), this.nearNext = this.nearLive, this.nearLive = Vh, this.dri … [truncated]
-       }
-       emit(hh, bh, Bh) {
-         const xh = this.count;
-         if (0 === xh) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
-         var Vh;
-         (this.emberBudget = Ib(this.emberBudget, xh, 3, 4, bh), this.popBudget = Ib(this.popBudget, this.nearCount, 14, .5, bh), this.smokeBudget = Ib(this.smokeBudget, xh, 6, .6, bh), Bh && this.emberBudget >= 1 && this.pickCell(hh, this.live, xh, 0) && this.embers.emit(hh, this … [truncated]
-       }
-       pickCell(hh, bh, Bh, xh) {
-         const Vh = Math.floor(Math.random() * Bh),
-           kh = bh.xs[Vh],
-           Oh = bh.ys[Vh],
-           vh = bh.zs[Vh];
-         if (hh.getBlockId(kh, Oh, vh) !== bh.blockIds[Vh] || 0 !== hh.getBlockId(kh, Oh + 1, vh)) return !1;
- ... (3 more removed lines; see GitHub link above)
+         } : null
+       }(mm))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L985-L986` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L553-L554) · [Before (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L985-L986)

```diff
-     function Ib(hh, bh, Bh, xh, Vh) {
-       return Math.min(hh + Math.min(bh / Bh, xh) * Vh, 2)
+     function Fm() {
+       return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L989-L1000` → after: `L557-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L557-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L557-L571) · [Before (L989-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L989-L1000)

```diff
-     function Jb(hh, bh) {
-       let Bh;
-       const Vh = new db(hh, new bb(hh, bh));
-       return {
-         onCreate(hh) {
-           Bh = hh, (0, xh.c)() && Vh.drawNoParticles()
-         },
-         onAfterRender(hh) {
-           Vh.onAfterRender(Bh, hh)
-         },
-         onClose() {
-           Vh.dispose(Bh)
+     function bm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
+       if (null === xm) return mm;
+       const Qm = new URL(mm, window.location.origin);
+       return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
+     }
+     async function Vm(mm) {
+       (0, Ym.l)(Ym.d.matchDownloading);
+       try {
+         return {
+           bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
+           source: {
+             fileName: mm.slice(mm.lastIndexOf("/") + 1),
+             matchKey: mm
+           }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1005` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L583) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1005)

```diff
-   65985: (hh, bh, Bh) => {
+   10867: (mm, xm, Qm) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1007-L1009` → after: `L585-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L585-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L585-L588) · [Before (L1007-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1007-L1009)

```diff
-       e: () => xh,
-       i: () => vh,
-       k: () => Vh
+       d: () => nm,
+       h: () => cm,
+       l: () => Km,
+       o: () => Ym
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1011` → after: `L590-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L590-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L590-L702) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1011)

```diff
-     const xh = 1 / .6;
+     var am = Qm(23);
+     const Xm = 1500,
+       Om = 1e3,
+       nm = {
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
+         },
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
+         },
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
+         },
+ ... (97 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1013-L1018` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L704-L705) · [Before (L1013-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1013-L1018)

```diff
-     function Vh(hh, bh, Bh) {
-       return {
-         at: hh,
-         colours: [bh, Bh],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function Ym(mm) {
+       return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1025-L1104` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L709) · [Before (L1025-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1025-L1104)

```diff
-       const [
-         [bh, Bh, xh],
-         [Vh, kh, Oh]
-       ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
-         minColor: [bh, Bh, xh, vh],
-         maxColor: [Vh, kh, Oh, Zh]
-       }, nh = [{
-         timeFraction: 0,
-         ...Rh
-       }];
-       return hh.hold && nh.push({
-         timeFraction: hh.hold,
-         ...Rh
-       }), nh.push({
-         timeFraction: 1,
-         minColor: [bh, Bh, xh, 0],
- ... (64 more removed lines; see GitHub link above)
+       am.k.LK("hideBottomMessage", mm.text)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1115-L1117` → after: `L712-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L712-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L712-L719) · [Before (L1115-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1115-L1117)

```diff
-     function Oh() {
-       return "undefined" !== typeof window && (hh = (0, Vh.isMobile)(), bh = (0, xh.e)(), hh && null !== bh && kh.has(bh));
-       var hh, bh
+     function Km(mm) {
+       var xm;
+       const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
+       am.k.LK("showBottomMessage", {
+         message: mm.text,
+         timeoutLength: Qm,
+         type: mm.type
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1120-L1135` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L722) · [Before (L1120-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1120-L1135)

```diff
-   65994: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Zh,
-       h: () => vh
-     });
-     var xh = Bh(10287),
-       Vh = Bh(10330),
-       kh = Bh(10336);
-     const Oh = Vh.k.map((hh => {
-       let {
-         dx: bh,
-         dz: Bh
-       } = hh;
-       return [bh, 0, Bh]
-     }));
- 
+   8563: (mm, xm, Qm) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1137-L1138` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L724) · [Before (L1137-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1137-L1138)

```diff
-       const bh = xh.l[hh];
-       return !!bh && hh !== xh.d && !bh.model && !bh.DW && !1 !== bh.solid && !bh.QG
+       return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1140-L1164` → after: `L726-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L726-L728) · [Before (L1140-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1140-L1164)

```diff
-     class Zh {
-       constructor(hh) {
-         this.model = hh, this.reshapeOffsets = [...Oh, [0, -1, 0]]
-       }
-       handles(hh) {
-         const bh = xh.l[hh];
-         return (null === bh || void 0 === bh ? void 0 : bh.model) === this.model && void 0 !== bh.attachedTop
-       }
-       affects(hh) {
-         return this.handles(hh) || vh(hh) || (0, kh.s)(xh.l[hh])
-       }
-       shape(hh, bh, Bh, Oh, Zh) {
-         let Rh = this.handles(hh(bh, Bh + 1, Oh)) ? Vh.h : 0;
-         return Vh.k.forEach(((Zh, nh) => {
-           let {
-             dx: oh,
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Xm(mm) {
+       return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1167` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L735) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1167)

```diff
-   8454: (hh, bh, Bh) => {
+   10870: (mm, xm, Qm) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1171-L1173` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L740) · [Before (L1171-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1171-L1173)

```diff
-       i: () => kh,
-       j: () => Zh,
-       l: () => Oh
+       j: () => em
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1175-L1314` → after: `L742-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L742-L744) · [Before (L1175-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1175-L1314)

```diff
-     const xh = ["sine", "triangle", "square", "sawtooth"],
-       Vh = 55,
-       kh = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     const am = {
+       reason: "matchNotKept"
+     };
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1317` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L747) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1317)

```diff
-       return "string" !== typeof hh ? hh : Object.hasOwn(kh, hh) ? kh[hh] : null
+       return "object" === typeof mm && null !== mm && mm.reason === am.reason
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1320-L1321` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L754-L755) · [Before (L1320-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1320-L1321)

```diff
-     function vh(hh, bh, Bh) {
-       return Math.min(Bh, Math.max(bh, hh))
+     function cm(mm) {
+       return "string" === typeof mm && Ym.test(mm)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L1325-L1346` → after: `L762-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/133.js#L762-L764) · [Before (L1325-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/133.js#L1325-L1346)

```diff
-       const bh = vh(hh.durationMs, 10, 500),
-         Bh = vh(hh.attackMs, 0, bh),
-         {
-           intonation: Vh
-         } = hh;
-       return {
-         waveform: xh.includes(hh.waveform) ? hh.waveform : "sine",
-         pitchHz: vh(hh.pitchHz, 20, 4e3),
-         glideSemitones: vh(hh.glideSemitones, -24, 24),
-         durationMs: bh,
-         attackMs: Bh,
-         releaseMs: vh(hh.releaseMs, 0, bh - Bh),
-         lowpassHz: null === hh.lowpassHz ? null : vh(hh.lowpassHz, 20, 2e4),
-         volume: vh(hh.volume, 0, 2),
-         intonation: {
-           variationSemitones: vh(Vh.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       return cm(mm) || function(mm) {
+         return "string" === typeof mm && ym.test(mm)
+       }(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L13)

```diff
-   8465: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       Howl: () => Vh.Howl,
-       Howler: () => Vh.Howler,
-       howlerOutput: () => Zh,
-       howlerResumed: () => ih,
-       musicOutput: () => wh,
-       readyAudioContext: () => Qh,
-       resumeHowler: () => Ch,
-       whenAudioOutput: () => fh
+   8583: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Um,
+       i: () => hm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L9-L28) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L15-L19)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
-     const vh = Vh.Howler,
-       Zh = vh;
+     var am = Qm(8591),
+       Xm = Qm(454);
+     const Om = 120,
+       nm = 260,
+       gm = 1.15,
+       Ym = 1.2,
+       cm = 2,
+       Km = 1.08,
+       ym = .8,
+       em = .95,
+       Fm = 8,
+       bm = "[\"')\\]\u300d\u300f\uff09]*",
+       Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
+       Dm = new RegExp(`[?\uff1f]${bm}$`),
+       um = new RegExp(`[!\uff01]${bm}$`),
+       Pm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L30-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L30-L207) · [Before (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L21-L29)

```diff
-     function Rh() {
-       var hh, bh;
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
-       const Bh = navigator.audioSession;
-       let xh;
-       "auto" === (null === Bh || void 0 === Bh ? void 0 : Bh.type) && (Bh.type = "ambient");
-       try {
-         xh = new AudioContext({
-           sampleRate: 44100
+     function km(mm) {
+       let xm = 2166136261;
+       for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
+       return (xm >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function om(mm) {
+       var xm;
+       if (Jm.test(mm)) return 1;
+       const Qm = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         am = Qm.replace(/[^0-9]/g, "");
+       if (am.length > 0 && !/\p{L}/u.test(Qm)) return Math.min(am.length, 4);
+       const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
+       if (0 === Xm.length) {
+         var Om, nm;
+         const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L209-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L209-L246) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       Ym = new Map;
+     for (const fx of gm) Ym.set(fx.sourceId, Object.freeze({
+       kind: fx,
+       state: "source",
+       distance: 0
+     })), Ym.set(fx.fallingId, Object.freeze({
+       kind: fx,
+       state: "falling",
+       distance: 0
+     })), fx.flowingIds.forEach(((mm, xm) => {
+       Ym.set(mm, Object.freeze({
+         kind: fx,
+         state: "flowing",
+         distance: xm + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L34-L35` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L248-L249) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L34-L35)

```diff
-       const Vh = xh.createGain();
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       var Xm;
+       return am
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L37-L47` → after: `L251-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L251-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L251-L774) · [Before (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L37-L47)

```diff
-     vh._mobileUnloaded = !0;
-     const nh = vh.volume.bind(Vh.Howler);
-     vh.volume = function() {
-       return Rh(), nh(...arguments)
-     };
-     const oh = vh.mute.bind(Vh.Howler);
-     vh.mute = hh => (Rh(), oh(hh));
-     const Wh = Vh.Howl.prototype,
-       Th = Wh.init;
-     Wh.init = function(hh) {
-       return Rh(), Th.call(this, hh)
+ 
+     function Fm() {
+       let mm = 0;
+       for (const xm of gm) mm = Math.max(mm, xm.stillId, xm.sourceId, xm.fallingId, ...xm.flowingIds);
+       return mm
+     }
+     var bm = Qm(65747),
+       Vm = Qm(45687);
+     class Dm {
+       constructor() {
+         this.bounds = new Int32Array(6 * Vm.k), this.next = new Float64Array(4 * Vm.k), this.sent = new Float64Array(4 * Vm.k), this.dN = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       yy(mm, xm, Qm, am, Xm) {
+         this.midX = mm + am / 2, this.midY = xm + Xm / 2, this.midZ = Qm + am / 2;
+         const Om = this.bounds;
+         for (let nm = 0; nm < Om.length; nm += 6) Om[nm] = Om[nm + 1] = Om[nm + 2] = 2147483647, Om[nm + 3] = Om[nm + 4] = Om[nm + 5] = -2147483648
+ ... (508 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L49-L50` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L776-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L776-L795) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L49-L50)

```diff
-     let Hh = [];
-     const th = vh._setup;
+ 
+     function Xx() {
+       return !0
+     }
+ 
+     function Ox(mm, xm, Qm, am) {
+       return (mm - am[0]) ** 2 + (xm - am[1]) ** 2 + (Qm - am[2]) ** 2
+     }
+ 
+     function nx(mm, xm) {
+       mm[0] = xm[0], mm[1] = xm[1], mm[2] = xm[2]
+     }
+ 
+     function gx(mm, xm) {
+       Yx(mm, xm[0] + .5, xm[1] + 1, xm[2] + .5)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L53` → after: `L798-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L798-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L798-L873) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L53)

```diff
-       vh.ctx && vh.masterGain ? hh() : Hh.push(hh)
+       let [xm, Qm] = mm;
+       return xm + Math.random() * (Qm - xm)
+     }
+     const cx = 17,
+       Kx = Math.ceil(4.25),
+       yx = 64,
+       ex = 6 - .3 * Math.SQRT2,
+       Fx = {
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L57-L59` → after: `L877-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L877-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L877-L891) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L57-L59)

```diff
-       for (; vh._html5AudioPool.length < vh.html5PoolSize;) {
-         const hh = new Audio;
-         hh._unlocked = !0, vh._releaseHtml5Audio(hh)
+       return {
+         xs: new Int32Array(yx),
+         ys: new Int32Array(yx),
+         zs: new Int32Array(yx),
+         blockIds: new Uint16Array(yx),
+         surfaceYs: new Float32Array(yx)
+       }
+     }
+     class dx {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = mm, this.sounds = xm, this.lava = Lm, this.fluidColumn = em(), this.embers = new bm.g(Fx, Zx, ux), this.pops = new bm.g(bx, kx, Px), this.popSmoke = new bm.g(Vx, ox, tx), this.smoke = new bm.g(Dx, Sx, Jx), this.drips = new hm(this.lava, this.fluidColu … [truncated]
+       }
+       get sourceCount() {
+         return this.count
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L61-L63` → after: `L893-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L893-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L893-L912) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L61-L63)

```diff
-       for (const bh of vh._howls)
-         if (!bh._webAudio)
-           for (const Bh of bh._getSoundIds()) {
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
+       }
+       onAfterRender(mm, xm) {
+         this.frame++;
+         const Qm = mm.particlesEnabled();
+         if (!Qm && !this.sounds) return void this.reset(mm);
+         const am = this.eye;
+         am && (this.lavaNear || am.busy) && am.update(mm, performance.now()) && (this.lastSweepMs = -1 / 0);
+         const Xm = Qm && this.drawsParticles;
+         if (this.dripping && !Xm && this.drips.reset(), this.dripping = Xm, this.band < 4) {
+           var Om;
+           if (this.sweepBand(mm), xm >= 50) null === (Om = this.sounds) || void 0 === Om || Om.readAhead(mm, performance.now())
+         } else {
+           const xm = performance.now();
+           if (xm - this.lastSweepMs >= 500) {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L65-L66` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L914) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L65-L66)

```diff
-             const xh = null === (hh = bh._soundById(Bh)) || void 0 === hh ? void 0 : hh._node;
-             xh && !xh._unlocked && (xh._unlocked = !0, xh.load())
+             null === (nm = this.sounds) || void 0 === nm || nm.readAhead(mm, xm)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L68-L87` → after: `L916-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L916-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L916-L943) · [Before (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L68-L87)

```diff
-     }
-     vh._setup = function() {
-       if (null === th || void 0 === th || th.call(this), vh.ctx && vh.masterGain && Hh.length > 0) {
-         const bh = Hh;
-         Hh = [];
-         for (const Bh of bh) try {
-           Bh()
-         } catch (hh) {
-           console.error("Audio output waiter failed", hh)
-         }
-       }
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
-       const hh = vh.ctx;
-       if (vh._audioUnlocked || !hh) return;
-       vh.autoUnlock = !1;
-       const bh = hh.createBuffer(1, 1, 22050);
- ... (4 more removed lines; see GitHub link above)
+         }
+         const gm = Math.min(xm, 250) / 1e3;
+         this.emit(mm, gm, Qm), Xm && this.drips.update(mm, gm, this.frame)
+       }
+       dispose(mm) {
+         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(mm)
+       }
+       reset(mm) {
+         var xm, Qm;
+         this.lights.clear(mm), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (xm = this.eye) || void 0 === xm || xm … [truncated]
+       }
+       startSweep(mm) {
+         var xm;
+         this.x0 = Math.floor(mm[0]) - 8, this.y0 = Math.floor(mm[1]) - 5, this.z0 = Math.floor(mm[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = mm[0], this.ear[1] = mm[1] + xx, this.ear[2] = mm[2], this.feetY = mm[1], this.band = 0, this.lights.yy(t … [truncated]
+       }
+       sweepBand(mm) {
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L89-L94` → after: `L945-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L945-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L945-L962) · [Before (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L89-L94)

```diff
-           if (vh._audioUnlocked) return;
-           null === (xh = vh._autoResume) || void 0 === xh || xh.call(vh);
-           const Vh = hh.createBufferSource();
-           Vh.buffer = bh, Vh.connect(hh.destination), Vh.start(0), hh.resume().catch((() => {})), Vh.onended = () => {
-             Vh.disconnect(0), vh._audioUnlocked = !0, Bh.abort();
-             for (const hh of vh._howls) hh._emit("unlock")
+           const cm = xm[Dm];
+           if (0 === cm) continue;
+           this.lavaSeen = !0;
+           const Km = nm + Dm % cx,
+             Fm = Qm[Dm],
+             bm = Ym + Math.floor(Dm / cx);
+           if (this.lights.add(Km, gm, Fm, bm), this.dripping && this.drips.consider(mm, Km, Fm, bm), !mm.isBlockInLoadedChunk(Km, Fm + 1, bm) || 0 !== mm.getBlockId(Km, Fm + 1, bm)) continue;
+           null === (em = this.sounds) || void 0 === em || em.offer(Km, Fm, bm, cm), this.seen++;
+           const Vm = this.seen <= yx ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             um = Fm + 1 - (ym ? (15 & this.fluidColumn[cm]) / 16 : 0);
+           Vm < yx && Tx(am, Vm, Km, Fm, bm, cm, um);
+           const Pm = Km + .5 - Om[0],
+             tm = bm + .5 - Om[2],
+             Jm = Math.max(Math.abs(um - Om[1]), Math.abs(um - this.feetY));
+           if (Pm * Pm + Jm * Jm + tm * tm <= ex * ex) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L97-L98` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L996-L997) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L97-L98)

```diff
-         Zh = () => {
-           Xh(), Vh()
+         onAfterRender(mm) {
+           Xm.onAfterRender(Qm, mm)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L100-L115` → after: `L999-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L999-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L999-L1007) · [Before (L100-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L100-L115)

```diff
-         Rh = bh => {
-           if (Xh(), "inTap" === xh) {
-             if ("running" === hh.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Vh()
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
-             xh = "inTap", Vh()
-           })))
-         };
-       for (const kh of ["touchstart", "touchend"]) document.addEventListener(kh, Zh, {
-         capture: !0,
-         signal: Bh.signal
-       });
-       for (const kh of Oh.b) document.addEventListener(kh, Rh, {
-         capture: !0,
-         signal: Bh.signal
-       })
+         onClose() {
+           Xm.dispose(Qm)
+         }
+       }
+     }
+   },
+   65763: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => bm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L117-L118` → after: `L1009-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1009-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1009-L1114) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L117-L118)

```diff
-     let Kh = 0;
-     const mh = null === (xh = vh._autoSuspend) || void 0 === xh ? void 0 : xh.bind(Vh.Howler);
+     const am = "skyblockLoot";
+     var Xm = Qm(3256),
+       Om = Qm(4797);
+ 
+     function nm(mm, xm) {
+       return [{
+         timeFraction: 0,
+         minColor: [255 * mm[0], 255 * mm[1], 255 * mm[2], 1],
+         maxColor: [255 * xm[0], 255 * xm[1], 255 * xm[2], 1]
+       }, {
+         timeFraction: 1,
+         minColor: [0, 0, 0, 1]
+       }]
+     }
+     const gm = [0, 0, 0],
+       Ym = {
+ ... (90 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L121-L131` → after: `L1117-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1117-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1117-L1121) · [Before (L121-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L121-L131)

```diff
-       Qh();
-       const {
-         ctx: hh,
-         masterGain: bh
-       } = vh;
-       return hh && bh ? {
-         ctx: hh,
-         destination: bh,
-         holdAwake: hh => {
-           var bh, Bh;
-           (Kh += hh ? 1 : -1, hh) ? null === (bh = vh._autoResume) || void 0 === bh || bh.call(vh): null === (Bh = vh._autoSuspend) || void 0 === Bh || Bh.call(vh)
+       let mm, xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.h;
+       const Qm = new Fm(xm);
+       return {
+         onCreate(xm) {
+           mm = xm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L133-L144` → after: `L1123-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1123-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1123-L1127) · [Before (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L133-L144)

```diff
-         sleep: () => {
-           var bh;
-           if (Kh > 0 || "suspending" === vh.state || "running" !== hh.state) return;
-           lh(), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh);
-           const Bh = vh._suspendTimer;
-           if (null === Bh || void 0 === Bh) return;
-           clearTimeout(Bh), vh._suspendTimer = null, vh.state = "suspending";
-           const xh = () => {
-             var hh, bh;
-             (vh.state = "suspended", vh._resumeAfterSuspend) && (delete vh._resumeAfterSuspend, null === (hh = vh._autoResume) || void 0 === hh || hh.call(vh), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh))
-           };
-           hh.suspend().then(xh, xh)
+         onReceivedMessageFromServer(xm, Xm) {
+           xm === am && Qm.Dy(mm, Xm)
+         },
+         Py() {
+           Qm.Py(mm)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L146-L147` → after: `L1129-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1129-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1129-L1132) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L146-L147)

```diff
-         wake: Ch
-       } : null
+         onClose() {
+           Qm.dispose()
+         }
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L150-L151` → after: `L1143-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1143-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1143-L1148) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L150-L151)

```diff
-     function lh() {
-       vh._suspendTimer && (clearTimeout(vh._suspendTimer), vh._suspendTimer = null)
+     function Xm(mm, xm, Qm) {
+       return {
+         at: mm,
+         colours: [xm, Qm],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L154-L158` → after: `L1154-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1154-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1154-L1233) · [Before (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L154-L158)

```diff
-     function Ch() {
-       const hh = vh.ctx;
-       if (hh && "running" !== hh.state) {
-         if ("suspending" === vh.state) return vh._resumeAfterSuspend = !0, void hh.resume().catch((() => {}));
-         lh(), hh.resume().then(Yh, (() => {}))
+     function nm(mm) {
+       const [
+         [xm, Qm, am],
+         [Xm, Om, nm]
+       ] = mm.colours, [gm, Ym] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, cm = {
+         minColor: [xm, Qm, am, gm],
+         maxColor: [Xm, Om, nm, Ym]
+       }, Km = [{
+         timeFraction: 0,
+         ...cm
+       }];
+       return mm.hold && Km.push({
+         timeFraction: mm.hold,
+         ...cm
+       }), Km.push({
+         timeFraction: 1,
+ ... (64 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L163` → after: `L1246-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1246-L1247) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L163)

```diff
-       "suspending" !== vh.state ? Yh() : vh._resumeAfterSuspend = !0
+       return "undefined" !== typeof window && (mm = (0, Xm.isMobile)(), xm = (0, am.d)(), mm && null !== xm && Om.has(xm));
+       var mm, xm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L166-L170` → after: `L1266-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1266-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1266-L1268) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L166-L170)

```diff
-     function Yh() {
-       var hh;
-       vh.state = "running";
-       for (const bh of vh._howls) bh._emit("resume");
-       null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
+     function gm(mm) {
+       const xm = am.k[mm];
+       return !!xm && mm !== am.d && !xm.model && !xm.ly && !1 !== xm.solid && !xm.pE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L173-L175` → after: `L1446-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1446-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1446-L1476) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/134.js#L173-L175)

```diff
-     function Qh() {
-       var hh;
-       (vh.volume(), vh.ctx && vh.autoUnlock) && (null === (hh = vh._unlockAudio) || void 0 === hh || hh.call(vh))
+     function nm(mm) {
+       return "string" !== typeof mm ? mm : Object.hasOwn(Om, mm) ? Om[mm] : null
+     }
+ 
+     function gm(mm, xm, Qm) {
+       return Math.min(Qm, Math.max(xm, mm))
+     }
+ 
+     function Ym(mm) {
+       const xm = gm(mm.durationMs, 10, 500),
+         Qm = gm(mm.attackMs, 0, xm),
+         {
+           intonation: Xm
+         } = mm;
+       return {
+         waveform: am.includes(mm.waveform) ? mm.waveform : "sine",
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [134, 135, 264];
+ export const ids = [135];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L17)

```diff
-   14125: (hh, bh, Bh) => {
-     async function xh(hh) {
-       const bh = await fetch(hh, {
-         priority: "low"
-       });
-       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
-       const Bh = bh.body.getReader();
-       for (; !(await Bh.read()).done;);
-     }
-     Bh.d(bh, {
-       c: () => xh
-     })
-   },
-   8465: (hh, bh, Bh) => {
+   8598: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L28-L30` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L15-L17) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/135.js#L28-L30)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L36` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L23) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/135.js#L36)

```diff
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L48` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L35) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/135.js#L48)

```diff
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L92` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L79) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/135.js#L92)

```diff
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L117` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L104) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/135.js#L117)

```diff
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L190` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L177) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/135.js#L190)

```diff
-     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [134, 136, 137];
+ export const ids = [135, 136, 266];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L106` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L4) · [Before (L4-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L106)

```diff
-   39497: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       countDecodesAs: () => Wh,
-       decodedAudio: () => Th
-     });
-     var xh = Bh(6461),
-       Vh = Bh(1876),
-       kh = Bh(8465);
-     const Oh = kh.Howler,
-       vh = new Map;
-     let Zh = 0;
-     const Rh = {
-         song: 0,
-         sound: 0
-       },
-       nh = new WeakMap,
- ... (87 more removed lines; see GitHub link above)
+   14101: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L111` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L9) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L111)

```diff
-       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
+       if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L116` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L14) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L116)

```diff
-       c: () => xh
+       b: () => am
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L119` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L17) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L119)

```diff
-   8465: (hh, bh, Bh) => {
+   8598: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L130-L132` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L28-L30) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L130-L132)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L138` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L36) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L138)

```diff
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L150` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L48) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L150)

```diff
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L194` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L92) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L194)

```diff
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L219` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L117) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L219)

```diff
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L292` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L190) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L292)

```diff
-     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L296` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L194) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L296)

```diff
-   14156: (hh, bh, Bh) => {
+   14123: (mm, xm, Qm) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L303` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L201) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L303)

```diff
-         Zh: Oh = () => !1
+         bQ: nm = () => !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L317` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L215) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L317)

```diff
-       e: () => xh
+       d: () => am
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L320` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L218) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L320)

```diff
-   14167: (hh, bh, Bh) => {
+   14132: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L322-L323` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L220) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L322-L323)

```diff
-       b: () => vh,
-       d: () => Oh,
+       e: () => gm,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L325` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L222-L223) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L325)

```diff
-       k: () => Vh
+       j: () => Om,
+       l: () => Xm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L378` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L276) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L378)

```diff
-   39501: (hh, bh, Bh) => {
+   14127: (mm, xm, Qm) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L380` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L278-L280) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L380)

```diff
-       c: () => xh
+       d: () => em,
+       f: () => Fm,
+       h: () => bm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L382-L392` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L282-L284) · [Before (L382-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L382-L392)

```diff
-     const xh = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
-   },
-   14162: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Wh,
-       c: () => Th,
-       f: () => Hh
-     });
-     var xh = Bh(19),
-       Vh = Bh(1230),
-       kh = Bh(14167),
+     var am = Qm(16),
+       Xm = Qm(1238),
+       Om = Qm(14132),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L394` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L286) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L394)

```diff
-       vh = Bh(913);
+       gm = Qm(922);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L398` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L290) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L398)

```diff
-           (0, Vh.e)(bh(), (() => {
+           (0, Xm.b)(xm(), (() => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L402` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L294) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L402)

```diff
-         kh = Oh.i.subscribe("appManagerUpdated|gameState", (bh => {
+         Om = nm.k.subscribe("appManagerUpdated|gameState", (xm => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L412` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L304) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L412)

```diff
-             return (0, Vh.h)(Bh) || "inGame" === Bh && !hh.settled
+             return (0, Xm.d)(Qm) || "inGame" === Qm && !mm.settled
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L319) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L427)

```diff
-           Oh.i.unsubscribe(kh)
+           nm.k.unsubscribe(Om)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L431-L433` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L323-L325) · [Before (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L431-L433)

```diff
-     const Rh = () => xh.d.get("gameState"),
-       nh = Zh(kh.h, Rh, vh.h),
-       oh = Zh(kh.k, Rh, vh.h),
+     const cm = () => am.e.get("gameState"),
+       Km = Ym(Om.j, cm, gm.d),
+       ym = Ym(Om.l, cm, gm.d),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L438` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L330) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L438)

```diff
-   14142: (hh, bh, Bh) => {
+   14111: (mm, xm, Qm) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L440` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L332) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L440)

```diff
-       c: () => vh,
+       d: () => gm,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L443-L446` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L335-L338) · [Before (L443-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L443-L446)

```diff
-     var xh = Bh(14148),
-       Vh = Bh(14125),
-       kh = Bh(8465),
-       Oh = Bh(14156);
+     var am = Qm(14117),
+       Xm = Qm(14101),
+       Om = Qm(8598),
+       nm = Qm(14123);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L459` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L351) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L459)

```diff
-           const Bh = vh((0, xh.r)(bh).src, hh.canPlay);
+           const Qm = gm((0, am.s)(xm).src, mm.canPlay);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L467` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L359) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L467)

```diff
-         const [nh, oh] = null !== (vh = [...xh.b].find((hh => {
+         const [Km, ym] = null !== (gm = [...am.d].find((mm => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L470` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L362) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L470)

```diff
-         }))) && void 0 !== vh ? vh : [void 0, []];
+         }))) && void 0 !== gm ? gm : [void 0, []];
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L475` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L367) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L475)

```diff
-         Rh.length > 0 && (0, Oh.e)(Rh, hh)
+         cm.length > 0 && (0, nm.d)(cm, mm)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L478-L479` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L370-L371) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L478-L479)

```diff
-       ...Bh(14162).b,
-       fetchFile: Vh.c,
+       ...Qm(14127).d,
+       fetchFile: Xm.b,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L483-L503` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L375-L385) · [Before (L483-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L483-L503)

```diff
-   39509: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => mh,
-       e: () => Xh,
-       h: () => fh
-     });
-     var xh = Bh(2275),
-       Vh = Bh(8465);
-     const kh = {
-         water: {
-           hz: 1600,
-           q: 1
-         },
-         lava: {
-           hz: 650,
-           q: .7
- ... (5 more removed lines; see GitHub link above)
+   14093: (mm, xm, Qm) => {
+     Qm.r(xm);
+     var am = Qm(1139),
+       Xm = Qm(14101),
+       Om = Qm(8598),
+       nm = Qm(14109),
+       gm = Qm(922),
+       Ym = Qm(14111),
+       cm = Qm(7856),
+       Km = Qm(14117),
+       ym = Qm(2294);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L508-L564` → after: `L389-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L389-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L389-L417) · [Before (L508-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/136.js#L508-L564)

```diff
-       Th = !1,
-       Hh = !1;
- 
-     function th(hh) {
-       return Math.min(2e4, hh.sampleRate / 2)
-     }
- 
-     function fh(hh) {
-       Th = hh, Kh()
-     }
- 
-     function Xh(hh) {
-       hh !== Hh && (0, xh.m)("audio") && (0, xh.h)("audio", "lava: muffle " + (hh ? "on" : "off")), Hh = hh, Kh()
-     }
- 
-     function Kh() {
- ... (41 more removed lines; see GitHub link above)
+       Vm = 0;
+ 
+     function Dm(mm, xm, Qm) {
+       if ("loaded" !== mm.state()) return void(Fm = {
+         volume: xm,
+         inputAt: Qm
+       });
+       if (Fm = null, (0, ym.d)(Qm)) return;
+       if (Vm = Qm, null !== bm && mm._playLock) return void(0, nm.f)(mm, .5 * xm, bm);
+       const am = (0, nm.e)(mm, .5 * xm);
+       bm = mm._playLock ? am : null, null !== bm && mm.once("resume", (() => {
+         (0, ym.d)(Vm) && (0, nm.f)(mm, 0, am)
+       }))
+     }(0, ym.t)(((mm, xm) => {
+       var Qm;
+       const Xm = em ??= function() {
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [134, 137];
+ export const ids = [135, 137, 138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L4)

```diff
-   39497: (hh, bh, Bh) => {
+   39471: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L11)

```diff
-     var xh = Bh(6461),
-       Vh = Bh(1876),
-       kh = Bh(8465);
+     var am = Qm(6644),
+       Xm = Qm(1117),
+       Om = Qm(8598);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L50)

```diff
-               Zh += kh - (null !== (xh = null === (Vh = vh.get(bh)) || void 0 === Vh ? void 0 : Vh.bytes) && void 0 !== xh ? xh : 0), vh.set(bh, {
+               Ym += Om - (null !== (am = null === (Xm = gm.get(xm)) || void 0 === Xm ? void 0 : Xm.bytes) && void 0 !== am ? am : 0), gm.set(xm, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L52)

```diff
-                 songBuffer: th(hh) ? Bh : null
+                 songBuffer: Vm(mm) ? Qm : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L67-L68` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L67-L68) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L67-L68)

```diff
-       return "song" === nh.get(hh) && (0, Vh.k)("userAgentData" in navigator, navigator.userAgent)
-     }(0, xh.h)(Th);
+       return "song" === Km.get(mm) && (0, Xm.i)("userAgentData" in navigator, navigator.userAgent)
+     }(0, am.g)(Fm);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L106` → after: `L106-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L106-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L106-L119) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L106)

```diff
-   8465: (hh, bh, Bh) => {
+   14101: (mm, xm, Qm) => {
+     async function am(mm) {
+       const xm = await fetch(mm, {
+         priority: "low"
+       });
+       if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
+       const Qm = xm.body.getReader();
+       for (; !(await Qm.read()).done;);
+     }
+     Qm.d(xm, {
+       b: () => am
+     })
+   },
+   8598: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L117-L119` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L130-L132) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L117-L119)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L125` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L138) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L125)

```diff
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L137` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L150) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L137)

```diff
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L181` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L194) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L181)

```diff
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L206` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L219) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L206)

```diff
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L279` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L292) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/137.js#L279)

```diff
-     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [134, 138];
+ export const ids = [135, 138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L4)

```diff
-   42673: (hh, bh, Bh) => {
+   39471: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L6)

```diff
-       recoverAudio: () => vh
+       countDecodesAs: () => em,
+       decodedAudio: () => Fm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L11` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L9-L32) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L8-L11)

```diff
-     var xh = Bh(1123),
-       Vh = Bh(8465),
-       kh = Bh(7675);
-     let Oh = null;
+     var am = Qm(6644),
+       Xm = Qm(1117),
+       Om = Qm(8598);
+     const nm = Om.Howler,
+       gm = new Map;
+     let Ym = 0;
+     const cm = {
+         song: 0,
+         sound: 0
+       },
+       Km = new WeakMap,
+       ym = new WeakSet;
+ 
+     function em(mm, xm) {
+       return Km.set(mm, xm), mm
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14-L31` → after: `L35-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L35-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L35-L103) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L14-L31)

```diff
-       var bh;
-       const Bh = Vh.howlerOutput.ctx;
-       if (!Bh) return;
-       if (null === (bh = Oh) || void 0 === bh || bh.abort(), Oh = null, "hidden" !== document.visibilityState && ("running" === Bh.state ? (0, Vh.howlerResumed)() : (0, Vh.resumeHowler)(), hh()), "running" === Bh.state) return;
-       const vh = new AbortController;
-       Oh = vh;
-       const Zh = hh => {
-         "running" !== Bh.state ? (0, xh.c)(hh.timeStamp, Vh.resumeHowler) : vh.abort()
-       };
-       for (const xh of kh.c) document.addEventListener(xh, Zh, {
-         capture: !0,
-         signal: vh.signal
-       });
-       Bh.addEventListener("statechange", (() => {
-         "running" === Bh.state && vh.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (ym.has(mm)) return;
+       ym.add(mm);
+       const xm = 1 === mm.decodeAudioData.length,
+         Qm = mm.decodeAudioData.bind(mm);
+       mm.decodeAudioData = (mm, am, Xm) => {
+         const Om = mm => {
+           const xm = nm._howls.filter((mm => "loaded" !== mm._state));
+           try {
+             null === am || void 0 === am || am(mm)
+           } finally {
+             const Qm = xm.find((mm => "loaded" === mm._state));
+             void 0 !== Qm && "string" === typeof Qm._src && function(mm, xm, Qm) {
+               var am, Xm;
+               const Om = Qm.length * Qm.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
+                 nm = Km.get(mm);
+               Ym += Om - (null !== (am = null === (Xm = gm.get(xm)) || void 0 === Xm ? void 0 : Xm.bytes) && void 0 !== am ? am : 0), gm.set(xm, {
+ ... (53 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L34` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L106) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L34)

```diff
-   8465: (hh, bh, Bh) => {
+   8598: (mm, xm, Qm) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L45-L47` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L117-L119) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L45-L47)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L53` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L125) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L53)

```diff
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L65` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L137) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L65)

```diff
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L109` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L181) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L109)

```diff
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L134` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L206) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L134)

```diff
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L207` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L279) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/138.js#L207)

```diff
-     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/139.js#L3)

```diff
- export const ids = [139];
+ export const ids = [135, 139];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L21) · [Before (L5-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/139.js#L5-L9)

```diff
-   8467: (hh, bh, Bh) => {
-     var xh;
-     ! function() {
-       var Vh = function() {
-         this.init()
+   42562: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       recoverAudio: () => gm
+     });
+     var am = Qm(1139),
+       Xm = Qm(8598),
+       Om = Qm(7856);
+     let nm = null;
+ 
+     function gm(mm) {
+       var xm;
+       const Qm = Xm.howlerOutput.ctx;
+       if (!Qm) return;
+       if (null === (xm = nm) || void 0 === xm || xm.abort(), nm = null, "hidden" !== document.visibilityState && ("running" === Qm.state ? (0, Xm.howlerResumed)() : (0, Xm.resumeHowler)(), mm()), "running" === Qm.state) return;
+       const gm = new AbortController;
+       nm = gm;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L23-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L23-L106) · [Before (L11-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/139.js#L11-L163)

```diff
-       Vh.prototype = {
-         init: function() {
-           var hh = this || kh;
-           return hh._counter = 1e3, hh._html5AudioPool = [], hh.html5PoolSize = 10, hh._codecs = {}, hh._howls = [], hh._muted = !1, hh._volume = 1, hh._canPlayEvent = "canplaythrough", hh._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, h … [truncated]
-         },
-         volume: function(hh) {
-           var bh = this || kh;
-           if (hh = parseFloat(hh), bh.ctx || Th(), "undefined" !== typeof hh && hh >= 0 && hh <= 1) {
-             if (bh._volume = hh, bh._muted) return bh;
-             bh.usingWebAudio && bh.masterGain.gain.setValueAtTime(hh, kh.ctx.currentTime);
-             for (var Bh = 0; Bh < bh._howls.length; Bh++)
-               if (!bh._howls[Bh]._webAudio)
-                 for (var xh = bh._howls[Bh]._getSoundIds(), Vh = 0; Vh < xh.length; Vh++) {
-                   var Oh = bh._howls[Bh]._soundById(xh[Vh]);
-                   Oh && Oh._node && (Oh._node.volume = Oh._volume * hh)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const am of Om.f) document.addEventListener(am, Ym, {
+         capture: !0,
+         signal: gm.signal
+       });
+       Qm.addEventListener("statechange", (() => {
+         "running" === Qm.state && gm.abort()
+       }), {
+         signal: gm.signal
+       })
+     }
+   },
+   8598: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       Howl: () => Xm.Howl,
+       Howler: () => Xm.Howler,
+       howlerOutput: () => Ym,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L108-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L108-L136) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/139.js#L165-L168)

```diff
-       };
-       var kh = new Vh,
-         Oh = function(hh) {
-           hh.src && 0 !== hh.src.length ? this.init(hh) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
+       const mm = gm.ctx;
+       if (gm._audioUnlocked || !mm) return;
+       gm.autoUnlock = !1;
+       const xm = mm.createBuffer(1, 1, 22050);
+       gm._scratchBuffer = xm;
+       const Qm = new AbortController;
+       let am = "afterPaint";
+       const Xm = () => {
+           var am;
+           if (gm._audioUnlocked) return;
+           null === (am = gm._autoResume) || void 0 === am || am.call(gm);
+           const Xm = mm.createBufferSource();
+           Xm.buffer = xm, Xm.connect(mm.destination), Xm.start(0), mm.resume().catch((() => {})), Xm.onended = () => {
+             Xm.disconnect(0), gm._audioUnlocked = !0, Qm.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L138-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L138-L172) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/139.js#L170-L266)

```diff
-       Oh.prototype = {
-         init: function(hh) {
-           var bh = this;
-           return kh.ctx || Th(), bh._autoplay = hh.autoplay || !1, bh._format = "string" !== typeof hh.format ? hh.format : [hh.format], bh._html5 = hh.html5 || !1, bh._muted = hh.mute || !1, bh._loop = hh.loop || !1, bh._pool = hh.pool || 5, bh._preload = "boolean" !== typeof hh … [truncated]
-             method: hh.xhr && hh.xhr.method ? hh.xhr.method : "GET",
-             headers: hh.xhr && hh.xhr.headers ? hh.xhr.headers : null,
-             withCredentials: !(!hh.xhr || !hh.xhr.withCredentials) && hh.xhr.withCredentials
-           }, bh._duration = 0, bh._state = "unloaded", bh._sounds = [], bh._endTimers = {}, bh._queue = [], bh._playLock = !1, bh._onend = hh.onend ? [{
-             fn: hh.onend
-           }] : [], bh._onfade = hh.onfade ? [{
-             fn: hh.onfade
-           }] : [], bh._onload = hh.onload ? [{
-             fn: hh.onload
-           }] : [], bh._onloaderror = hh.onloaderror ? [{
-             fn: hh.onloaderror
-           }] : [], bh._onplayerror = hh.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const Om of ["touchstart", "touchend"]) document.addEventListener(Om, Ym, {
+         capture: !0,
+         signal: Qm.signal
+       });
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
+         capture: !0,
+         signal: Qm.signal
+       })
+     });
+     let Pm = 0;
+     const tm = null === (am = gm._autoSuspend) || void 0 === am ? void 0 : am.bind(Xm.Howler);
+ 
+     function Jm() {
+       Sm();
+       const {
+         ctx: mm,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L174-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L174-L188) · [Before (L268-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/139.js#L268-L891)

```diff
-           if (!(Rh >= Th)) {
-             var th = vh._node;
-             if (Bh._webAudio) {
-               var fh = function() {
-                 Bh._playLock = !1, Hh(), Bh._refreshBuffer(vh);
-                 var hh = vh._muted || Bh._muted ? 0 : vh._volume;
-                 th.gain.setValueAtTime(hh, kh.ctx.currentTime), vh._playStart = kh.ctx.currentTime, "undefined" === typeof th.bufferSource.start ? vh._loop ? th.bufferSource.noteGrainOn(0, Rh, 86400) : th.bufferSource.noteGrainOn(0, Rh, nh) : vh._loop ? th.bufferSource.start(0, R … [truncated]
-                   Bh._emit("play", vh._id), Bh._loadQueue()
-                 }), 0)
-               };
-               "running" === kh.state && "interrupted" !== kh.ctx.state ? fh() : (Bh._playLock = !0, Bh.once("resume", fh), Bh._clearTimer(vh._id))
-             } else {
-               var Xh = function() {
-                 th.currentTime = Rh, th.muted = vh._muted || Bh._muted || kh._muted || th.muted, th.volume = vh._volume * kh.volume(), th.playbackRate = vh._rate;
-                 try {
-                   var xh = th.play();
- ... (608 more removed lines; see GitHub link above)
+           mm.suspend().then(am, am)
+         },
+         wake: Zm
+       } : null
+     }
+ 
+     function Am() {
+       gm._suspendTimer && (clearTimeout(gm._suspendTimer), gm._suspendTimer = null)
+     }
+ 
+     function Zm() {
+       const mm = gm.ctx;
+       if (mm && "running" !== mm.state) {
+         if ("suspending" === gm.state) return gm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
+         Am(), mm.resume().then(om, (() => {}))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L190-L209) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/139.js#L893)

```diff
-     }()
+     }
+ 
+     function km() {
+       "suspending" !== gm.state ? om() : gm._resumeAfterSuspend = !0
+     }
+ 
+     function om() {
+       var mm;
+       gm.state = "running";
+       for (const xm of gm._howls) xm._emit("resume");
+       null === (mm = gm._autoSuspend) || void 0 === mm || mm.call(gm)
+     }
+ 
+     function Sm() {
+       var mm;
+       (gm.volume(), gm.ctx && gm.autoUnlock) && (null === (mm = gm._unlockAudio) || void 0 === mm || mm.call(gm))
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L214` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L5-L163) · [Before (L4-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L214)

```diff
-   8484: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Wh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(1835),
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
- 
-     function Wh(hh) {
-       let {
- ... (195 more removed lines; see GitHub link above)
+   8603: (mm, xm, Qm) => {
+     var am;
+     ! function() {
+       var Xm = function() {
+         this.init()
+       };
+       Xm.prototype = {
+         init: function() {
+           var mm = this || Om;
+           return mm._counter = 1e3, mm._html5AudioPool = [], mm.html5PoolSize = 10, mm._codecs = {}, mm._howls = [], mm._muted = !1, mm._volume = 1, mm._canPlayEvent = "canplaythrough", mm._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, m … [truncated]
+         },
+         volume: function(mm) {
+           var xm = this || Om;
+           if (mm = parseFloat(mm), xm.ctx || Fm(), "undefined" !== typeof mm && mm >= 0 && mm <= 1) {
+             if (xm._volume = mm, xm._muted) return xm;
+             xm.usingWebAudio && xm.masterGain.gain.setValueAtTime(mm, Om.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L216-L280` → after: `L165-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L165-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L165-L782) · [Before (L216-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/140.js#L216-L280)

```diff
-       }), [Bh, ...bh]);
-       return [vh, (0, xh.useCallback)((hh => {
-         Zh((bh => "loaded" === bh.status ? {
-           status: "loaded",
-           data: hh(bh.data)
-         } : bh))
-       }), [])]
-     }
- 
-     function kh(hh, bh, Bh, xh) {
-       return Vh(hh, bh, Bh, xh)[0]
-     }
- 
-     function Oh() {
-       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-       return bh.some((hh => "error" === hh.status)) ? "error" : bh.some((hh => "loading" === hh.status)) ? "loading" : "ready"
- ... (49 more removed lines; see GitHub link above)
+       };
+       var Om = new Xm,
+         nm = function(mm) {
+           mm.src && 0 !== mm.src.length ? this.init(mm) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       nm.prototype = {
+         init: function(mm) {
+           var xm = this;
+           return Om.ctx || Fm(), xm._autoplay = mm.autoplay || !1, xm._format = "string" !== typeof mm.format ? mm.format : [mm.format], xm._html5 = mm.html5 || !1, xm._muted = mm.mute || !1, xm._loop = mm.loop || !1, xm._pool = mm.pool || 5, xm._preload = "boolean" !== typeof mm … [truncated]
+             method: mm.xhr && mm.xhr.method ? mm.xhr.method : "GET",
+             headers: mm.xhr && mm.xhr.headers ? mm.xhr.headers : null,
+             withCredentials: !(!mm.xhr || !mm.xhr.withCredentials) && mm.xhr.withCredentials
+           }, xm._duration = 0, xm._state = "unloaded", xm._sounds = [], xm._endTimers = {}, xm._queue = [], xm._playLock = !1, xm._onend = mm.onend ? [{
+             fn: mm.onend
+           }] : [], xm._onfade = mm.onfade ? [{
+             fn: mm.onfade
+ ... (602 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L282-L285` → after: `L784-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L784-L789) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/140.js#L282-L285)

```diff
-         for (let Zh = Vh.exec(hh); Zh; Zh = Vh.exec(hh)) {
-           const Bh = Wh(hh, bh, Zh.index) - Zh.index;
-           if (Zh[0] = Zh[0].slice(Bh), Zh.index += Bh, kh.push(Zh), !bh.global) break;
-           Vh.lastIndex = Oh(Zh)
+         for (var Om = am._getSoundIds(Qm), nm = 0; nm < Om.length; nm++) {
+           var gm = am._soundById(Om[nm]);
+           if (gm) {
+             if ("number" !== typeof mm) return gm._stereo;
+             gm._stereo = mm, gm._pos = [mm, 0, 0], gm._node && (gm._pannerAttr.panningModel = "equalpower", gm._panner && gm._panner.pan || xm(gm, Xm), "spatial" === Xm ? "undefined" !== typeof gm._panner.positionX ? (gm._panner.positionX.setValueAtTime(mm, Howler.ctx.currentTime … [truncated]
+           }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L288-L295` → after: `L792-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L792-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L792-L811) · [Before (L288-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/140.js#L288-L295)

```diff
-       }(hh, bh, Bh.notAfter) : function(hh, bh, Bh) {
-         const xh = new RegExp(bh.source, `${bh.flags.replace(/[gy]/g,"")}g`),
-           Vh = [];
-         for (let kh = xh.exec(hh); kh; kh = xh.exec(hh))
-           if (!Bh || Bh(kh)) {
-             if (Vh.push(kh), !bh.global) break;
-             "" === kh[0] && (xh.lastIndex = Wh(hh, bh, xh.lastIndex))
-           } else xh.lastIndex = Wh(hh, bh, kh.index);
+       }, Howl.prototype.pos = function(mm, Qm, am, Xm) {
+         var Om = this;
+         if (!Om._webAudio) return Om;
+         if ("loaded" !== Om._state) return Om._queue.push({
+           event: "pos",
+           action: function() {
+             Om.pos(mm, Qm, am, Xm)
+           }
+         }), Om;
+         if (Qm = "number" !== typeof Qm ? 0 : Qm, am = "number" !== typeof am ? -.5 : am, "undefined" === typeof Xm) {
+           if ("number" !== typeof mm) return Om._pos;
+           Om._pos = [mm, Qm, am]
+         }
+         for (var nm = Om._getSoundIds(Xm), gm = 0; gm < nm.length; gm++) {
+           var Ym = Om._soundById(nm[gm]);
+           if (Ym) {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L297-L505` → after: `L813-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L813-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L813-L891) · [Before (L297-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/140.js#L297-L505)

```diff
-       }(hh, bh, Bh)
-     }
- 
-     function nh(hh, bh, Bh, xh) {
-       let Vh = "",
-         kh = 0;
-       for (const Oh of Rh(hh, bh, Bh)) Vh += hh.slice(kh, Oh.index) + xh(Oh), kh = Oh.index + Oh[0].length;
-       return Vh + hh.slice(kh)
-     }
- 
-     function oh(hh, bh, Bh) {
-       const xh = [];
-       let Vh = 0;
-       for (const kh of Rh(hh, bh, Bh)) xh.push(hh.slice(Vh, kh.index)), Vh = kh.index + kh[0].length;
-       return [...xh, hh.slice(Vh)]
-     }
- ... (193 more removed lines; see GitHub link above)
+       }, Howl.prototype.orientation = function(mm, Qm, am, Xm) {
+         var Om = this;
+         if (!Om._webAudio) return Om;
+         if ("loaded" !== Om._state) return Om._queue.push({
+           event: "orientation",
+           action: function() {
+             Om.orientation(mm, Qm, am, Xm)
+           }
+         }), Om;
+         if (Qm = "number" !== typeof Qm ? Om._orientation[1] : Qm, am = "number" !== typeof am ? Om._orientation[2] : am, "undefined" === typeof Xm) {
+           if ("number" !== typeof mm) return Om._orientation;
+           Om._orientation = [mm, Qm, am]
+         }
+         for (var nm = Om._getSoundIds(Xm), gm = 0; gm < nm.length; gm++) {
+           var Ym = Om._soundById(nm[gm]);
+           if (Ym) {
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L507-L511` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L893-L894) · [Before (L507-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/140.js#L507-L511)

```diff
-       return xh
-     }
-   },
-   10190: () => {},
-   8482: () => {}
+     }()
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L11)

```diff
-   55325: hh => {
-     function bh(hh) {
-       var bh = new Error("Cannot find module '" + hh + "'");
-       throw bh.code = "MODULE_NOT_FOUND", bh
-     }
-     bh.keys = () => [], bh.resolve = bh, bh.id = 55325, hh.exports = bh
-   },
-   55390: (hh, bh, Bh) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L13-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L6) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L13-L14)

```diff
-       c: () => xh,
-       d: () => Vh
+       c: () => em
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L16-L20` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L8-L48) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L16-L20)

```diff
-     const xh = "Sends one question to the AI",
-       Vh = {
-         title: xh,
-         "data-asks-ai": !0
-       }
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
+ 
+     function em(mm) {
+       let {
+         game: xm,
+         defer: Qm = !1
+       } = mm;
+       const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L22` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L50) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L22)

```diff
-   55300: (hh, bh, Bh) => {
+   10316: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L24` → after: `L52-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L52-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L52-L56) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L24)

```diff
-       c: () => xh
+       d: () => Vm,
+       h: () => ym,
+       j: () => bm,
+       l: () => Fm,
+       p: () => em
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L26-L2364` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L58-L67) · [Before (L26-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L26-L2364)

```diff
-     const xh = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (2323 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(54),
+       Xm = Qm(2012),
+       Om = Qm(1469),
+       nm = Qm(1835),
+       gm = Qm(2007),
+       Ym = Qm(1394),
+       cm = Qm(10327),
+       Km = Qm(1375);
+     const ym = (0, am.createContext)(!1);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2366-L3099` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L69-L71) · [Before (L2366-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L2366-L3099)

```diff
- 	// Armour
- 	| "Protection"
- 	| "Health"
- 	| "Health Regen"
- 
- 	// Special Armour
- 	| "Stomp Damage"
- 	| "Knockback Resist"
- 
- 	// Bows & Crossbows
- 	| "Arrow Speed"
- 	| "Arrow Damage"
- 	| "Quick Charge"
- 
- 	// Tools
- 	| "Break Speed"
- ... (718 more removed lines; see GitHub link above)
+     function em() {
+       return (0, am.useContext)(ym)
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3101-L3102` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L73-L78) · [Before (L3101-L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L3101-L3102)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+     function Fm() {
+       const {
+         userContext: mm
+       } = (0, Ym.d)(), [xm] = (0, Xm.j)();
+       return xm.get(cm.n) === cm.k && mm.playerHasRank("developer")
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3104` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L80-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L80-L94) · [Before (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L3104)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function bm(mm) {
+       let {
+         to: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)();
+       return (0, Km.jsxs)(gm.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: xm,
+         children: [(0, Km.jsx)(nm.d, {
+           name: "eye"
+         }), Qm("creatorMonetise:viewAsCreator")]
+       })
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3106` → after: `L96-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L96-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L96-L139) · [Before (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L3106)

```diff
- 	keepScopeOnShot?: boolean
+     function Vm(mm) {
+       let {
+         name: xm,
+         exitTo: Qm,
+         tabTo: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)(), [Ym, cm] = Xm("creatorMonetise:viewingAs", {
+         name: "\x01"
+       }).split("\x01");
+       return (0, Km.jsxs)("div", {
+         className: "CreatorViewBar",
+         children: [(0, Km.jsxs)("span", {
+           className: "CreatorViewBarText",
+           children: [(0, Km.jsx)(nm.d, {
+ ... (28 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3108` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L141-L145) · [Before (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L3108)

```diff
- 	aimZoomFactor?: number
+     function gm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Qm = (0, Xm.s)((0, am.e)(mm), "monetise");
+       return xm ? `${Qm}&${Om}=${nm}` : Qm
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3110-L3119` → after: `L147-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L147-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L147-L162) · [Before (L3110-L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L3110-L3119)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function Ym(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Qm = `${Xm.z.monetise}/${encodeURIComponent(mm)}`;
+       return xm ? `${Qm}?${Om}=${nm}` : Qm
+     }
+     const cm = "/docs/how-to-monetise-your-game"
+   },
+   10283: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Ym
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(715),
+       nm = Qm(1469),
+       gm = Qm(1375);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3121-L3243` → after: `L164-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L164-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L164-L189) · [Before (L3121-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L3121-L3243)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function Ym(mm) {
+       let {
+         ccu: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, nm.A)();
+       return (0, gm.jsxs)("div", {
+         className: Xm()("StudioLiveCcu", {
+           StudioLiveCcuUnknown: null === xm
+         }),
+         children: [(0, gm.jsx)("span", {
+           className: "StudioLiveCcuDot"
+         }), Qm("studio:liveCcu", {
+           players: null === xm ? "-" : (0, Om.E)(xm)
+         })]
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3245-L3247` → after: `L191-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L191-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L191-L223) · [Before (L3245-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L3245-L3247)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function Xm(mm, xm, Qm, Xm) {
+       let {
+         keepOnReload: Om,
+         keepOnFailedReload: nm = !1
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [gm, Ym] = (0, am.useState)({
+         status: "loading"
+       });
+       (0, am.useEffect)((() => {
+         if (!Qm) return;
+         let xm = !1;
+         return Ym((mm => "loaded" === mm.status && !0 === (null === Om || void 0 === Om ? void 0 : Om(mm.data)) ? mm : {
+           status: "loading"
+         })), mm().then((mm => {
+           xm || Ym({
+             status: "loaded",
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3249-L4191` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L225-L227) · [Before (L3249-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L3249-L4191)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (927 more removed lines; see GitHub link above)
+     function Om(mm, xm, Qm, am) {
+       return Xm(mm, xm, Qm, am)[0]
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4193-L4454` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L229-L232) · [Before (L4193-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4193-L4454)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (246 more removed lines; see GitHub link above)
+     function nm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return xm.some((mm => "error" === mm.status)) ? "error" : xm.some((mm => "loading" === mm.status)) ? "loading" : "ready"
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4456` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L234) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4456)

```diff
-   8471: (hh, bh, Bh) => {
+   8612: (mm, xm, Qm) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4464` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L243) · [Before (L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4464)

```diff
-       i: () => Rh,
+       g: () => gm,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4467-L4469` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L246-L247) · [Before (L4467-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4467-L4469)

```diff
-       o: () => Vh,
-       q: () => kh,
-       s: () => Oh,
+       r: () => Om,
+       t: () => nm,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4471` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L249) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4471)

```diff
-       z: () => oh
+       x: () => ym
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4485` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L263) · [Before (L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4485)

```diff
-       return hh.index > 0 && new RegExp(`[${bh}]`).test(hh.input[hh.index - 1])
+       return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4493` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L271) · [Before (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4493)

```diff
-           Vh = new RegExp(`[^${Bh}](?:${bh.source})`, `${xh}g`),
+           Xm = new RegExp(`[^${Qm}](?:${xm.source})`, `${am}g`),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4499` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L277) · [Before (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4499)

```diff
-           vh = new RegExp(`(?:${bh.source})`, `${xh}y`).exec(hh);
+           gm = new RegExp(`(?:${xm.source})`, `${am}y`).exec(mm);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4511` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L289) · [Before (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4511)

```diff
-         const xh = new RegExp(bh.source, `${bh.flags.replace(/[gy]/g,"")}g`),
+         const am = new RegExp(xm.source, `${xm.flags.replace(/[gy]/g,"")}g`),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4538` → after: `L316-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L316-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L316-L439) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4538)

```diff
-       return Bh + (bh.unicode && (null !== (xh = hh.codePointAt(Bh)) && void 0 !== xh ? xh : 0) > 65535 ? 2 : 1)
+       return Qm + (xm.unicode && (null !== (am = mm.codePointAt(Qm)) && void 0 !== am ? am : 0) > 65535 ? 2 : 1)
+     }
+   },
+   10231: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       h: () => gm,
+       i: () => Om,
+       k: () => Xm
+     });
+     var am = Qm(10159);
+ 
+     function Xm(mm) {
+       return mm.split(" / ").pop()
+     }
+ 
+ ... (108 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4541` → after: `L442-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L442-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L442-L456) · [Before (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4541)

```diff
-   55372: hh => {
+   10159: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       g: () => Om,
+       j: () => nm,
+       n: () => Xm,
+       q: () => gm,
+       t: () => Km,
+       x: () => Ym
+     });
+     const am = "All Game Categories",
+       Xm = 120,
+       Om = 200,
+       nm = 500;
+ 
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4543-L4544` → after: `L458-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L458-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L458-L507) · [Before (L4543-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4543-L4544)

```diff
-       var bh = new Error("Cannot find module '" + hh + "'");
-       throw bh.code = "MODULE_NOT_FOUND", bh
+       return JSON.stringify([mm.game_category_id, mm.event_type, mm.event_value])
+     }
+ 
+     function Ym(mm, xm) {
+       const Qm = new Map,
+         am = new Map;
+       mm.forEach((mm => {
+         Qm.set(mm, 0), am.set(mm, [])
+       })), xm.forEach((mm => {
+         var xm, Xm;
+         Qm.set(mm.toKey, (null !== (xm = Qm.get(mm.toKey)) && void 0 !== xm ? xm : 0) + 1), null === (Xm = am.get(mm.fromKey)) || void 0 === Xm || Xm.push(mm.toKey)
+       }));
+       const Xm = mm.filter((mm => 0 === Qm.get(mm))),
+         Om = [];
+       for (let gm = 0; gm < Xm.length; gm++) {
+         var nm;
+ ... (34 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4548-L4555` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L510-L511) · [Before (L4548-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/141.js#L4548-L4555)

```diff
-   55320: () => {},
-   55362: () => {},
-   55339: () => {},
-   55378: () => {},
-   55355: () => {},
-   55348: () => {},
-   55332: () => {},
-   55370: () => {}
+   10323: () => {},
+   8625: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L17)

```diff
-   8484: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Wh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(1835),
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
- 
+   55171: mm => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L19-L47` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L6-L7) · [Before (L19-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L19-L47)

```diff
-       let {
-         game: bh,
-         defer: Bh = !1
-       } = hh;
-       const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Wh = (0, Rh.e)(bh, xh),
-         Th = (0, vh.f)(Wh, {
-           defer: Bh
-         }),
-         Hh = void 0 !== Th.blurhash;
-       return (0, oh.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
-           loaderType: "Secondary"
-         }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
-           className: Vh()("SchematicImage", nh.e, {
- ... (13 more removed lines; see GitHub link above)
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L50-L52` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L11-L14) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L50-L52)

```diff
-   8480: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       default: () => Qh
+   55226: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       e: () => Xm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L54-L75` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L16-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L16-L35) · [Before (L54-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L54-L75)

```diff
-     Bh(8482);
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(429),
-       vh = Bh(1305),
-       Zh = Bh(734),
-       Rh = Bh(1467),
-       nh = Bh(1388),
-       oh = Bh(1965),
-       Wh = Bh(8484),
-       Th = Bh(1924),
-       Hh = Bh(8489),
-       th = Bh(1937),
-       fh = Bh(1974),
-       Xh = Bh(3125),
- ... (6 more removed lines; see GitHub link above)
+     const am = "Sends one question to the AI",
+       Xm = {
+         title: am,
+         "data-asks-ai": !0
+       }
+   },
+   55142: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L77-L124` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L37-L41) · [Before (L77-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L77-L124)

```diff
-     function Yh() {
-       const {
-         t: hh
-       } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), Bh = (0, wh.o)(), Vh = (0, xh.useMemo)((() => [...mh.e].sort(((bh, xh) => {
-         var Vh, kh;
-         const Oh = (null !== (Vh = (0, wh.e)(xh, Bh)) && void 0 !== Vh ? Vh : 0) - (null !== (kh = (0, wh.e)(bh, Bh)) && void 0 !== kh ? kh : 0);
-         return 0 !== Oh ? Oh : (0, Ch.k)(bh, hh).localeCompare((0, Ch.k)(xh, hh))
-       }))), [Bh, hh]);
-       return (0, ih.jsxs)(ih.Fragment, {
-         children: [(0, ih.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, ih.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: hh("studio:firstPartyGames")
-           })
-         }), (0, ih.jsx)(Hh.b, {
- ... (32 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L126-L238` → after: `L43-L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L43-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L43-L4454) · [Before (L126-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L126-L238)

```diff
-     function Qh() {
-       const {
-         t: hh
-       } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), {
-         userContext: Bh,
-         isUserContextUpdating: Vh
-       } = (0, nh.e)(), {
-         isCreating: mh,
-         create: wh
-       } = (0, Xh.f)(), [Qh, Lh] = (0, xh.useState)(null), [ph, dh] = (0, xh.useState)(null), [Ih, Jh] = (0, xh.useState)(!1);
-       (0, xh.useEffect)((() => {
-         Vh || (Jh(!1), oh.c.getPublishedGamePreviews(Bh, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
- ... (97 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4396 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L240` → after: `L4456-L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4456-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4456-L4461) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L240)

```diff
-   8498: (hh, bh, Bh) => {
+   8612: (mm, xm, Qm) => {
+     function am(mm) {
+       return {
+         notAfter: mm
+       }
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L243` → after: `L4465-L4471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4465-L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4465-L4471) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L243)

```diff
-       g: () => Rh
+       g: () => gm,
+       k: () => am,
+       n: () => Xm,
+       r: () => Om,
+       t: () => nm,
+       v: () => Km,
+       x: () => ym
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L245-L249` → after: `L4473-L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4473-L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4473-L4474) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L245-L249)

```diff
-     var xh = Bh(734),
-       Vh = Bh(1467),
-       kh = Bh(1815),
-       Oh = Bh(2007),
-       vh = Bh(1364);
+     const Xm = am("\\w$."),
+       Om = am("\\w.,");
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L252-L269` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4477) · [Before (L252-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L252-L269)

```diff
-       let {
-         ccu: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
-         players: (0, xh.B)(bh)
-       });
-       return (0, vh.jsx)(kh.f, {
-         tooltipInner: Oh,
-         hoverOnly: !0,
-         children: (0, vh.jsx)("span", {
-           className: "StudioTableThumbnailCcu SmallTextBold",
-           role: "img",
-           "aria-label": Oh,
-           children: (0, xh.B)(bh)
- ... (2 more removed lines; see GitHub link above)
+       return xm => Ym(xm, mm)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L273-L289` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4481) · [Before (L273-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L273-L289)

```diff
-       let {
-         thumbnail: bh,
-         name: Bh,
-         ccu: xh = null
-       } = hh;
-       return (0, vh.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, vh.jsxs)("div", {
-           className: "StudioTableThumbnail",
-           children: [bh, null !== xh && (0, vh.jsx)(Zh, {
-             ccu: xh
-           })]
-         }), (0, vh.jsx)("span", {
-           className: "StudioTableGameName",
-           children: Bh
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return xm => !mm.test(xm.input.slice(0, xm.index))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L292-L300` → after: `L4484-L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4484-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4484-L4485) · [Before (L292-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L292-L300)

```diff
-     function nh(hh) {
-       let {
-         game: bh
-       } = hh;
-       return (0, vh.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, Oh.h)(bh),
-         alt: ""
-       })
+     function Ym(mm, xm) {
+       return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L313-L335` → after: `L4543-L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4543-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4543-L4544) · [Before (L313-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L313-L335)

```diff
-       let {
-         columns: bh,
-         rows: Bh,
-         getRowKey: Vh,
-         renderRow: vh,
-         className: Zh,
-         style: Rh
-       } = hh;
-       return (0, Oh.jsxs)("table", {
-         className: kh()("Table", Zh),
-         style: Rh,
-         children: [(0, Oh.jsx)("thead", {
-           children: (0, Oh.jsx)("tr", {
-             children: bh.map((hh => (0, Oh.jsx)("th", {
-               children: hh.header
-             }, hh.key)))
- ... (7 more removed lines; see GitHub link above)
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L338` → after: `L4548-L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4548-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4548-L4555) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/142.js#L338)

```diff
-   8482: () => {}
+   55167: () => {},
+   55205: () => {},
+   55184: () => {},
+   55215: () => {},
+   55198: () => {},
+   55193: () => {},
+   55177: () => {},
+   55211: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L4)

```diff
-   8484: (hh, bh, Bh) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L8)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1349),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L11-L16` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L11-L16) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L11-L16)

```diff
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L24-L25)

```diff
-         Wh = (0, Rh.e)(bh, xh),
-         Th = (0, vh.f)(Wh, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L34)

```diff
-           className: Vh()("SchematicImage", nh.e, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L37-L38)

```diff
-           style: (0, nh.d)(Th),
-           children: (0, oh.jsx)(nh.b, {
+           style: (0, Km.g)(Fm),
+           children: (0, ym.jsx)(Km.c, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L43)

```diff
-           children: (0, oh.jsx)(kh.b, {
+           children: (0, ym.jsx)(Om.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L50)

```diff
-   10214: (hh, bh, Bh) => {
+   8616: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L54-L56` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L54-L56) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L54-L56)

```diff
-     Bh(8482);
-     var xh = Bh(52),
-       Vh = Bh(1326),
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L58-L79` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L58-L67) · [Before (L58-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L58-L79)

```diff
-       Oh = Bh(429),
-       vh = Bh(10209),
-       Zh = Bh(1305),
-       Rh = Bh(734),
-       nh = Bh(1296),
-       oh = Bh(1467),
-       Wh = Bh(1965),
-       Th = Bh(7038),
-       Hh = Bh(1388),
-       th = Bh(8484),
-       fh = Bh(3306),
-       Xh = Bh(3651),
-       Kh = Bh(1924),
-       mh = Bh(7543),
-       wh = Bh(8489),
-       lh = Bh(1937),
- ... (6 more removed lines; see GitHub link above)
+       nm = Qm(454),
+       gm = Qm(1319),
+       Ym = Qm(715),
+       cm = Qm(1469),
+       Km = Qm(1394),
+       ym = Qm(1994),
+       em = Qm(8632),
+       Fm = Qm(1934),
+       bm = Qm(8636),
+       Vm = Qm(1949),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L81-L148` → after: `L69-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L69-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L69-L75) · [Before (L81-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L81-L148)

```diff
-       Ih = Bh(1364);
-     const Jh = [{
-         scope: "customGames",
-         title: "studio:leaderboardCustomGames"
-       }, {
-         scope: "allGames",
-         title: "studio:leaderboardAllGames"
-       }, {
-         scope: "dormantGames",
-         title: "studio:leaderboardDormantGames"
-       }],
-       Sh = 25,
-       ah = "scope",
-       Nh = "category",
-       gh = "customGames";
-     const Fh = {
- ... (52 more removed lines; see GitHub link above)
+       um = Qm(3213),
+       Pm = Qm(1835),
+       tm = Qm(1312),
+       Jm = Qm(5298),
+       Am = Qm(8645),
+       Zm = Qm(2033),
+       km = Qm(1375);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L154-L260` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L80-L85) · [Before (L154-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L154-L260)

```diff
-       } = (0, oh.D)(), Vh = (0, Ch.useNavigatePreserveSearch)(), {
-         userContext: kh,
-         isUserContextUpdating: ph
-       } = (0, Hh.e)(), Fh = (0, Yh.o)(), [ch, Dh] = (0, ih.l)(), jh = (eh = ch.get(ah), Jh.some((hh => hh.scope === eh)) ? eh : gh);
-       var eh;
-       const Gh = function(hh) {
-           return Oh.nb.includes(hh) ? hh : null
-         }(ch.get(Nh)),
-         yh = (0, ih.f)(ch.get(ih.d)),
-         [Ph, rh] = (0, xh.useState)(null),
-         [Uh, Ah] = (0, xh.useState)(!1);
- 
-       function Mh(hh) {
-         Dh((bh => {
-           (0, ih.j)(bh, ah, hh.scope === gh ? null : hh.scope), (0, ih.j)(bh, Nh, hh.category), (0, ih.k)(bh, hh.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, cm.A)(), xm = (0, Dm.useNavigatePreserveSearch)(), Qm = (0, Jm.k)(), Xm = (0, am.useMemo)((() => [...tm.d].sort(((xm, am) => {
+         var Xm, Om;
+         const nm = (null !== (Xm = (0, Jm.b)(am, Qm)) && void 0 !== Xm ? Xm : 0) - (null !== (Om = (0, Jm.b)(xm, Qm)) && void 0 !== Om ? Om : 0);
+         return 0 !== nm ? nm : (0, Zm.q)(xm, mm).localeCompare((0, Zm.q)(am, mm))
+       }))), [Qm, mm]);
+       return (0, km.jsxs)(km.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L265-L275` → after: `L90-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L90-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L90-L119) · [Before (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L265-L275)

```diff
-             children: Bh("studio:leaderboard")
-           })
-         }), (0, Ih.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!hb && (0, Ih.jsx)("div", {
-             children: Bh("studio:leaderboardBanner")
-           }), hb && (0, Ih.jsx)("div", {
-             children: Bh("studio:leaderboardDormantBanner")
-           }), (0, Ih.jsx)("div", {
-             children: Bh("studio:leaderboardMetricsBanner", {
-               days: Oh.vb
+             children: mm("studio:firstPartyGames")
+           })
+         }), (0, km.jsx)(bm.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: mm("general:game")
+           }, {
+             key: "ccu",
+             header: mm("studio:metricCcu")
+           }],
+           rows: Xm,
+           getRowKey: mm => mm,
+           renderRow: am => {
+             var Xm;
+             return (0, km.jsxs)("tr", {
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L319` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L183) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L319)

```diff
-           children: Bh("studio:failedToLoadLeaderboard")
+           children: mm("studio:failedToLoadGames")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L322-L360` → after: `L186-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L186-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L186-L208) · [Before (L322-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L322-L360)

```diff
-           children: Bh("studio:leaderboardEmpty")
-         }), !Vb && !Uh && !kb && (0, Ih.jsx)("div", {
-           className: "StudioLeaderboardTableScroll AnimFadeIn",
-           children: (0, Ih.jsx)(wh.b, {
-             className: "StudioTable",
-             columns: [{
-               key: "position",
-               header: "#"
-             }, {
-               key: "game",
-               header: Bh("general:game")
-             }, {
-               key: "owner",
-               header: Bh("general:owner")
-             }, ...null === Gh ? [{
-               key: "category",
- ... (23 more removed lines; see GitHub link above)
+           children: mm("studio:noGamesYet")
+         }), !hm && !sm && !Um && (0, km.jsx)(bm.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: mm("general:game")
+           }, {
+             key: "status",
+             header: mm("general:status")
+           }, {
+             key: "ccu",
+             header: mm("studio:metricCcu")
+           }, {
+             key: "favourites",
+             header: mm("general:favourites")
+           }],
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L362-L363` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L210-L212) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L362-L363)

```diff
-               onClick: bh => {
-                 null === bh.target.closest(`[${Xh.f}]`) && Vh(hh.url)
+               onClick: () => {
+                 var mm;
+                 mm = Qm.schematicId, xm((0, Zm.s)((0, gm.e)(mm)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L365-L366` → after: `L214-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L214-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L214-L220) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L365-L366)

```diff
-               children: [(0, Ih.jsx)(sh, {
-                 position: hh.position
+               children: [(0, km.jsx)("td", {
+                 children: (0, km.jsx)(Am.f, {
+                   thumbnail: (0, km.jsx)(em.c, {
+                     game: Qm
+                   }),
+                   name: Qm.name
+                 })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L368-L371` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L222-L227) · [Before (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L368-L371)

```diff
-                 children: (0, Ih.jsx)(Lh.g, {
-                   thumbnail: hh.thumbnail,
-                   name: hh.name,
-                   ccu: hb ? null : hh.ccu
+                 children: (0, km.jsx)("span", {
+                   className: Om()("StudioGameListStatusChip", {
+                     StudioGameListStatusChipPublished: "published" === am,
+                     StudioGameListStatusChipTakenDown: "takenDown" === am
+                   }),
+                   children: (0, Zm.c)(mm, am)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L388` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L230-L232) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L388)

```diff
-                 children: null !== hh.favourites ? (0, Rh.B)(hh.favourites) : "-"
+                 children: (0, Ym.E)(Qm.ccu)
+               }), (0, km.jsx)("td", {
+                 children: (0, Ym.E)(Qm.favourites)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L403` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L236) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L403)

```diff
-         })]
+         }), Nm && (0, km.jsx)(om, {})]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L407` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L240) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L407)

```diff
-   8498: (hh, bh, Bh) => {
+   8645: (mm, xm, Qm) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L409-L410` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L242-L243) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L409-L410)

```diff
-       e: () => nh,
-       g: () => Rh
+       c: () => Km,
+       f: () => cm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L412-L416` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L245-L249) · [Before (L412-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L412-L416)

```diff
-     var xh = Bh(734),
-       Vh = Bh(1467),
-       kh = Bh(1815),
-       Oh = Bh(2007),
-       vh = Bh(1364);
+     var am = Qm(715),
+       Xm = Qm(1469),
+       Om = Qm(1809),
+       nm = Qm(2033),
+       gm = Qm(1375);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L424-L425` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L257-L258) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L424-L425)

```diff
-       } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
-         players: (0, xh.B)(bh)
+       } = (0, Xm.A)(), nm = Qm("studio:liveCcu", {
+         players: (0, am.E)(xm)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L427` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L260) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L427)

```diff
-       return (0, vh.jsx)(kh.f, {
+       return (0, gm.jsx)(Om.g, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L434` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L267) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L434)

```diff
-           children: (0, xh.B)(bh)
+           children: (0, am.E)(xm)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L465` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L298) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L465)

```diff
-         src: (0, Oh.h)(bh),
+         src: (0, nm.o)(xm),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L470` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L303) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L470)

```diff
-   10216: (hh, bh, Bh) => {
+   8636: (mm, xm, Qm) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L472-L474` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L305) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L472-L474)

```diff
-       c: () => oh,
-       f: () => nh,
-       h: () => Rh
+       c: () => gm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L476-L551` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L307-L308) · [Before (L476-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L476-L551)

```diff
-     var xh = Bh(10209),
-       Vh = Bh(734),
-       kh = Bh(1467),
-       Oh = Bh(4803),
-       vh = Bh(1815),
-       Zh = Bh(1364);
- 
-     function Rh(hh) {
-       const bh = (0, xh.b)(hh);
-       return 0 === bh ? (0, Vh.B)(Math.round(hh)) : hh.toLocaleString(void 0, {
-         minimumFractionDigits: bh,
-         maximumFractionDigits: bh
-       })
-     }
-     const nh = [{
-       id: "superGems",
- ... (60 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L553` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L310) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L553)

```diff
-       Oh = Bh(1364);
+       nm = Qm(1375);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L581-L612` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L338) · [Before (L581-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/143.js#L581-L612)

```diff
-   10209: (hh, bh, Bh) => {
-     function xh(hh) {
-       return Math.round(10 * hh) >= 1e3 ? 0 : Math.round(100 * hh) < 100 ? 2 : 1
-     }
- 
-     function Vh(hh) {
-       const {
-         earningsPerPlayer_total: bh,
-         earningsPerPlayer_superGems: Bh,
-         earningsPerPlayer_memberCores: xh
-       } = hh;
-       return void 0 === bh || void 0 === Bh || void 0 === xh ? null : {
-         total: bh,
-         superGems: Bh,
-         memberCores: xh
-       }
- ... (16 more removed lines; see GitHub link above)
+   8625: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L4)

```diff
-   8484: (hh, bh, Bh) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L8)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1349),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L11-L16` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L11-L16) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L11-L16)

```diff
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L24-L25)

```diff
-         Wh = (0, Rh.e)(bh, xh),
-         Th = (0, vh.f)(Wh, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L34)

```diff
-           className: Vh()("SchematicImage", nh.e, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L37-L38)

```diff
-           style: (0, nh.d)(Th),
-           children: (0, oh.jsx)(nh.b, {
+           style: (0, Km.g)(Fm),
+           children: (0, ym.jsx)(Km.c, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L43)

```diff
-           children: (0, oh.jsx)(kh.b, {
+           children: (0, ym.jsx)(Om.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L50-L52) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L50-L52)

```diff
-   39781: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Wh
+   10343: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => pm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L54-L55` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L54-L56) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L54-L55)

```diff
-     var xh = Bh(1546),
-       Vh = Bh(1326),
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L57-L72` → after: `L58-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L58-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L58-L100) · [Before (L57-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L57-L72)

```diff
-       Oh = Bh(1950),
-       vh = Bh(1943),
-       Zh = Bh(2828),
-       Rh = Bh(2601),
-       nh = Bh(1364);
- 
-     function oh(hh) {
-       return Array.isArray(hh) ? hh.map((hh => "object" === typeof hh && "style" in hh && hh.style ? {
-         ...hh,
-         style: {
-           ...hh.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : hh)) : hh
-     }
+       nm = Qm(454),
+       gm = Qm(10335),
+       Ym = Qm(1319),
+       cm = Qm(715),
+       Km = Qm(1312),
+       ym = Qm(1469),
+       em = Qm(1994),
+       Fm = Qm(7186),
+       bm = Qm(1394),
+       Vm = Qm(8632),
+       Dm = Qm(3392),
+       um = Qm(3780),
+       Pm = Qm(1934),
+       tm = Qm(7715),
+       Jm = Qm(8636),
+       Am = Qm(1949),
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L77-L82` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L104) · [Before (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L77-L82)

```diff
-         title: Vh,
-         buttonText: Wh,
-         onClick: Th,
-         analyticsClick: Hh,
-         touchPressOn: th,
-         compact: fh = !1
+         position: xm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L84-L87` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L106-L110) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L84-L87)

```diff
-       return (0, nh.jsxs)(xh.c, {
-         level: 2,
-         className: kh()("ShopHyperOffer", {
-           Compact: fh
+       const Qm = rm.b[xm];
+       return (0, sm.jsxs)("td", {
+         className: Om()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Qm,
+           [`StudioLeaderboardTopPosition${xm}`]: void 0 !== Qm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L89-L106` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L112-L116) · [Before (L89-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L89-L106)

```diff
-         "data-pad-focusable": !0,
-         ...(0, Oh.getAnalyticsClickAttributes)(Hh),
-         ...th ? (0, vh.f)(Th, th) : {
-           onClick: Th
-         },
-         children: [(0, nh.jsx)(Zh.e, {
-           className: "ShopHyperOfferLogo"
-         }), (0, nh.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, nh.jsx)(Rh.c, {
-             text: null !== (bh = oh(Vh)) && void 0 !== bh ? bh : ""
-           })
-         }), !fh && void 0 !== Wh && (0, nh.jsx)("div", {
-           className: "ShopHyperOfferButton",
-           children: (0, nh.jsx)(Rh.c, {
-             text: null !== (Bh = oh(Wh)) && void 0 !== Bh ? Bh : ""
- ... (2 more removed lines; see GitHub link above)
+         children: [void 0 !== Qm && (0, sm.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Qm,
+           alt: ""
+         }), xm]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L121-L126` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L122) · [Before (L121-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L121-L126)

```diff
-         columns: bh,
-         rows: Bh,
-         getRowKey: Vh,
-         renderRow: vh,
-         className: Zh,
-         style: Rh
+         discoverability: xm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L128-L140` → after: `L124-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L124-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L124-L135) · [Before (L128-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L128-L140)

```diff
-       return (0, Oh.jsxs)("table", {
-         className: kh()("Table", Zh),
-         style: Rh,
-         children: [(0, Oh.jsx)("thead", {
-           children: (0, Oh.jsx)("tr", {
-             children: bh.map((hh => (0, Oh.jsx)("th", {
-               children: hh.header
-             }, hh.key)))
-           })
-         }), (0, Oh.jsx)("tbody", {
-           children: Bh.map(((hh, bh) => (0, Oh.jsx)(xh.Fragment, {
-             children: vh(hh, bh)
-           }, Vh(hh))))
+       const {
+         playsPerDay: Qm,
+         avgPlaytimeMinutes: Xm,
+         retention: Om
+       } = null === xm ? wm : (0, Fm.m)(xm);
+       return (0, sm.jsxs)(am.Fragment, {
+         children: [(0, sm.jsx)("td", {
+           children: null !== Qm ? (0, Fm.d)(Qm) : "-"
+         }), (0, sm.jsx)("td", {
+           children: null !== Xm ? (0, Fm.f)(Xm) : "-"
+         }), (0, sm.jsx)("td", {
+           children: null !== Om ? (0, Fm.j)(Om) : "-"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L242-L244` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L142) · [Before (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L242-L244)

```diff
-         place: bh,
-         hidden: Bh = !1,
-         children: xh
+         discoverability: xm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L246-L258` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L144-L146) · [Before (L246-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L246-L258)

```diff
-       return "OverHotbar" !== bh ? (0, Oh.jsx)("div", {
-         className: Vh()("ClientGameCentreSlot", bh, {
-           Hidden: Bh
-         }),
-         children: xh
-       }) : (0, Oh.jsx)(kh.g, {
-         children: (0, Oh.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, Oh.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: xh
-           })
-         })
+       return (0, sm.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === xm || void 0 === xm ? void 0 : xm.engagementScore) ? (0, cm.E)(Math.round(xm.engagementScore)) : "-"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L409` → after: `L154-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L154-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L154-L173) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L409)

```diff
-       } = (0, Yh.D)(), [vh, Zh] = (0, xh.useState)(!1), [Rh, nh] = (0, xh.useState)(!1), oh = Vh && "open" === (null === hh || void 0 === hh ? void 0 : hh[0]) ? hh[1] : null, Wh = Vh && "pending" === (null === hh || void 0 === hh ? void 0 : hh[0]);
+       } = (0, ym.A)(), Xm = (0, Zm.useNavigatePreserveSearch)(), {
+         userContext: Om,
+         isUserContextUpdating: rm
+       } = (0, bm.d)(), wm = (0, om.k)(), [pm, lm] = (0, km.p)(), Mm = (im = pm.get(hm), Gm.some((mm => mm.scope === im)) ? im : Nm);
+       var im;
+       const Wm = function(mm) {
+           return nm.hb.includes(mm) ? mm : null
+         }(pm.get(Um)),
+         jm = (0, km.h)(pm.get(km.e)),
+         [qm, zm] = (0, am.useState)(null),
+         [Lm, Cm] = (0, am.useState)(!1);
+ 
+       function Rm(mm) {
+         lm((xm => {
+           (0, km.j)(xm, hm, mm.scope === Nm ? null : mm.scope), (0, km.j)(xm, Um, mm.category), (0, km.m)(xm, mm.page)
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L411-L425` → after: `L175-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L175-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L175-L196) · [Before (L411-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L411-L425)

```diff
-         if (!Vh) return;
-         bh.showAddMap(!0);
-         const hh = setInterval((() => {
-           bh.showAddMap(!0)
-         }), Dh);
-         return () => {
-           clearInterval(hh), bh.showAddMap(!1)
-         }
-       }), [Vh, bh]), (0, xh.useEffect)((() => {
-         if (!Rh) return;
-         const hh = setTimeout((() => {
-           nh(!1)
-         }), Sh.d);
-         return () => {
-           clearTimeout(hh)
+         if (rm) return;
+         let mm = !1;
+         return zm(null), Cm(!1), em.b.getPublishedGamePreviews(Om, {
+           searchQuery: null,
+           pageNumber: jm,
+           pageSize: fm,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== Wm ? [Wm] : [],
+           upAndComing: !1,
+           dormantGames: xx,
+           sortByEngagementScore: !0,
+           firstPartyGameNames: mx ? Km.d : void 0,
+           includeOwners: !0
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L427-L473` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L198-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L198-L253) · [Before (L427-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L427-L473)

```diff
-       }), [Rh, hh]);
-       const Th = Wh || void 0 !== hh && null !== hh && "open" !== hh[0];
-       (0, xh.useEffect)((() => {
-         Th && Rh && nh(!1)
-       }), [Th, Rh]), (0, xh.useEffect)((() => {
-         null === oh && Zh(!1)
-       }), [oh]);
-       return {
-         maps: oh,
-         adding: Wh || Rh,
-         pickerOpen: vh && null !== oh,
-         pressAdd: () => {
-           (0, ah.h)({
-             id: "map_vote.add_map"
-           }), Zh(!0)
-         },
- ... (31 more removed lines; see GitHub link above)
+       }), [rm, mx, xx, Wm, jm, Om]);
+       const Qx = null !== (mm = null === qm || void 0 === qm ? void 0 : qm.results) && void 0 !== mm ? mm : null,
+         ax = function(mm, xm, Qm) {
+           const [Xm, Om] = (0, am.useState)({}), nm = Qm ? (null !== mm && void 0 !== mm ? mm : []).flatMap((mm => "firstPartyGame" === mm.type ? [(0, Ym.h)(mm.gameNameWithVariation, !0)] : [])).join(",") : "", gm = (0, am.useMemo)((() => "" === nm ? [] : nm.split(",")), [nm]);
+           return (0, am.useEffect)((() => {
+             if (0 === gm.length) return void Om({});
+             let mm = !1;
+             return em.b.getGamesByAnalyticsIds(xm, gm).then((xm => {
+               mm || Om(xm)
+             })).catch((mm => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", mm)
+             })), () => {
+               mm = !0
+             }
+           }), [gm, xm]), Xm
+         }(Qx, Om, Hm),
+ ... (40 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L475-L486` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L255-L258) · [Before (L475-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L475-L486)

```diff
-         }
-       }
-     }
- 
-     function Ph(hh) {
-       let {
-         name: bh,
-         src: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Yh.D)();
+         }(Qx, wm, ax, (jm - 1) * fm, Qm) : [],
+         Ox = !Lm && null === qm,
+         nx = !Ox && !Lm && 0 === Xx.length,
+         gx = null !== (xm = null === qm || void 0 === qm ? void 0 : qm.totalPages) && void 0 !== xm ? xm : 1;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L488-L497` → after: `L260-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L260-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L260-L402) · [Before (L488-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L488-L497)

```diff
-         className: "MapAddConfirmCard",
-         children: [(0, ch.jsx)("img", {
-           alt: "",
-           src: Bh
-         }), (0, ch.jsx)("div", {
-           className: "MapAddConfirmName",
-           children: bh
-         }), (0, ch.jsx)("div", {
-           className: "MapAddConfirmText",
-           children: xh("mapPick:confirmText")
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, sm.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, sm.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Qm("studio:leaderboard")
+           })
+         }), (0, sm.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!xx && (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardBanner")
+           }), xx && (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardDormantBanner")
+           }), (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardMetricsBanner", {
+               days: nm.qb
+ ... (127 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L504-L516` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L420) · [Before (L504-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L504-L516)

```diff
-         price: bh
-       } = hh;
-       return (0, ch.jsxs)("span", {
-         className: "MapAddPrice",
-         children: [(0, ch.jsx)(gh.n, {}), bh]
-       })
-     }
- 
-     function Uh(hh) {
-       let {
-         adding: bh,
-         price: Bh,
-         onOpen: xh
+         ccu: xm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L520-L530` → after: `L424-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L424-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L424-L435) · [Before (L520-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L520-L530)

```diff
-       } = (0, Yh.D)();
-       return (0, ch.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: bh,
-         ...(0, Qh.f)(xh, "pointerup"),
-         children: [(0, ch.jsx)(Zh.b, {
-           name: "plus"
-         }), Vh(bh ? "mapPick:adding" : "mapPick:addMapShort"), !bh && (0, ch.jsx)(rh, {
-           price: Bh
-         })]
+       } = (0, Xm.A)(), nm = Qm("studio:liveCcu", {
+         players: (0, am.E)(xm)
+       });
+       return (0, gm.jsx)(Om.g, {
+         tooltipInner: nm,
+         hoverOnly: !0,
+         children: (0, gm.jsx)("span", {
+           className: "StudioTableThumbnailCcu SmallTextBold",
+           role: "img",
+           "aria-label": nm,
+           children: (0, am.E)(xm)
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L539` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L441-L443) · [Before (L536-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L536-L539)

```diff
-         maps: bh,
-         imageDir: Bh,
-         onPick: xh,
-         onBack: Vh
+         thumbnail: xm,
+         name: Qm,
+         ccu: am = null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L545` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L446) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L545)

```diff
-         className: "MapAddPicker",
+         className: "StudioTableGameCell",
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L547-L557` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L448-L450) · [Before (L547-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L547-L557)

```diff
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, ch.jsx)("span", {
-             className: "MapVoteTitle",
-             children: kh("mapPick:pickTitle")
-           }), (0, ch.jsxs)("button", {
-             type: "button",
-             className: "MapVoteHide",
-             ...(0, Qh.f)(Vh, "pointerup"),
-             children: [(0, ch.jsx)(Zh.b, {
-               name: "arrow-left"
-             }), kh("mapPick:back")]
+           className: "StudioTableThumbnail",
+           children: [xm, null !== am && (0, gm.jsx)(Ym, {
+             ccu: am
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L599` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L453) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L599)

```diff
-           className: "MapAddPickerMapName",
+           className: "StudioTableGameName",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L608` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L461) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L608)

```diff
-         addedBy: Bh
+         game: xm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L610-L622` → after: `L463-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L463-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L463-L466) · [Before (L610-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L610-L622)

```diff
-       const {
-         t: xh
-       } = (0, Yh.D)(), Vh = null === (bh = (0, ih.m)("players").byId[Bh]) || void 0 === bh ? void 0 : bh.name, kh = Vh ? xh("mapPick:addedBy", {
-         player: (0, qh.f)(Vh, Fh.gameBridge.latest("hiddenPlayerNames"))
-       }) : xh("mapPick:addedTag");
-       return (0, ch.jsxs)("span", {
-         className: "MapVoteCardAdded",
-         children: [(0, ch.jsx)(Zh.b, {
-           name: "plus"
-         }), (0, ch.jsx)("span", {
-           className: "MapVoteCardAddedText",
-           children: kh
-         })]
+       return (0, gm.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, nm.o)(xm),
+         alt: ""
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L625-L632` → after: `L469-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L469-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L469-L481) · [Before (L625-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L625-L632)

```diff
-     var uh = Bh(66115);
-     const hb = "mapVoteStrip",
-       bb = 8;
- 
-     function Bb() {
-       const hh = (0, mh.u)();
-       return 1 === hh.length && hh[0] === hb && ((0, mh.y)(hb), !0)
-     }
+   },
+   10351: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => ym,
+       g: () => Km,
+       i: () => cm
+     });
+     var am = Qm(10335),
+       Xm = Qm(715),
+       Om = Qm(1469),
+       nm = Qm(4998),
+       gm = Qm(1809),
+       Ym = Qm(1375);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L635-L800` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L484-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L484-L487) · [Before (L635-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L635-L800)

```diff
-       var bh, Bh, Vh, Wh, Hh;
-       let {
-         maps: mh,
-         myVoteWeight: ih,
-         votes: dh,
-         imageDir: Ih,
-         mutationLabel: Jh,
-         className: Sh,
-         mapAdd: Nh
-       } = hh;
-       const {
-         t: gh
-       } = (0, Yh.D)(), Fh = ih > 1, qh = (0, nh.f)(), zh = !Fh && qh, [Dh, Ph] = (0, xh.useState)(null), rh = (0, Kh.i)(Lh.e, dh.getView()), {
-         isTouchScreen: Mh,
-         loadingOverlayVisible: Eh
-       } = (0, lh.m)(["isTouchScreen", "loadingOverlayVisible"]), bb = (0, Ch.n)().length > 0, xb = (0, uh.c)(Dh, Mh), kb = function() {
- ... (150 more removed lines; see GitHub link above)
+       const xm = (0, am.e)(mm);
+       return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
+         minimumFractionDigits: xm,
+         maximumFractionDigits: xm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L806-L813` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L500) · [Before (L806-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L806-L813)

```diff
-         map: bh,
-         chance: Bh,
-         mine: Vh,
-         onVote: Oh,
-         showHeads: vh,
-         imageDir: Rh,
-         mutationLabel: nh,
-         addShown: oh
+         earnings: xm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L817-L869` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L504-L511) · [Before (L817-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L817-L869)

```diff
-       } = (0, Yh.D)(), [th, fh, Xh, , Kh, , , mh, wh, lh] = bh, [Ch, ih] = (0, xh.useState)(!1);
-       return (0, ch.jsxs)(Th.c, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: kh()("MapVoteCard", {
-           Mine: Vh
-         }),
-         "aria-pressed": Vh,
-         ...(0, Qh.f)((() => {
-           Vh || Oh(th)
-         }), "pointerup"),
-         children: [(0, ch.jsxs)("div", {
-           className: "MapVoteCardImage",
-           children: [null !== wh && (0, ch.jsx)(Wh.c, {
- ... (37 more removed lines; see GitHub link above)
+       } = (0, Om.A)();
+       return null === xm ? (0, Ym.jsx)("td", {
+         children: "-"
+       }) : (0, Ym.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: cm(xm.total)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L871-L886` → after: `L513-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L513-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L513-L531) · [Before (L871-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L871-L886)

```diff
-           className: "MapVoteCardBar",
-           children: (0, ch.jsx)("i", {
-             style: {
-               width: `${Bh}%`
-             }
-           })
-         }), (0, ch.jsxs)("div", {
-           className: "MapVoteCardFooter",
-           children: [vh && (0, ch.jsx)(kb, {
-             voters: mh
-           }), (0, ch.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: Hh("clientGameLobby:chance", {
-               percent: Bh
-             })
-           })]
+           className: "StudioLeaderboardEarningsParts",
+           children: Km.map((mm => {
+             let {
+               id: am,
+               icon: Xm
+             } = mm;
+             const Om = Qm(`creatorMonetise:earningsPerPlayer_${am}`),
+               nm = cm(xm[am]);
+             return (0, Ym.jsx)(gm.g, {
+               tooltipInner: Om,
+               hoverOnly: !0,
+               children: (0, Ym.jsxs)("span", {
+                 className: "StudioLeaderboardEarningsPart",
+                 role: "img",
+                 "aria-label": `${Om}: ${nm}`,
+                 children: [Xm, nm]
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L890-L905` → after: `L535-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L535-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L535-L543) · [Before (L890-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L890-L905)

```diff
- 
-     function kb(hh) {
-       let {
-         voters: bh
-       } = hh;
-       const Bh = (0, ih.m)("players");
-       return (0, ch.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: bh.slice(0, bb).map((hh => {
-           var bh;
-           const xh = null === (bh = Bh.byId[hh]) || void 0 === bh ? void 0 : bh.cosmetics;
-           return xh && (0, ch.jsx)(Hh.e, {
-             cosmetics: xh
-           }, hh)
-         }))
-       })
+   },
+   10123: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = {
+       1: Qm(10127),
+       2: Qm(10129),
+       3: Qm(10137)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L908` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L546) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L908)

```diff
-   66078: (hh, bh, Bh) => {
+   8636: (mm, xm, Qm) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L910-L912` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L548) · [Before (L910-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/144.js#L910-L912)

```diff
-       g: () => Th,
-       c: () => th,
-       d: () => Hh
+       c: () => gm
```
